# HandyParking — contexto do projeto

## O que é

Descrição: Sistema para cadastro de estacionamentos e reserva de vagas.

## Stack

- Site: TypeScript + React + Vite + SASS + HTML5
- Editor 2D do estacionamento, com vista 3D de visualização: Three.js
- Back-end/API: Node.js/express.js/TypeScript
- Banco de dados: PostgreSQL
- Repositório: csalvador00/route-parking (pasta local: C:\Projects\handyparking)

### Stack dependecias/config
#### Live reload
- Dependencias e configuração de "live reload", para recarregar a pagina em tempo real de edição cada fez que um arquivo no front é editado e salvo.
##### Instruções:
- Arquivo alvo: package.json

#### Cypress
- Adicione o Cypress na lista de dependencias, na versão compativel com o node e o Vita. 
- Conforme uma funcionalidade for for finalizada, crie cenarios de teste para toto o fluxo.
##### Instruções:
- Saiba identificar quando uma funcionalidade está dentro de um fluxo ou jornada e quando ela é unitária
- Apenas crie fluxo de jornada completa, não testes unitários

## Features:

- Busca de vagas;
- Reserva;
- Entrada via QR Code.
- Cadastro de estacionamento em editor inicialmente 2D e em 2.5D, com vista 3D (Three.js, WebGL) apenas para visualização do cenário montado.
- Criação de rotas a partir da entrada(alguns estacionamentos podem ter várias entradas, criar rota a partir da entrada onde o QR foi validado) do estacionamento até a vaga;

## Escopo inicial

O HandyParking **não será, inicialmente, um MVP de IA**. A primeira versão deve validar o produto principal: cadastrar estacionamentos, montar níveis e vagas, buscar vagas, reservar, entrar com QR Code e seguir a rota interna até a vaga.

- Busca e cadastro funcionam de forma tradicional, com formulários, filtros e regras determinísticas;
- Editor inicialmente em 2D e 2.5D; a vista 3D serve para visualização;
- Upload da planta do estacionamento apenas em PDF/PNG no início (DWG fora do escopo inicial);
- Código da vaga com prefixo de nível definido pelo usuário no cadastro de cada nível (ex.: `T`, `1`, `G1`);
- Pagamento feito no momento da reserva;
- Nenhuma funcionalidade de IA entra no escopo inicial sem uma nova decisão explícita do Cleberson.

## Documentação

- Backlog da primeira versão: `docs/handyparking-backlog-primeira-versao.md` — as tarefas e a ordem de execução ficam lá, sem listar o backlog inteiro aqui.
- Especificação do editor 2D/3D: `docs/especificacao-editor-3d.md`
- Estrutura de dados (modelo da tarefa 0.2): `docs/handyparking-estrutura-dados.md`
- Ideias de IA para evolução futura: `docs/handyparking-mvp-ia-tarefas.md`

## Direção visual

- Fluido, espaçado, menos centralizado/engessado; textos resumidos
- Seções brancas alternando com azul-marinho e amarelo. Alguns detalhes em vermelho;
- Menu transparente, sem fundo e sem bordas, flutuando sobre o hero
- Elementos flutuantes com sombras e sobreposições (cartão de mapa, barra de busca, cartão "Reservas hoje")
- Tipografia sans-serif;
- Fotos reais nas áreas fotográficas; ícones e mapas como desenhados;
- Usar fotografias que não tenham direitos autorais, ou que são de uso livre;

### Layout Aprovado
O template da tela inicial já está pronto no Figma.
URL do layout: https://www.figma.com/design/cMtl9yJHBjzsH2vywe11p3/Untitled?node-id=103-2&t=9aQNGXAeoUppaj0u-0
Nome do Layout: "HandyParking · Página inicial — V_Final_1.0" 

## Design System

### Pins

- **Regra:** todos os pins da landing page contêm o "P" da logo dentro deles — nunca a letra "P" em texto puro nem um marcador genérico.
- Pin de estacionamento — amarelo Handy, com o símbolo "P" da logo em azul-marinho (`frontend/src/assets/icon/handyparking-simbolo-transparente.png`).
- Pin de destino final — vermelho vinho, com o símbolo "P" da logo em branco (`frontend/src/assets/icon/handyparking-simbolo-branco.png`).
- Vale para qualquer pin da landing: mapa do hero, cards de estacionamentos em destaque, mapa final e futuras seções com mapa.

### Cores

- Azul-marinho `#062A4D` — principal, cabeçalhos e navegação
- Azul-noite `#000C2C` — fundos escuros e rodapé
- Amarelo Handy `#FFC400` — destaque, CTA e rotas; apenas para ações principais e rotas
- Azul de rota `#0B7FD4` — links, mapas e ícones ativos
- Branco `#FFFFFF` — fundos e cards
- Cinza texto `#5A6B7C` — textos secundários
- Vermelho vinho `#7A1F2B` — acento, apenas selos de urgência (ex.: "Últimas vagas"), ou Pin do destino final

### Tipografia

- Sans-serif (Inter / Montserrat)
- H1 / Display — Bold, 56px
- H2 / Seção — Bold, 32px (32–40px)
- Body — Regular, 16px (14–16px)
- Contraste AA em textos sobre azul-marinho

### Botões

- Primário — Amarelo Handy, pill (ex.: "Buscar vaga →"); hover escurece; estados normal, pressionado e carregando
- Secundário — azul-marinho (ex.: "Cadastrar meu estacionamento")
- Fantasma — borda (ex.: "Conheça a HandyParking →")
- Warning - Vermelho vinho (ex: "Deletar", "Remover", "Excluir")

### Campos

- Campo em vidro escuro (glass) sobre fundo escuro, altura 56px, radius 12px
- Ex.: Destino, Entrada e Saída na barra de busca

### Cards

- Card de estacionamento — branco, foto, pin amarelo, distância, preço por hora e selo de urgência em vermelho vinho quando aplicável
- Cartão de reserva — branco, "Reserva confirmada", entrada/saída, QR Code e botão "Apresentar na entrada"

### Ícones e passos

- Círculos azul-marinho com borda amarela e números em amarelo (01–05)

### Forma

- Radius pill — botões e tags
- Radius 16px — cards e campos
- Radius 18px — painéis e modais
- Sombras suaves — `0 8px 24px rgba(6,42,77,0.12)`
- Escala de espaçamento base 4px — 4, 8, 16, 24, 32

### Logo

- Versão sobre fundo escuro e versão sobre fundo claro
- Área de proteção do ícone/app = altura do P

### Pins

- **Regra:** todos os pins da landing page contêm o "P" da logo dentro deles — nunca a letra "P" em texto puro nem um marcador genérico.
- Pin de estacionamento — amarelo Handy, com o símbolo "P" da logo em azul-marinho (`frontend/src/assets/icon/handyparking-simbolo-transparente.png`).
- Pin de destino final — vermelho vinho, com o símbolo "P" da logo em branco (`frontend/src/assets/icon/handyparking-simbolo-branco.png`).
- Vale para qualquer pin da landing: mapa do hero, cards de estacionamentos em destaque, mapa final e futuras seções com mapa.

## IA: evolução futura, fora do escopo inicial

Prefiro não automatizar o site com IA e manter autonomia do usuário.

Implementação de IA apenas nos pontos a seguir:

Chatbot de suporte.

Não quero que a IA faça:

- IA não sugere e preenche;
- Nunca decide sozinha: publicar cadastro sem revisão do dono, reembolso ou cancelamento, liberação de entrada sem conferência e preço dinâmico totalmente automático;
- Nunca inventa dado que faltou: campo ausente vira pergunta, nunca valor chutado;
- Busca e cadastro tradicionais;
- Dados pessoais enviados a qualquer provedor(LGPD).

## Princípios de implementação

- Priorizar o fluxo principal completo e utilizável antes de funcionalidades acessórias;
- Regras de negócio explícitas e determinísticas para cadastro, disponibilidade, reserva, cancelamento e entrada;
- Começar com dados fictícios (seed) de estacionamentos, vagas, preços e horários;
- Validar entradas no front-end e no back-end; nunca confiar apenas na interface;
- Preservar o layout e os elementos aprovados ao evoluir telas já definidas.

## Ritmo de trabalho

- Estudo de IA: 2h30/semana (plano enxuto de \~12 semanas a partir dos cursos da Udemy), como trilha de aprendizado separada;
- O estudo de IA não define o escopo inicial do HandyParking nem deve atrasar a entrega do produto principal.

## Estrutura de pastas

```text
handyparking/
├── frontend/                # React + Vite + TypeScript
│   └── src/
│       ├── assets/
│       │   ├── icons/       # Directory for icons and SVG images
│       │   └── images/      # Directory for content/visual images, e.g. background images
│       ├── styles/          # Abstract SASS layer (no compiled CSS)
│       │   ├── _tokens.scss # Colors, spacing, typography, border radii
│       │   ├── _mixins.scss # Media queries, focus states, truncation
│       │   └── _index.scss  # Re-exports everything via @forward
│       ├── components/      # Every visual component (UI) lives here
│       │   ├── Button/
│       │   │   ├── Button.tsx
│       │   │   ├── Button.module.scss
│       │   │   └── index.ts
│       │   └── Dialog/      # Example using Radix Primitives + SASS
│       │       ├── Dialog.tsx
│       │       ├── Dialog.module.scss
│       │       └── index.ts
│       ├── reset.scss       # Single global reset
│       └── main.tsx         # Imports reset.scss
├── backend/                 # Node.js + Express + TypeScript
│   └── src/
├── shared/                  # Data model and validations used by both sides
├── assets/
│   └── icon/                # Logo kit (SVG, PNG, favicons)
├── docs/                    # Backlog, editor spec, data structure
├── docker-compose.yml
└── CLAUDE.md
```


### Token examples

> Os valores abaixo são apenas ilustrativos: servem para mostrar como a
> estrutura dos tokens deve parecer. Não são as cores reais do projeto.
> No momento da programação, substituir todos os valores pelos valores
> do Design System acima.

#### frontend/src/styles/_tokens.scss

```scss
// Prefer CSS custom properties to make future light/dark themes easier
:root {
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-surface: #ffffff;
  --color-text: #0f172a;
  --radius-md: 6px;
  --space-sm: 0.5rem;
  --space-md: 1rem;
}

// SASS variables for breakpoints (CSS variables do not work in @media)
$breakpoint-tablet: 768px;
$breakpoint-desktop: 1024px;
```

#### frontend/src/styles/_mixins.scss

```scss
@use 'tokens' as *;

@mixin focus-ring {
  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
}

@mixin tablet {
  @media (min-width: $breakpoint-tablet) {
    @content;
  }
}
```

#### frontend/src/styles/_index.scss

```scss
@forward 'tokens';
@forward 'mixins';
```
