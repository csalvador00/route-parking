# HandyParking — Especificação do editor 2D/3D de cadastro

Rascunho montado em 26/12/2026 a partir das imagens conceituais aprovadas na madrugada
(editor térreo, coberto com 3 andares, ferramenta Rotatória + upload da planta e
rotatória aplicada com planta de fundo — imagens 01 a 04 nesta pasta).
Serve de entrada para o modelo de dados da **primeira versão** do HandyParking.
Decisão de 26/12/2026: o HandyParking não será, inicialmente, um MVP de IA; o editor
é o núcleo do cadastro tradicional e qualquer copiloto de IA fica como evolução futura.

## A decisão que amarra tudo

A landing promete rota interna até a vaga ("Chegou? A gente te guia até a vaga.").
Isso só funciona se o editor guardar, além do desenho 3D, um **grafo de circulação**:
nós (entrada, cruzamentos, rotatória, rampa, acesso à vaga) ligados por arestas com
sentido. Sem esse grafo, o modelo vira só uma maquete bonita e a rota teria que ser
reconstruída depois. Com ele, a rota é um caminho calculado (ex.: Dijkstra) sobre o
que o dono já desenhou.

Regra prática: toda ferramenta do editor cria geometria **e**, quando aplicável,
nó/aresta no grafo. O dono nunca desenha o grafo à mão.

## Fluxo de cadastro

1. **Dados** — nome, endereço, horários, preços, comodidades (coberto, 24h, EV, PCD).
2. **Montar em 2D** (com vista 3D para conferência) — níveis, planta de fundo
   opcional, ferramentas abaixo.
3. **Vagas** — revisão da lista gerada (código, tipo, reservável), com totais por nível.
4. **Publicar** — só após revisão e confirmação do dono.

## Ferramentas (painel esquerdo)

| Ferramenta | Geometria | Efeito no grafo |
|---|---|---|
| Vaga comum / PCD / moto / EV | retângulo orientado, com código | nó de acesso ligado à via mais próxima |
| Fileira de vagas | N vagas geradas de uma vez | um acesso por vaga |
| Parede / coluna | bloqueio | nenhum (impede aresta que cruze) |
| Entrada / saída | cancela no perímetro | nó inicial/final da rota |
| Via / área livre | faixa de circulação | arestas com sentido (mão única ou dupla) |
| Rampa | ligação entre níveis | aresta entre nós de níveis diferentes, com sentido |
| **Rotatória** | ilha central + anel de circulação | nós no anel, arestas em sentido único (padrão anti-horário, configurável), raio editável |
| Upload da planta | imagem de fundo do nível | nenhum — é referência visual |

Painel direito: propriedades do item selecionado (código, tipo, setor, nível,
reservável, tamanho; na rotatória: raio, sentido, ilha central sim/não).
Barra inferior: alternância 2D/3D, zoom, girar, desfazer/refazer e resumo
(ex.: "144 vagas · 3 níveis · 6 PCD").

## Níveis

- Cada nível tem nome (Térreo, 1º andar…), altura e planta de fundo própria.
- Visualização: um nível isolado para editar, ou todos empilhados em corte.
- Rampas são os únicos elementos que pertencem a dois níveis.

## Código da vaga

**Decisão (26/12/2026): código com prefixo de nível, e o prefixo é definido pelo
usuário no momento do cadastro.** Ao criar cada nível, o dono informa o prefixo
que quer usar (ex.: `T`, `1`, `G1`, `SS`, `P1`) e o editor monta os códigos a
partir dele.

Formato: `<prefixo do nível>-<setor><número>` — ex.: `T-A01`, `1-A03`, `2-B01`,
`T-PCD01`. O código carrega o andar, então o motorista sabe para onde ir só pela
reserva. Prefixo e código são editáveis, mas o código final é único dentro do
estacionamento (validação ao salvar; trocar o prefixo de um nível renomeia as
vagas dele, com confirmação).

## Planta do estacionamento (upload)

- Primeira versão: **PDF e PNG** como fundo do nível, com opacidade ajustável (padrão 60%),
  arrastar/rotacionar/escalar e calibração de escala por 2 pontos
  ("estes dois pontos têm 42,00 m") para as vagas nascerem no tamanho certo.
- **DWG fora da primeira versão (decisão de 26/12/2026)**: ler DWG no navegador exige
  biblioteca pesada ou conversão no servidor; prometer agora atrasa o resto. O botão de upload
  lista só PDF e PNG até a conversão existir.
- A planta é referência: nada é detectado automaticamente dela na primeira versão
  (detecção assistida por IA seria uma evolução futura).

## Modelo de dados mínimo da primeira versão

```ts
type Level = { id: string; name: string; order: number; heightM: number;
               codePrefix: string; // definido pelo dono no cadastro: 'T', '1', 'G1'…
               floorPlan?: { fileId: string; opacity: number;
                             transform: Transform2D; metersPerPixel?: number } };

type ParkingSpot = { id: string; code: string; levelId: string; sector: string;
                     type: 'standard' | 'pcd' | 'motorcycle' | 'ev';
                     reservable: boolean;
                     position: { x: number; y: number }; rotationDegrees: number;
                     widthM: number; lengthM: number; accessNodeId: string };

type Element = { id: string; levelId: string;
                 type: 'wall' | 'column' | 'entrance' | 'exit' | 'lane'
                     | 'openArea' | 'ramp' | 'roundabout';
                 geometry: unknown; // forma por type, validada por schema
                 props: Record<string, unknown> }; // ex.: roundabout { radiusM, direction, centralIsland }

type CirculationNode = { id: string; levelId: string; x: number; y: number;
                         type: 'entrance' | 'exit' | 'intersection' | 'roundabout'
                             | 'ramp' | 'spotAccess' };

type CirculationEdge = { id: string; fromNodeId: string; toNodeId: string;
                         lengthM: number; oneWay: boolean };
```

Unidades sempre em metros, origem num canto do nível. O 3D (Three.js) é uma
**projeção** desses dados — nunca a fonte da verdade.

**Decisão (26/12/2026): a edição é em 2D; o 3D é só visualização.** O dono monta
tudo na planta 2D do nível e alterna para a vista 3D para conferir o resultado
(um nível isolado ou todos empilhados em corte). Edição direta no 3D fica como
evolução posterior, se fizer falta.

## Validações antes de publicar

- Toda vaga reservável tem código único e nó de acesso ligado ao grafo.
- Existe caminho da entrada até cada vaga reservável (senão, aponta quais ficaram isoladas).
- Nenhuma vaga sobreposta a parede/coluna; rotatória com raio mínimo que caiba um carro.
- Totais conferem: vagas por tipo e por nível batem com o resumo da barra inferior.

## Ordem de construção sugerida

1. **Editor 2D** com níveis, ferramentas, códigos e grafo (a lógica inteira, sem 3D).
2. **Vista 3D** em Three.js lendo o mesmo modelo (somente leitura no começo).
3. **Planta de fundo** com calibração de escala.
4. **Rota interna** calculada no grafo + tela do motorista em primeira pessoa
   (o bloco novo da landing vira feature de verdade aqui).
5. Copiloto de IA da montagem (sugerir distribuição de vagas) — apenas evolução
   futura, fora da primeira versão.

## Decisões tomadas (26/12/2026)

1. **DWG fora da primeira versão** — upload da planta só em PDF e PNG no início.
2. **Código da vaga com prefixo de nível** (`1-A03`), com o prefixo **definido pelo
   usuário no cadastro** de cada nível (ex.: `T`, `1`, `G1`, `SS`).
3. **Editor em 2D, vista 3D como visualização** — edição direta no 3D é evolução
   posterior. Refinamento em 26/12/2026 à noite: a tela de edição é **2.5D**
   (planta vista de cima com leve inclinação, elementos com pequena extrusão e
   sombra, grade e guias de alinhamento — imagem 05), mantendo características do
   3D sem perder a precisão de edição do 2D; o 3D completo (imagem 04, guardada
   como referência) é só visualização.
