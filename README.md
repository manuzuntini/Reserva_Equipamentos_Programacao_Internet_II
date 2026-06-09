# Sistema Web de Reserva e Gerenciamento de Equipamentos

**Disciplina:** Programação para Internet II  
**Docente:** Ivan Luiz Pedroso Pires  
**Discente:** Emanuelle Anjolin Zuntini
# Sistema de Reserva de Equipamentos

Projeto desenvolvido para a disciplina **Programação para Internet II**, com o objetivo de aplicar conceitos de desenvolvimento web full stack, incluindo front-end, back-end, API REST, banco de dados, autenticação e integração entre cliente e servidor.

## Descrição

O sistema permite o gerenciamento de equipamentos de laboratório, possibilitando cadastrar, listar, editar, remover e alterar o status dos equipamentos. A aplicação também possui autenticação de usuários, utilizando login com token JWT e senhas criptografadas.

O projeto foi desenvolvido com separação entre front-end e back-end, permitindo que a interface se comunique com a API por meio de requisições HTTP. A proposta busca aplicar, de forma prática, os conteúdos estudados na disciplina, como Express.js, Prisma ORM, autenticação, rotas protegidas e comunicação entre aplicação cliente e servidor.

## Tecnologias Utilizadas

### Front-end

* Vue.js 3
* Vuetify
* JavaScript
* Axios
* HTML e CSS

### Back-end

* Node.js
* Express.js
* Prisma ORM
* SQLite
* JWT
* bcryptjs
* CORS
* dotenv

## Funcionalidades

* Cadastro de usuário
* Login de usuário
* Autenticação com JWT
* Proteção de rotas
* Cadastro de equipamentos
* Listagem de equipamentos
* Edição de equipamentos
* Exclusão de equipamentos
* Alteração de status dos equipamentos
* Validação de patrimônio duplicado
* Integração entre front-end e back-end
* Persistência dos dados em banco via Prisma

## Estrutura do Projeto

```bash
Reserva-de-Equipamentos-main/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── router/
│   │   └── composables/
│   └── package.json
│
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── src/
│   │   ├── lib/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
│
└── README.md
```

## Como Executar o Projeto

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

* Node.js 18 ou superior
* npm
* VS Code ou outro editor de código

## Executando o Back-end

Acesse a pasta do servidor:

```bash
cd Reserva-de-Equipamentos-main/server
```

Instale as dependências:

```bash
npm install
```

Execute as migrations do Prisma:

```bash
npm run prisma:migrate
```

Execute o seed para criar dados iniciais:

```bash
npm run seed
```

Inicie o servidor:

```bash
npm run dev
```

O back-end será executado em:

```bash
http://localhost:5174
```

## Executando o Front-end

Em outro terminal, acesse a pasta do front-end:

```bash
cd Reserva-de-Equipamentos-main/frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

O front-end será executado em:

```bash
http://localhost:5173
```

## Usuário de Teste

```txt
E-mail: admin@unemat.br
Senha: 123456
```

## Testes Realizados

Foram realizados testes manuais para validar o funcionamento da aplicação, incluindo:

* login com usuário administrador;
* cadastro de novo equipamento;
* edição de equipamento;
* exclusão de equipamento;
* alteração de status;
* tentativa de cadastro com patrimônio duplicado;
* navegação entre telas;
* verificação da comunicação entre front-end e back-end.

## Considerações

O projeto aplica conceitos fundamentais de Programação para Internet II, como desenvolvimento de API REST, autenticação, rotas protegidas, persistência de dados, integração entre front-end e back-end e organização de uma aplicação web full stack.
