# Passo a passo para rodar

## 1. Backend

```bash
cd server
npm install
npm run prisma:migrate
npm run seed
npm run dev
```

API:

```txt
http://localhost:5174
```

Login de teste:

```txt
admin@unemat.br
123456
```

## 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

Acesse:

```txt
http://localhost:5173
```

## 3. Ordem de teste

1. Acesse a tela de listagem.
2. Clique em Entrar.
3. Faça login com o usuário de teste.
4. Acesse Controle.
5. Cadastre um equipamento.
6. Edite o equipamento.
7. Altere o status para reservado/disponível.
8. Remova um equipamento.

## 4. Problemas comuns

- Se o backend não subir, confira se executou `npm install` dentro de `server`.
- Se aparecer erro do Prisma, execute `npm run prisma:migrate`.
- Se o login não funcionar, execute `npm run seed`.
- Se o frontend não carregar a API, confirme se o backend está rodando em `http://localhost:5174`.
