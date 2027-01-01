# HandyParking — Tarefa 0.2:  Estrutura de dados

Rascunho preparado em 27/12/2026 a partir da especificação do editor e das
decisões de 26/12/2026. Ainda **não** foi copiado para `C:\Projects\handyparking`
nem para o Miro.

## O ponto que o 2.5D não muda

A tela de edição virou **2.5D** (floorPlan de cima com leve inclinação, extrusão e
sombra discretas), mas o dado guardado continua sendo **2D**: posição `x/y` em
metros, rotação e tamanho. Inclinação, altura visual e sombra são só desenho da
tela — não viram campo no banco. O mesmo modelo alimenta o editor 2.5D e a
vista 3D completa (só visualização, em Three.js), sem duplicar nada.

## Entidades

Nomes das propriedades, dos tipos e dos valores em inglês (convenção do
código); comentários e textos seguem em português.

```ts
type ParkingLot = {
  id: string;
  ownerId: string;
  ownerName: string; // nome do proprietário (formulário 1.1)
  cnpj: string;      // formatado: "11.222.333/0001-81"
  name: string;
  address: { street: string; number: string; neighborhood: string; city: string;
              state: string; zipCode: string;
              lat?: number; lng?: number }; // opcionais no rascunho; obrigatórios pra publicar (2.5)
  openingHours: { weekday: 0|1|2|3|4|5|6; opensAt: string; closesAt: string }[]; // "08:00"
  pricing: { firstHourCents: number; additionalHourCents: number;
            dailyRateCents?: number };
  amenities: { covered: boolean; open24Hours: boolean;
                 ev: boolean; pcd: boolean };
  status: 'draft' | 'published';
};

type Level = {
  id: string;
  parkingLotId: string;
  name: string;            // "Térreo", "1º andar"
  order: number;           // 0 = térreo, 1, 2… (negativo = subsolo)
  heightM: number;         // pé-direito, usado na vista 3D
  codePrefix: string;   // definido pelo dono no cadastro: 'T', '1', 'G1', 'SS'
  floorPlan?: { fileId: string; format: 'pdf' | 'png'; // DWG fora da 1ª versão
             opacity: number; // padrão 0.6
             transform: { x: number; y: number; scale: number; rotationDegrees: number };
             metersPerPixel?: number }; // calibração por 2 pontos
};

type ParkingSpot = {
  id: string;
  parkingLotId: string;
  levelId: string;
  code: string;          // nasce do prefixo: "1-A03", "T-PCD01"
  sector: string;           // "A", "B", "PCD"
  type: 'standard' | 'pcd' | 'motorcycle' | 'ev';
  reservable: boolean;
  position: { x: number; y: number }; // metros, origem num canto do nível
  rotationDegrees: number;
  widthM: number;        // ex.: 2.50
  lengthM: number;
  accessNodeId: string;      // nó do grafo por onde o carro chega nela
};

type Element = {
  id: string;
  levelId: string;
  type: 'wall' | 'column' | 'entrance' | 'exit' | 'lane'
      | 'openArea' | 'ramp' | 'roundabout';
  geometry: unknown;      // forma por type, validada por schema
  props: Record<string, unknown>;
  // roundabout: { radiusM, direction: 'counterclockwise'|'clockwise', centralIsland: boolean }
  // ramp:     { targetLevelId, direction: 'up'|'down'|'both' }
  // lane:       { direction: 'oneWay'|'twoWay' }
};

// Grafo de circulação: o "mapa de caminhos" que permite calcular a rota
// interna da entrada até a vaga. Criado automaticamente pelas ferramentas
// do editor — o dono nunca desenha o grafo à mão.
type CirculationNode = {
  id: string;
  levelId: string;
  x: number; y: number;
  type: 'entrance' | 'exit' | 'intersection' | 'roundabout' | 'ramp' | 'spotAccess';
};

type CirculationEdge = {
  id: string;
  fromNodeId: string; toNodeId: string;   // ids de CirculationNode
  lengthM: number;
  oneWay: boolean;
};

type Reservation = {
  id: string;
  spotId: string;
  driverId: string;
  startsAt: string;             // ISO 8601
  endsAt: string;
  status: 'confirmed' | 'cancelled' | 'checkedIn' | 'checkedOut' | 'noShow';
  qrCode: string;             // token único, invalidado após a entrada
  entryNodeId?: string;       // entrada onde o QR foi validado (check-in);
                              // a rota interna começa neste nó
  priceCents: number;      // congelado na confirmação
  paymentStatus: 'pending' | 'paid' | 'refunded'; // pagamento no momento da reserva
};
```

## Regras que o modelo já garante

1. **Código único** por estacionamento; trocar o `codePrefix` de um nível
   renomeia as vagas dele, com confirmação do dono.
2. **Toda vaga reservável tem&#32;`accessNodeId`** ligado ao grafo e caminho da
   entrada até ela — senão o editor aponta as isoladas e não deixa publicar.
3. **Sem conflito de reserva**: duas reservas `confirmed` não ocupam a mesma
   vaga em períodos sobrepostos (validação no back-end, não só na tela).
4. **Dinheiro em centavos** (inteiro), nunca ponto flutuante.
5. **Unidades em metros**, origem num canto do nível; 2.5D e 3D são projeções
   desses dados, nunca a fonte da verdade.
6. **Nada publicado sem revisão** do dono (`status: 'draft'` até lá).
7. **Várias entradas**: um estacionamento pode ter mais de um nó
   `type: 'entrance'`. Ao validar o QR, a reserva guarda a entrada usada
   em `entryNodeId` (obrigatório em `checkedIn`/`checkedOut`, apontando
   para um nó `entrance` do mesmo estacionamento) e a rota interna é
   calculada a partir dessa entrada até a vaga — nunca de uma entrada
   genérica.

## Seed para a tarefa fechar (critério do backlog)

10+ estacionamentos fictícios, incluindo obrigatoriamente:

- 1 covered com 3 níveis (prefixos `T`, `1`, `2`), rotatória no térreo,
  rampas entre andares e vagas PCD/EV — é o caso que prova grafo + rota;
- 1 térreo aberto simples, só vagas comuns;
- os demais variando preço, horário (um 24h), amenities e city/neighborhood,
  para a busca com filtros ter o que filtrar.

## Checklist da 0.2

- [ ] Tipos acima viram schema TypeScript no projeto (front e back compartilham)
- [ ] Validações 1–3 implementadas com mensagens claras
- [ ] Seed com os 10+ estacionamentos, incluindo o covered de 3 níveis
- [ ] Um teste provando: rota da entrada até uma vaga do 2º andar respeita
      rotatória e rampa