# CopaBlog 2026

Interface estática e responsiva para um portal editorial de futebol, com foco em Copa do Mundo, seleção brasileira, jogadores, curiosidades e notícias esportivas.

## Visão geral

O CopaBlog 2026 foi desenvolvido como uma interface estática de portal de notícias esportivas. A página prioriza leitura rápida, navegação por seções, cards de conteúdo, filtros por categoria e interações simples com JavaScript puro.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- Bootstrap 5 via CDN
- Bootstrap Icons via CDN
- Google Fonts via CDN

## Funcionalidades

- Navegação interna por âncoras
- Menu mobile com Bootstrap Collapse
- Alternância entre tema claro e escuro
- Filtro de notícias por categoria
- Modal com resumo das notícias
- Validação de e-mail no formulário de newsletter
- Botão voltar ao topo
- Layout responsivo para desktop, tablet e mobile

## Estrutura de pastas

```text
copablog-2026/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── img/
└── README.md
```

## Responsabilidade dos arquivos

- `index.html`: estrutura da página, conteúdo editorial, links de CDN e marcação dos componentes.
- `assets/css/style.css`: identidade visual, responsividade, temas, cards, seções e estados de interação.
- `assets/js/script.js`: interações do tema, filtros, modal, newsletter, botão voltar ao topo e fechamento do menu mobile.
- `assets/img/`: pasta reservada para imagens locais.

## Como executar

Abra o arquivo `index.html` diretamente no navegador.

Não há instalação de dependências, servidor local ou ferramenta de build. É necessário apenas conexão com a internet para carregar Bootstrap, Bootstrap Icons, Google Fonts e imagens externas usadas no CSS.

## Manutenção

Para adicionar uma notícia, duplique um bloco `.news-item` em `index.html`, defina o atributo `data-category` e atualize os atributos `data-title` e `data-text` do botão `Ler resumo`.

Para criar uma nova categoria de filtro, adicione um botão com `data-filter` correspondente e use o mesmo valor no `data-category` dos cards relacionados.

Para substituir imagens externas por arquivos locais, adicione os arquivos em `assets/img/` e atualize as URLs das classes de imagem em `assets/css/style.css`.
