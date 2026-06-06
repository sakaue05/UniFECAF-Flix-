# UniFECAF Flix — API de Filmes

API REST desenvolvida em Node.js com Express e Prisma ORM para gerenciar o acervo de filmes da plataforma UniFECAF Flix.

## Tecnologias

- Node.js
- Express
- Prisma ORM
- MySQL

## Como executar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar o banco no arquivo .env
# DATABASE_URL="mysql://usuario:senha@localhost:3306/unifecaf_flix"

# 3. Executar o script SQL para criar a tabela e inserir os filmes
# (use o MySQL Workbench ou linha de comando com o arquivo script_filmes.sql)

# 4. Gerar o cliente Prisma
npx prisma generate

# 5. Iniciar o servidor
npm run dev
```

## Endpoints

| Método | URL | Descrição |
|---|---|---|
| GET | `/v1/controle-filmes/filme` | Lista todos os filmes |
| GET | `/v1/controle-filmes/filme/:id` | Busca um filme pelo ID |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | Filtra filmes por nome ou sinopse |
