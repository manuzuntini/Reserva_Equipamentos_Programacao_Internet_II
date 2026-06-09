# Pasta legada

Os arquivos SQL desta pasta pertencem à versão antiga do projeto, que usava MariaDB/MySQL manualmente.

A versão adaptada para Programação para Internet II usa Prisma ORM com SQLite local, configurado em:

```txt
server/prisma/schema.prisma
```

Para criar o banco atual, use:

```bash
cd server
npm run prisma:migrate
npm run seed
```
