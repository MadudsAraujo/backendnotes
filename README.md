# Backend - Node + Express (minimal CRUD)

## Overview
Pequena API REST que implementa operações CRUD para a entidade `books` usando um arquivo JSON como armazenamento.

## Scripts
- `npm install` — instala dependências.
- `npm start` — inicia o servidor (node index.js).
- `npm run dev` — inicia com nodemon (se instalado globalmente).

## Endpoints
- `GET /books` — lista todos os livros.
- `GET /books/:id` — pega um livro por id.
- `POST /books` — cria um livro. Body: `{ "title": "Título", "author": "Autor" }`
- `PUT /books/:id` — atualiza um livro.
- `DELETE /books/:id` — remove um livro.

## Run
1. `cd backend-node-express`
2. `npm install`
3. `npm start`

O servidor roda por padrão em `http://localhost:3000`.
