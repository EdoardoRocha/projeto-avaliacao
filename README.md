# Projeto Integrado — Sistema Acadêmico Simplificado (AV2)

Integração entre **Backend (Node.js + Express)** na porta `3001` e **Frontend (React + Next.js)** na porta `3000`, utilizando dados em arrays de objetos em memória.

## Estrutura do Projeto

```text
projeto-avaliacao/
├── backend/
│   ├── package.json
│   └── index.js
├── frontend/
│   ├── package.json
│   ├── next.config.mjs
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.jsx
│   │   ├── page.jsx
│   │   ├── alunos/page.jsx
│   │   ├── cursos/page.jsx
│   │   └── professores/page.jsx
│   └── components/
│       ├── AlunoCard.jsx
│       ├── CursoCard.jsx
│       └── ProfessorCard.jsx
└── README.md
```

## Como Executar

Abra dois terminais na pasta raiz do projeto (`projeto-avaliacao/`):

### 1. Backend (porta 3001)

```bash
cd backend
npm install
npm run dev
```

### 2. Frontend (porta 3000)

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador.

---

## Rotas da API (Testes no Thunder Client)

Base URL: `http://localhost:3001`

### Alunos (CRUD completo)

| Método | Rota | Descrição | Body (JSON) |
| :--- | :--- | :--- | :--- |
| `GET` | `/alunos` | Lista todos os alunos | — |
| `GET` | `/alunos/:id` | Busca aluno por ID | — |
| `POST` | `/alunos` | Cadastra novo aluno | `{ "nome": "Marina", "curso": "Engenharia de Software" }` |
| `PUT` | `/alunos/:id` | Atualiza aluno por ID | `{ "nome": "Marina Silva", "curso": "ADS" }` |
| `DELETE` | `/alunos/:id` | Remove aluno por ID | — |

### Cursos

| Método | Rota | Descrição | Body (JSON) |
| :--- | :--- | :--- | :--- |
| `GET` | `/cursos` | Lista todos os cursos | — |
| `GET` | `/cursos/:id` | Busca curso por ID | — |
| `POST` | `/cursos` | Cadastra novo curso | `{ "nome": "Ciência da Computação", "duracao": "4 anos" }` |

### Professores

| Método | Rota | Descrição | Body (JSON) |
| :--- | :--- | :--- | :--- |
| `GET` | `/professores` | Lista todos os professores | — |
| `GET` | `/professores/:id` | Busca professor por ID | — |
| `POST` | `/professores` | Cadastra novo professor | `{ "nome": "Fernanda", "area": "Redes" }` |
