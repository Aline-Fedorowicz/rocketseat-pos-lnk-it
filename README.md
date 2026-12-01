<div align="center">

# lnk.it

### Encurtador de links full-stack — Fastify + Drizzle + PostgreSQL no back, React + Vite no front.

Transforme URLs enormes em links curtos, fáceis de compartilhar e de acompanhar.

</div>

---

## 📁 Estrutura

```
.
├── server/   # Back-end + DevOps: Fastify, Drizzle, PostgreSQL, Cloudflare R2, Docker
└── web/      # Front-end: React + Vite (SPA)
```

São dois projetos independentes, cada um com seu `package.json`,
`pnpm-lock.yaml` e `.env.example`.

## ✂️ Funcionalidades

- [x] Criar um link (URL original + URL encurtada)
  - [x] Não permite URL encurtada mal formatada
  - [x] Não permite URL encurtada já existente
- [x] Deletar um link
- [x] Obter a URL original por meio de uma URL encurtada
- [x] Listar todas as URLs cadastradas (paginado)
- [x] Incrementar a quantidade de acessos de um link
- [x] Exportar os links em CSV
  - [x] Acesso ao CSV por CDN (Cloudflare R2)
  - [x] Nome do arquivo aleatório e único
  - [x] Listagem performática (leitura em lotes + stream)
  - [x] Campos: URL original, URL encurtada, contagem de acessos e data de criação

## ✅ Pré-requisitos

- [Node.js 22+](https://nodejs.org)
- pnpm 10 — ative com `corepack enable` (já vem com o Node)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) aberto e rodando (para o PostgreSQL)

## 🚀 Rodando localmente

Use dois terminais: um para a API e outro para o front.

### 1. API (`server/`)

```bash
cd server
cp .env.example .env
docker compose up -d pg       # sobe só o PostgreSQL
pnpm install
pnpm db:migrate               # cria a tabela links
pnpm dev
```

A API sobe em **http://localhost:3333**:

- http://localhost:3333/health → `{"status":"ok"}`
- http://localhost:3333/docs → documentação interativa (Scalar)

### 2. Front-end (`web/`)

```bash
cd web
cp .env.example .env
pnpm install
pnpm dev
```

Abra **http://localhost:5173**.

### 3. Testando

1. Crie um link, ex.: `https://google.com` com a URL encurtada `teste`.
2. Acesse http://localhost:5173/teste → redireciona e o contador de acessos sobe.
3. Acesse uma URL que não existe, ex.: http://localhost:5173/nao-existe → página 404.
4. Clique em **Remover** para excluir o link.
5. Clique em **Baixar CSV** (requer o R2 configurado, veja abaixo).

## 🔐 Variáveis de ambiente

### `server/.env`

| Variável | Descrição |
| --- | --- |
| `PORT` | Porta da API (padrão `3333`). |
| `DATABASE_URL` | Conexão do PostgreSQL. O valor do exemplo já bate com o `docker-compose.yml`. |
| `WEB_ORIGIN` | Origem liberada no CORS (o front, `http://localhost:5173`). |
| `CLOUDFLARE_ACCOUNT_ID` | ID da conta Cloudflare. |
| `CLOUDFLARE_ACCESS_KEY_ID` | Access key de um token R2. |
| `CLOUDFLARE_SECRET_ACCESS_KEY` | Secret key do token R2. |
| `CLOUDFLARE_BUCKET` | Nome do bucket. |
| `CLOUDFLARE_PUBLIC_URL` | URL pública do bucket (ex.: `https://pub-xxxx.r2.dev`). |

Sem as variáveis `CLOUDFLARE_*` reais o app funciona normalmente; só a
exportação do CSV falha.

**Configurando o R2:** no painel da Cloudflare, crie um bucket em **R2**, ative
o acesso público (**Settings → Public access → R2.dev subdomain**) e copie a
URL para `CLOUDFLARE_PUBLIC_URL`. Depois crie um token em **R2 → Manage API
tokens** com permissão *Object Read & Write* e copie o Account ID, a Access Key
e a Secret Key.

### `web/.env`

| Variável | Descrição |
| --- | --- |
| `VITE_FRONTEND_URL` | URL do front, usada para montar os links curtos. |
| `VITE_BACKEND_URL` | URL da API. |

## 🔌 Endpoints da API

| Método | Caminho | Descrição |
| --- | --- | --- |
| `POST` | `/links` | Cria um link (`originalUrl`, `shortCode`). `400` se mal formatado, `409` se já existir. |
| `GET` | `/links?page=1&pageSize=20` | Lista os links, mais recentes primeiro (paginado). |
| `GET` | `/links/:shortCode` | Obtém a URL original pela URL encurtada. `404` se não existir. |
| `PATCH` | `/links/:id/access` | Incrementa a quantidade de acessos. |
| `DELETE` | `/links/:id` | Remove um link. |
| `POST` | `/links/exports` | Gera o CSV, envia ao R2 e retorna `{ reportUrl }`. |
| `GET` | `/health` | Verifica se a API está no ar. |

## 🖥️ Páginas do front-end

| Rota | Página |
| --- | --- |
| `/` | Cadastro e listagem dos links, com download do CSV. |
| `/:url-encurtada` | Busca a URL original, incrementa o acesso e redireciona. |
| qualquer outra | Recurso não encontrado (404). |

## 📜 Scripts

| Pasta | Script | O que faz |
| --- | --- | --- |
| `server` | `pnpm dev` | API em modo watch. |
| `server` | `pnpm db:migrate` | Executa as migrations do Drizzle. |
| `server` | `pnpm db:generate` | Gera uma nova migration a partir do schema. |
| `server` | `pnpm db:studio` | Abre o Drizzle Studio para ver o banco. |
| `server` | `pnpm build` / `pnpm start` | Build de produção e execução. |
| `web` | `pnpm dev` | Front em modo desenvolvimento. |
| `web` | `pnpm build` / `pnpm preview` | Build de produção e pré-visualização. |
| ambos | `pnpm typecheck` / `pnpm lint` | Checagem de tipos e lint (Biome). |

## 🐳 Docker

```bash
cd server
docker compose up --build     # API + PostgreSQL em containers
```

Rode as migrations uma vez com `pnpm db:migrate` (a partir da sua máquina,
usando o `DATABASE_URL` do `.env`).

O `Dockerfile` usa build multi-stage, leva para a imagem final só as
dependências de produção e roda com o usuário `node`.

## ☁️ CI/CD

O workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)
valida `server/` e `web/` (typecheck, lint, build e scan Trivy) e publica a
imagem do `server/` no **Amazon ECR**. A task definition Fargate de referência
está em [`server/.aws/task-definition.json`](./server/.aws/task-definition.json)
(substitua os valores `REPLACE_WITH_*`).

## 🛠️ Problemas comuns

| Sintoma | Solução |
| --- | --- |
| `failed to connect to the docker API` | Abra o Docker Desktop e espere o "Engine running". |
| `pnpm` diz que o projeto usa yarn | Rode os comandos dentro de `server/` ou `web/`, ou use `corepack pnpm ...`. |
| API não sobe: `ECONNREFUSED 5432` | O PostgreSQL não está rodando: `docker compose up -d pg`. |
| `relation "links" does not exist` | Faltou rodar `pnpm db:migrate`. |
| Porta 5432 já em uso | Outro PostgreSQL está rodando; pare-o ou mude a porta no `docker-compose.yml` e no `DATABASE_URL`. |
| Erro ao baixar CSV | Preencha as variáveis `CLOUDFLARE_*` no `server/.env`. |
