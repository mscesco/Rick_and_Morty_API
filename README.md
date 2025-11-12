# Rick and Morty Explorer

Site simples que consome a API pública do Rick and Morty e cria cards de personagens dinamicamente com JavaScript (DOM manipulation).

## Como rodar

- Baixe os arquivos e abra `index.html` no seu navegador.
- Alternativa: use a extensão Live Server (VS Code) para servir a página localmente.

Não há necessidade de backend, nem de chaves de API.

## O que foi implementado

- Busca por nome e filtro por status (Alive, Dead, Unknown).
- Paginação com botões Anterior/Próxima.
- Criação dinâmica dos cards via JavaScript usando `createElement`, `appendChild` e `DocumentFragment`.
- Consumo de dados em “tempo real” diretamente da API (sem cache local), usando `fetch` com `then`.
- Layout responsivo com CSS Grid.

## Estrutura

```
.
├── index.html      # Marcações básicas, containers e controle de filtros
├── styles.css      # Estilos responsivos e tema
└── script.js       # Lógica de busca, paginação e criação dinâmica de cards
```

## API usada

- The Rick and Morty API (https://rickandmortyapi.com/)
  - Sem autenticação/token
  - Endpoints usados: `/api/character?page={n}&name={texto}&status={alive|dead|unknown}`
  - Resposta padrão: `{ info: { count, pages, next, prev }, results: [ ...personagens ] }`

## Observações

- Em casos de filtros sem resultados, a API retorna 404; o script trata isso exibindo “Nenhum resultado encontrado”.
- Evite fazer muitas requisições rapidamente; apesar de a API ser pública, o bom uso evita erros de “rate limit”.