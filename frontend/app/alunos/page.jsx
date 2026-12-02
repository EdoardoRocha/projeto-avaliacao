"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AlunoCard from "../../components/AlunoCard";

export default function AlunosPage() {
  const [alunos, setAlunos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar alunos");
        return res.json();
      })
      .then((dados) => setAlunos(dados))
      .catch(() => setErro("Não foi possível carregar os alunos. Verifique se o backend está rodando na porta 3001."))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="container">
      <div className="page-header">
        <h1>Alunos</h1>
        <Link href="/" className="back-link">
          ← Voltar
        </Link>
      </div>

      {carregando && <p className="status">Carregando alunos...</p>}
      {erro && <p className="status status--error">{erro}</p>}

      {!carregando && !erro && (
        <div className="cards-grid">
          {alunos.map((aluno) => (
            <AlunoCard key={aluno.id} nome={aluno.nome} curso={aluno.curso} />
          ))}
        </div>
      )}
    </main>
  );
}
