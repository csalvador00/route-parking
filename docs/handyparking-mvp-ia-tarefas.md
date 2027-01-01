# HandyParking — Backlog do MVP de IA

Objetivo do MVP: demonstrar IA útil de verdade no HandyParking sem depender ainda de operação real completa. Núcleo: **busca de vagas em linguagem natural + cadastro assistido de estacionamento**, com automações simples de reserva. Chatbot de suporte entra como primeira evolução.

Premissas:
- Site em TypeScript/React; montagem 2D/3D em Three.js fica fora deste MVP.
- Começar com dados fictícios (seed) de estacionamentos, vagas, preços e horários.
- IA sugere e preenche; humano confirma antes de salvar cadastro, cancelar ou reembolsar.
- Toda chamada de IA tem fallback: se o provedor falhar, a busca e o cadastro tradicionais continuam funcionando.

Tamanhos: P = pequeno, M = médio, G = grande (relativos, para o ritmo de 2h30/semana de estudo + prática).

## Épico 0 — Base do projeto

- [ ] **0.1 Criar o CLAUDE.md do HandyParking** (P)
  Contexto do produto, stack, convenções e o que a IA nunca deve decidir sozinha.
  Pronto quando: uma sessão nova de IA entende o projeto sem você reexplicar.
- [ ] **0.2 Definir o modelo de dados mínimo** (M)
  Estacionamento, vaga, preço, horário, comodidades (coberto, 24h, EV), reserva e status.
  Pronto quando: existe um schema tipado em TypeScript e um seed com 10+ estacionamentos fictícios variados.
- [ ] **0.3 Escolher provedor de LLM e teto de custo** (P)
  Comparar custo por chamada, limite mensal e modelo barato para tarefas simples.
  Pronto quando: chave em variável de ambiente, teto de gasto definido e registro de custo por funcionalidade.

## Épico 1 — Busca em linguagem natural (núcleo do MVP)

- [ ] **1.1 Definir o schema de filtros da busca** (P)
  Local/referência, data e hora, preço máximo, coberto, 24h, vaga EV, distância máxima.
  Pronto quando: qualquer busca tradicional consegue ser expressa nesse schema.
- [ ] **1.2 Endpoint que converte texto em filtros** (M)
  Ex.: "vaga coberta perto do metrô, até R$ 20, amanhã às 8h" → JSON estruturado validado.
  Pronto quando: saída inválida ou ambígua cai para pergunta de esclarecimento, nunca para filtro inventado.
- [ ] **1.3 UI de busca com chips editáveis** (M)
  Mostrar os filtros interpretados como chips que o motorista pode remover/ajustar antes de buscar.
  Pronto quando: o usuário sempre vê e corrige o que a IA entendeu.
- [ ] **1.4 Ranking dos resultados** (M)
  Ordenar por distância, preço e disponibilidade, com explicação curta ("mais barato", "2 min a pé").
  Pronto quando: a ordenação é determinística (regra), e a IA só explica — não decide preço nem disponibilidade.
- [ ] **1.5 Bateria de testes da busca** (P)
  20 frases reais de motoristas, incluindo pedidos vagos e com erro de digitação.
  Pronto quando: pelo menos 18/20 geram filtros corretos ou pergunta de esclarecimento adequada.

## Épico 2 — Cadastro assistido de estacionamento (núcleo do MVP)

- [ ] **2.1 Formulário de descrição livre** (P)
  Dono descreve o estacionamento em texto; exemplo guiado na tela.
  Pronto quando: existe caminho tradicional equivalente para quem preferir preencher campo a campo.
- [ ] **2.2 Extração estruturada dos dados** (M)
  Nome, endereço, total de vagas, preços, horários e comodidades em JSON validado, marcando o que ficou faltando.
  Pronto quando: campo ausente vira pergunta, nunca valor chutado.
- [ ] **2.3 Tela de revisão e confirmação** (M)
  Dono confere e corrige tudo antes de salvar; nada é publicado sem confirmação.
  Pronto quando: é impossível publicar cadastro só com a saída crua da IA.
- [ ] **2.4 Validações de negócio** (M)
  Endereço plausível, preço e horário coerentes, total de vagas positivo.
  Pronto quando: dados inválidos são barrados com mensagem clara, com ou sem IA.
- [ ] **2.5 Testes de cadastro** (P)
  10 descrições variadas (completas, incompletas e confusas).
  Pronto quando: nenhuma descrição gera cadastro publicado sem revisão humana.

## Épico 3 — Automações de reserva (n8n)

- [ ] **3.1 Webhook de reserva criada** (M)
  Evento sai do HandyParking para o n8n com dados mínimos da reserva.
  Pronto quando: falha no n8n não bloqueia a reserva do motorista.
- [ ] **3.2 Confirmação e lembrete de chegada** (M)
  Mensagem de confirmação e lembrete antes do horário, com QR Code de entrada.
  Pronto quando: lembrete duplicado não é enviado (idempotência) e há registro do envio.
- [ ] **3.3 Alerta de vaga liberada** (M)
  Lista de espera por estacionamento/horário recebe aviso quando libera.
  Pronto quando: o alerta respeita ordem da lista e expira sem travar a vaga.
- [ ] **3.4 Relatório simples para o dono** (P)
  Resumo periódico de reservas e horários de pico.
  Pronto quando: dono recebe sem precisar pedir e os números batem com o banco.

## Épico 4 — Chatbot de suporte com RAG (primeira evolução)

- [ ] **4.1 Base de conhecimento** (P)
  Regras de reserva, cancelamento, preços, horários e entrada por QR Code em documentos curtos e versionados.
  Pronto quando: cada resposta do bot pode apontar a regra de onde saiu.
- [ ] **4.2 Chat com busca na base (RAG)** (G)
  Embeddings + banco vetorial; resposta só com base nos documentos.
  Pronto quando: pergunta fora da base gera "não sei" + escalonamento, não invenção.
- [ ] **4.3 Escalonamento para humano** (M)
  Botão e fluxo para falar com pessoa, levando o contexto da conversa.
  Pronto quando: reembolso e cancelamento fora da regra nunca são decididos pelo bot.
- [ ] **4.4 Avaliação do chatbot** (P)
  20 perguntas frequentes com resposta esperada.
  Pronto quando: respostas conferem com a base e nenhuma promete o que a regra não permite.

## Épico 5 — Qualidade, custo e segurança

- [ ] **5.1 Logs e custo por funcionalidade** (M)
  Registrar chamadas, tokens, custo e erros, sem guardar dado sensível desnecessário.
  Pronto quando: você sabe quanto custa cada busca/cadastro/conversa em média.
- [ ] **5.2 Proteção contra prompt injection e abuso** (M)
  Limite de uso por usuário/IP, validação de saída e instruções do sistema isoladas do texto do usuário.
  Pronto quando: texto malicioso no cadastro/busca não altera regras nem vaza instruções.
- [ ] **5.3 LGPD e consentimento** (P)
  Avisar onde IA é usada, minimizar dados pessoais enviados ao provedor e definir retenção.
  Pronto quando: política e telas refletem o uso real de IA.
- [ ] **5.4 Fallbacks** (P)
  Provedor fora do ar → busca/cadastro tradicionais e mensagem honesta.
  Pronto quando: nenhuma tela quebra por falha da IA.

## Épico 6 — Demo e portfólio

- [ ] **6.1 Deploy da demo com seed** (M)
  Ambiente público ou gravável, com dados fictícios claramente marcados.
  Pronto quando: outra pessoa testa busca e cadastro sem sua ajuda.
- [ ] **6.2 README do MVP de IA** (P)
  Arquitetura, decisões, custo por uso, limitações e próximos passos.
  Pronto quando: um recrutador entende o que foi feito e por quê em 3 minutos.
- [ ] **6.3 Métricas de sucesso do MVP** (P)
  Ex.: % de buscas entendidas sem correção, tempo de cadastro com vs. sem IA, custo por cadastro.
  Pronto quando: existe um número antes/depois para cada funcionalidade de IA.

## Fora do MVP (depois)

- Copiloto da montagem 2D/3D no editor Three.js (sugerir distribuição de vagas).
- Previsão de demanda e sugestão de preço (precisa de histórico real).
- Visão computacional: vaga livre/ocupada por câmera e leitura de placa.
- Preço dinâmico automático, reembolso automático e reconhecimento facial.

## Ordem de execução sugerida

0.1 → 0.2 → 0.3 → 1.1 → 1.2 → 1.3 → 1.4 → 1.5 → 2.1 → 2.2 → 2.3 → 2.4 → 2.5 → 3.1 → 3.2 → 5.1 → 5.4 → 6.1 → 6.2 → 6.3 → depois 3.3, 3.4 e o Épico 4.
