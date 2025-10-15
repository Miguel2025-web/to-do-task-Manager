To-Do Task Manager

Aplicação Full Stack de gerenciamento de tarefas com autenticação — construída com NestJS, Prisma, PostgreSQL, React, TypeScript e TailwindCSS.

🚀 Sumário

    Overview

1. Tecnologias Utilizadas
2. Arquitetura do Projeto
3. Pré-requisitos
4. Configuração do Ambiente
5. Instalação e Execução
6. Scripts Disponíveis
7. Banco de Dados
8. Endpoints Principais (API)
9. Build de Produção
10. Licença

1 -> Visão Geral

Este projeto é um Gerenciador de Tarefas (To-Do List) desenvolvido para o desafio técnico de Desenvolvedor(a) Júnior Full Stack.
O sistema permite que usuários se cadastrem, façam login e gerenciem suas tarefas (criar, editar, excluir, marcar como concluída).

O foco principal é demonstrar domínio em:

* Arquitetura limpa (NestJS + React)

* Integração full stack segura via JWT

* Uso de ORM moderno (Prisma) com PostgreSQL

* Boas práticas de código e organização

     Tecnologias Utilizadas

    Backend (NestJS + TypeScript)

NestJS

Prisma ORM

PostgreSQL

JWT (autenticação)

Bcrypt (hash de senha)

Class Validator / Transformer

    Frontend (React + TypeScript)

React + Vite

React Router

Axios

TailwindCSS

2 -> Arquitetura do Projeto
To-Do_Task_Manager/
│
├── backend/                 # API RESTful (NestJS)
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
|   |   |── app.controller.ts
|   |   |── app.service.ts
│   │   ├── prisma.service.ts
│   │   ├── auth/
│   │   └── tasks/
│   │   └── types/
│   │   
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
├── frontend/                # Interface Web (React + Tailwind)
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── api.ts
│   │   ├── pages/
│   │   ├── components/
│   │   
│   └── package.json
│
└── package.json             # Script root (para rodar ambos)



 3 -> Pré-requisitos

  Antes de iniciar, garanta que tenha instalado:

Tecnologia	Versão mínima	Download
Node.js	18+	
npm	8+	incluso com Node
PostgreSQL	13+
PgAdmin (opcional)	—	GUI para gerenciar o banco


4 -> Configuração do Ambiente

Clone o repositório

git clone 
cd todo-task-manager

Configure o arquivo .env dentro da pasta backend/

DATABASE_URL="postgresql://usuario:senha@localhost:5432/todo_db?schema=public"
JWT_SECRET="chave-secreta-segura"
PORT=4000


Verifique a conexão do PostgreSQL

Crie o banco todo_db no pgAdmin ou via CLI:

createdb todo_db

 5 ->  Instalação e Execução
* Instalar dependências (backend + frontend)

Na raiz do projeto, rode:

npm run install:all

* Configurar o banco e gerar o Prisma Client
cd backend
npx prisma migrate dev --name init
npx prisma generate
cd ..

* Rodar o projeto completo (backend + frontend)

Na raiz:

npm run dev


# Backend: http://localhost:4000
# Frontend: http://localhost:5173

6 -> Scripts Disponíveis

No diretório raiz:
Script	Descrição
npm run install:all	Instala dependências de backend e frontend
npm run dev	Inicia backend e frontend em paralelo
npm run build	Gera build de ambos os ambientes
npm run start	Roda apenas o backend em modo produção

No diretório backend/:
Script	Descrição
npm run start:dev	Roda o NestJS em modo desenvolvimento
npm run build	Compila o código TS para JS
npx prisma studio	Abre o painel visual do Prisma
npx prisma migrate dev	Executa as migrações no banco

No diretório frontend/:
Script	Descrição
npm run dev	Inicia o servidor React (Vite)
npm run build	Gera a build otimizada
npm run preview	Pré-visualiza o build de produção

7 -> Banco de Dados

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}


model User {
  id       Int     @id @default(autoincrement())
  email    String  @unique
  password String
  tasks    Task[]
}

model Task {
  id           Int       @id @default(autoincrement())
  title        String
  description  String?
  status       String    @default("pendente")
  completed    Boolean   @default(false)
  completedAt  DateTime?
  createdAt    DateTime  @default(now())
  updatedAt    DateTime? @updatedAt 
  userId       Int
  user         User      @relation(fields: [userId], references: [id])
}


8 ---> Endpoints Principais (API)

  Autenticação
Método	Rota	Descrição
POST	/auth/signup	Criação de usuário
POST	/auth/signin	Login e retorno de token JWT

  Tarefas
Método	Rota	Descrição
GET	/tasks	Lista todas as tarefas do usuário
POST	/tasks	Cria uma nova tarefa
PUT	/tasks/:id	Atualiza tarefa
DELETE	/tasks/:id	Exclui tarefa

!! Todas as rotas de tarefas exigem autenticação via Bearer Token (JWT).

9 -> Build de Produção

Gerar build completa

npm run build


Iniciar o backend

npm run start


Servir o frontend

A build será gerada em frontend/dist/

Você pode usar:

npx serve frontend/dist

 ! Boas práticas implementadas !

Clean Architecture (NestJS modularizado)

Services isolados

Middleware JWT global

Tipagem estrita (TypeScript)

Frontend responsivo com Tailwind

Separação clara de responsabilidades (API ↔ UI)

Uso de scripts raiz automatizados

     => Cronograma (SCRUM simplificado) <=
Sprint	Objetivo	Entregas

Dia 1 - Sprint 1	Planejamento e Backend	Setup NestJS, Prisma, PostgreSQL, rotas de autenticação e tarefas
Dia 2 - Sprint 2	Frontend e Integração	Login, CRUD visual, integração com API, ajustes de UI e deploy local
🪪 Licença

Este projeto foi desenvolvido para fins avaliativos e de portfólio.
Uso educacional e demonstrativo é livre sob a licença MIT.

# Autor

Jonatas Miguel Santos da Silva (Desenvolvimento Técnico — Full Stack Challenge)
Email [jonatasmiguel2002@gmail.com]
=> Projeto desenvolvido com metodologia ágil (SCRUM) e boas práticas de engenharia de software. <=