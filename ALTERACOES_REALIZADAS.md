# Alterações realizadas no projeto

## 1. Backend

### Antes

O backend usava:

- Express.js;
- conexão manual com MySQL via `mysql2`;
- SQL escrito diretamente nas rotas;
- ausência de autenticação real;
- ausência de Prisma;
- pouco tratamento de erros.

### Depois

O backend foi reorganizado para:

- Express.js com estrutura em `src/`;
- Prisma ORM;
- banco SQLite local para facilitar a execução;
- autenticação com JWT;
- hash de senha com bcryptjs;
- middleware de proteção de rotas;
- validações básicas;
- tratamento centralizado de erros;
- rotas separadas por responsabilidade.

Arquivos criados ou alterados:

```txt
server/package.json
server/.env.example
server/.env
server/.gitignore
server/index.js
server/src/server.js
server/src/lib/prisma.js
server/src/middlewares/auth.js
server/src/routes/authRoutes.js
server/src/routes/equipmentRoutes.js
server/src/routes/reservationRoutes.js
server/prisma/schema.prisma
server/prisma/seed.js
server/prisma/migrations/20260609230000_init/migration.sql
```

## 2. Autenticação

Foram adicionadas as rotas:

```txt
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

A senha agora é salva com hash usando `bcryptjs`. O login retorna um token JWT, usado pelo frontend nas requisições protegidas.

## 3. Equipamentos

As rotas de equipamentos foram mantidas e melhoradas:

```txt
GET    /api/equipments
GET    /api/equipments/:id
POST   /api/equipments
PUT    /api/equipments/:id
PATCH  /api/equipments/:id/status
DELETE /api/equipments/:id
```

Melhorias aplicadas:

- validação de campos obrigatórios;
- verificação de equipamento inexistente;
- retorno 404 quando não encontrar;
- retorno 400 em dados inválidos;
- rota `PATCH` para alteração de status, mais adequada que `POST /toggle`;
- rota antiga `POST /api/equipments/:id/toggle` mantida por compatibilidade.

## 4. Reservas

Foram mantidas rotas básicas para reserva:

```txt
GET   /api/reservations
POST  /api/reservations
PATCH /api/reservations/:id/close
```

Melhorias aplicadas:

- rotas protegidas por JWT;
- reserva vinculada ao usuário autenticado;
- validação de período;
- bloqueio de conflito de reserva no mesmo intervalo;
- atualização automática do status do equipamento.

## 5. Frontend

### Antes

O frontend tinha:

- Vue 3;
- Vuetify;
- listagem;
- CRUD de equipamentos;
- cache/fallback com localStorage;
- sem login real.

### Depois

Foram adicionados:

- tela de login;
- tela de cadastro;
- proteção da rota de controle;
- envio automático do token JWT nas requisições;
- botão de logout;
- exibição do usuário logado;
- remoção do fallback de gravação local para criar/editar/remover equipamentos.

Arquivos criados ou alterados:

```txt
frontend/src/api/http.js
frontend/src/api/auth.js
frontend/src/api/equipments.js
frontend/src/composables/useStore.js
frontend/src/router/index.js
frontend/src/pages/Login.vue
frontend/src/pages/Register.vue
frontend/src/App.vue
```

## 6. Segurança básica

Melhorias aplicadas:

- senha não é salva em texto puro;
- rotas sensíveis exigem token;
- `.env` foi separado do `.env.example`;
- `.gitignore` foi criado para evitar envio de `.env` e banco local;
- CORS configurado por variável de ambiente.

## 7. O que ainda pode melhorar

Para uma versão mais completa, ainda seria possível adicionar:

- frontend em React/Next.js, caso o professor exija essa stack;
- validação com Zod ou Joi;
- documentação Swagger;
- testes automatizados;
- página visual para reservas;
- deploy do backend com PostgreSQL em Railway;
- deploy do frontend na Vercel.

