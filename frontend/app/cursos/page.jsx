"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CursoCard from "../../components/CursoCard";

export default function CursosPage() {
  const [cursos, setCursos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar cursos");
        return res.json();
      })
      .then((dados) => setCursos(dados))
      .catch(() => setErro("Não foi possível carregar os cursos. Verifique se o backend está rodando na porta 3001."))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="container">
      <div className="page-header">
        <h1>Cursos</h1>
        <Link href="/" className="back-link">
          ← Voltar
        </Link>
      </div>

      {carregando && <p className="status">Carregando cursos...</p>}
      {erro && <p className="status status--error">{erro}</p>}

      {!carregando && !erro && (
        <div className="cards-grid">
          {cursos.map((curso) => (
            <CursoCard key={curso.id} nome={curso.nome} duracao={curso.duracao} />
          ))}
        </div>
      )}
    </main>
  );
}
