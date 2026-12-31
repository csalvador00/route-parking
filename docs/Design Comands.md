# Design Comands

Arquivo de comandos rápidos de design do HandyParking.

## Para que serve

Este arquivo guarda comandos personalizados criados pelo Parceiro para atualizar, com uma única palavra-chave, uma parte específica do layout ou algo mais abrangente do design do HandyParking.

Cada comando registrado aqui funciona como um atalho: em vez de explicar tudo de novo a cada vez, o Parceiro digita o comando e o A-Gente executa exatamente o que está descrito nele, respeitando o escopo, as referências e os limites registrados.

Regras gerais dos comandos:

- Executar somente o que o comando descreve, sem mexer no restante do layout já aprovado.
- Se o comando tiver uma imagem ou arquivo de referência, usá-lo como medida visual.
- Novos comandos são adicionados a este arquivo quando o Parceiro pedir, com nome, descrição e escopo claros.
- Um comando pode ser atualizado ou removido a pedido do Parceiro; a versão válida é sempre a que está neste arquivo.

## Comandos

### `updateMapLayout`

Atualiza o visual interno do mapa do hero (MapPreview) para o layout aprovado em 2026-12-31:

- Referência visual: `frontend/src/assets/images/map-layout-reference.webp`
- Manter a mesma perspectiva e o mesmo ângulo atuais do card do mapa; mudar apenas o layout interno.
- Fundo do mapa levemente mais realista e moderno, em estilo vetorial premium de app de navegação em modo escuro: ruas, avenidas e quarteirões desenhados em azul-marinho.
- Manter a barra de busca no topo com o texto "Sua vaga está aqui", a rota pontilhada amarela e os botões de zoom + e -.
- Pins amarelos com o símbolo "P" do logo em azul-marinho dentro; pin de destino vinho com o símbolo "P" branco (regra do Design System > Pins no CLAUDE.md).
- Sombreamento dos pins marcante, porém com bordas levemente borradas (blur suave), como se flutuassem acima do mapa.
- Implementação em HTML + CSS: imagem apenas como fundo do mapa (ruas e quarteirões); pins, rota, barra de busca e zoom como elementos HTML/CSS por cima, para ficar leve, nítido e interativo.
- Não rodar `npm run build` para esse ajuste; o `npm run dev` com HMR já mostra o resultado.

### `listDesignCommands`

Lista todos os comandos personalizados registrados neste arquivo, com o nome e uma descrição breve de cada um, sem executar nenhum deles.

### `swapToLorem`

Troca todos os textos visíveis da landing page (header, hero, busca, selos, LP.2 Reservar é simples, LP.3 Chegou? e seções futuras já criadas) por lorem ipsum, mantendo tamanhos aproximados de cada texto para não quebrar o layout. Antes de trocar, guardar/atualizar os textos originais em `docs/landing-textos-originais.md`. Não mexer em layout, imagens, ícones nem código além dos textos. Sem build, só HMR.

### `restoreOriginalTexts`

Restaura todos os textos visíveis da landing page a partir de `docs/landing-textos-originais.md`, desfazendo o lorem ipsum aplicado pelo comando `swapToLorem`. Não mexer em layout, imagens, ícones nem código além dos textos. Sem build, só HMR.
