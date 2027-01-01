# HandyParking — Backlog da primeira versão (sem IA)

> Substitui, para a primeira versão, o backlog "MVP de IA" de 25/12/2026.
> Decisão de 26/12/2026: validar primeiro o produto principal — cadastrar
> estacionamento, montar níveis e vagas em editor 2D (vista 3D só para
> visualização), buscar, reservar, entrar por QR Code e seguir a rota
> interna até a vaga. Busca e cadastro são tradicionais, com formulários,
> filtros e regras determinísticas. O único uso de IA previsto é um chatbot
> de suporte, como evolução futura.
>
> O backlog antigo não é apagado: ele vira o arquivo de ideias de IA para
> depois. O que muda é a ordem de execução — nada de IA entra antes de o
> fluxo principal funcionar de ponta a ponta.

Tamanhos: P = pequeno, M = médio, G = grande.

## Épico 0 — Base do projeto

- [x] **0.1 CLAUDE.md do HandyParking** (P) — feito em 26/12/2026,
  versão resumida na raiz de `C:\Projects\handyparking`.
- [x] **0.2 Modelo de dados mínimo** (M) — feito em 29/12/2026,
  schema em `shared/` (model/seed/validate/check), com `paymentStatus`
  na reserva; prova aprovada: 10 estacionamentos, 12 níveis, 148 vagas.
  Estacionamento, nível (com `codePrefix` definido pelo dono), vaga,
  elemento do editor, nó/aresta de circulação, preço, horário, comodidades
  e reserva, seguindo a especificação do editor 2D/3D.
  Pronto quando: existe schema tipado em TypeScript e seed com 10+
  estacionamentos fictícios, incluindo um coberto com vários níveis.

## Épico 1 — Cadastro de estacionamento (tradicional)

- [ ] **1.1 Formulário de dados** (M)
  Nome do estacionamento, CNPJ, Nome do proprietário, endereço, horários, preços e comodidades (coberto, 24h, EV, PCD),
  com validação no front-end e no back-end.
  Pronto quando: dado inválido é barrado com mensagem clara e nada é
  publicado sem revisão do dono.
  Os campos de CEP e CNPJ precisam ter mascaras para formatação correta no front.
- [ ] **1.2 Níveis** (P)
  Criar/editar níveis com nome, ordem, altura e prefixo de código
  (ex.: `T`, `1`, `G1`); trocar o prefixo renomeia as vagas com confirmação.
  Pronto quando: códigos nascem do prefixo e são únicos no estacionamento.

## Épico 2 — Editor 2D (núcleo do cadastro)

- [ ] **2.1 Canvas 2D com ferramentas básicas** (G)
  Vaga comum/PCD/moto/EV, fileira de vagas, parede, coluna, entrada, saída
  e via/área livre; selecionar, mover, girar, duplicar e excluir.
  Pronto quando: dá para montar um térreo completo só com o mouse e os
  totais (vagas por tipo/nível) conferem.
- [ ] **2.2 Grafo de circulação automático** (M)
  Cada ferramenta cria geometria e, quando aplicável, nó/aresta do grafo;
  o dono nunca desenha o grafo à mão.
  Pronto quando: toda vaga reservável tem nó de acesso ligado e existe
  caminho da entrada até ela (senão, o editor aponta as isoladas).
- [ ] **2.3 Rampa e rotatória** (M)
  Rampa ligando níveis com sentido; rotatória com ilha central, raio
  editável e sentido único configurável (padrão anti-horário).
  Pronto quando: um estacionamento de 3 andares com rotatória no térreo
  valida sem vaga isolada.
- [ ] **2.4 Planta de fundo (PDF/PNG)** (M)
  Upload por nível, opacidade ajustável, arrastar/rotacionar/escalar e
  calibração de escala por 2 pontos. DWG fora da primeira versão.
  Pronto quando: as vagas desenhadas sobre a planta nascem no tamanho certo.
- [ ] **2.5 Revisão e publicação** (P)
  Lista de vagas gerada (código, tipo, reservável), validações finais e
  confirmação do dono antes de publicar.
  Pronto quando: é impossível publicar com código duplicado ou vaga isolada.
  Latitude/longitude são opcionais no rascunho (1.1) e obrigatórias aqui,
  na publicação (decisão de 29/12/2026; barreira em `publishErrors`).

## Épico 3 — Vista 3D (visualização)

- [ ] **3.1 Projeção 3D em Three.js** (G)
  Lê o mesmo modelo do editor 2D (nunca é a fonte da verdade); um nível
  isolado ou todos empilhados em corte, com zoom e giro.
  Pronto quando: o que foi montado em 2D aparece fiel em 3D, sem edição no 3D.

## Épico 4 — Busca e reserva (tradicional)

- [ ] **4.1 Busca com filtros** (M)
  Local/referência, data e hora, preço máximo, coberto, 24h, EV, PCD e
  distância; ordenação determinística (distância, preço, disponibilidade).
  Pronto quando: o motorista encontra vaga sem precisar de texto livre.
- [ ] **4.2 Reserva** (M)
  Escolher vaga, pagar no momento da reserva, confirmar, cancelar dentro
  da regra; sem conflito de horário na mesma vaga.
  Pronto quando: duas reservas não ocupam a mesma vaga no mesmo período,
  e a reserva só confirma com o pagamento aprovado.
- [ ] **4.3 QR Code de entrada** (M)
  QR gerado na reserva, conferência na entrada e registro de entrada/saída.
  Um estacionamento pode ter várias entradas: ao validar o QR, a reserva
  guarda em qual entrada o check-in aconteceu (`entryNodeId`).
  Pronto quando: QR inválido ou já usado é recusado com motivo claro, e o
  check-in válido registra a entrada usada.
- [ ] **4.4 Rota interna até a vaga** (M)
  Caminho calculado no grafo (ex.: Dijkstra) a partir da entrada onde o QR
  foi validado (`entryNodeId` da reserva) até a vaga reservada, com a tela
  do motorista ("Chegou? A gente te guia até a vaga.").
  Pronto quando: a rota começa na entrada do check-in — mesmo em
  estacionamento com várias entradas — e respeita sentidos, rotatória e
  rampas entre andares.

## Épico 5 — Qualidade e demo

- [ ] **5.1 Testes do fluxo principal** (M)
  Cadastro completo, busca, reserva, QR e rota, incluindo casos de erro.
  Pronto quando: o fluxo inteiro roda com dados fictícios sem intervenção.
- [ ] **5.2 LGPD e dados pessoais** (P)
  Minimizar dados pessoais, definir retenção e deixar telas/política coerentes.
- [ ] **5.3 Demo e README** (M)
  Ambiente demonstrável com seed e README que explica produto, stack e
  decisões em 3 minutos.
  Pronto quando: outra pessoa testa cadastro, busca e reserva sem ajuda.

## Melhorias logo após o primeiro teste ponta a ponta

Entram depois que o fluxo principal (5.1) estiver rodando de ponta a ponta:

- [ ] **6.1 Forma de pagamento escolhida pelo dono** (G)
  O dono do estacionamento escolhe como recebe: pagamento pelo nosso app,
  com repasse posterior para ele, ou pagamento direto no estabelecimento.
  Pronto quando: cada estacionamento exibe e respeita a forma escolhida
  na reserva.
- [ ] **6.2 Descontos promocionais do dono** (M)
  O dono cria descontos promocionais exclusivos para quem reserva pelo
  app (ex.: percentual ou valor fixo em horários de baixa demanda).
  Pronto quando: o desconto aparece na busca/reserva e é aplicado no
  pagamento pelo app.

## Evolução futura (fora da primeira versão)

- **Chatbot de suporte** — único uso de IA previsto; responde a partir das
  regras do produto e escala para humano em reembolso/cancelamento fora da regra.
- Ideias do backlog antigo de IA (busca em linguagem natural, cadastro
  assistido, automações n8n, RAG) ficam arquivadas como possibilidades,
  só entram com nova decisão explícita.
- DWG na planta, edição direta no 3D, preço dinâmico e visão computacional.

## Ordem de execução sugerida

0.2 → 1.1 → 1.2 → 2.1 → 2.2 → 2.5 → 4.1 → 4.2 → 4.3 → 2.3 → 2.4 → 4.4 →
3.1 → 5.1 → 5.2 → 5.3

A ideia da ordem: primeiro o caminho mais curto até alguém cadastrar,
reservar e entrar; rotatória/rampa/planta, rota interna e 3D entram logo
depois, ainda na primeira versão, sem travar o núcleo.
