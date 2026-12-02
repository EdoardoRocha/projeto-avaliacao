import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Dados iniciais em memória
const alunos = [
  { id: 1, nome: "Ana", curso: "Sistemas de Informação" },
  { id: 2, nome: "Carlos", curso: "ADS" },
];
let proximoAlunoId = 3;

const cursos = [
  { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
  { id: 2, nome: "ADS", duracao: "2,5 anos" },
];
let proximoCursoId = 3;

const professores = [
  { id: 1, nome: "Marcos", area: "Desenvolvimento Web" },
  { id: 2, nome: "Juliana", area: "Banco de Dados" },
];
let proximoProfessorId = 3;

// --- ROTAS DE ALUNOS (CRUD completo) ---

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  res.json(aluno);
});

app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ erro: "Nome e curso são obrigatórios" });
  }

  const novoAluno = {
    id: proximoAlunoId++,
    nome,
    curso,
  };

  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((item) => item.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const { nome, curso } = req.body;

  if (!nome && !curso) {
    return res.status(400).json({ erro: "Informe nome ou curso para atualizar" });
  }

  if (nome) aluno.nome = nome;
  if (curso) aluno.curso = curso;

  res.json(aluno);
});

app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = alunos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const [removido] = alunos.splice(index, 1);
  res.json({ mensagem: "Aluno removido com sucesso", aluno: removido });
});

// --- ROTAS DE CURSOS ---

app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((item) => item.id === id);

  if (!curso) {
    return res.status(404).json({ erro: "Curso não encontrado" });
  }

  res.json(curso);
});

app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;

  if (!nome || !duracao) {
    return res.status(400).json({ erro: "Nome e duração são obrigatórios" });
  }

  const novoCurso = {
    id: proximoCursoId++,
    nome,
    duracao,
  };

  cursos.push(novoCurso);
  res.status(201).json(novoCurso);
});

// --- ROTAS DE PROFESSORES ---

app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((item) => item.id === id);

  if (!professor) {
    return res.status(404).json({ erro: "Professor não encontrado" });
  }

  res.json(professor);
});

app.post("/professores", (req, res) => {
  const { nome, area } = req.body;

  if (!nome || !area) {
    return res.status(400).json({ erro: "Nome e área são obrigatórios" });
  }

  const novoProfessor = {
    id: proximoProfessorId++,
    nome,
    area,
  };

  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
