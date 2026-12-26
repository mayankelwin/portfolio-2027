# Portfólio — Mayan Kelwin

Vue 3 + Vite, com conteúdo editável em `/admin` (Firebase).

```bash
npm install
npm run dev
```

## Fotos dos projetos

Salve a imagem em `src/assets/projects/` com o id do projeto no nome. Ela substitui o cartão de título sozinha.

Ids: `millennium`, `voolta`, `oka`, `gestao`, `safra`, `gestaodv`, `foodv`, `studfy`, `vellum`, `reized`, `lastro`, `nero`, `personnalite`.
Exemplo: `src/assets/projects/oka.png`. Aceita png, jpg, jpeg, webp e avif; o ideal é paisagem com 1920 px ou mais de largura.

Para mais telas no detalhe do projeto, salve em `src/assets/projects/<id>/` (ex.: `01-mapa.png`, `02-lista.png`). Elas aparecem em ordem alfabética, e as legendas ficam em `gallery` no projeto (`src/data/projects.js`), ligadas pelo nome do arquivo.

## Projetos e textos

- Projetos: `src/data/projects.js`. `featured: true` coloca o projeto nas cenas de tela cheia.
- Textos: `src/data/translations.js`.
- O que for cadastrado em `/admin` tem prioridade sobre esses arquivos. Para isso, publique as regras de `firestore.rules` no console do Firebase.
