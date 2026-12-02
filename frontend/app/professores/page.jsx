"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProfessorCard from "../../components/ProfessorCard";

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((res) => {
        if (!res.ok) throw new Error("Erro ao buscar professores");
        return res.json();
      })
      .then((dados) => setProfessores(dados))
      .catch(() => setErro("Não foi possível carregar os professores. Verifique se o backend está rodando na porta 3001."))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <main className="container">
      <div className="page-header">
        <h1>Professores</h1>
        <Link href="/" className="back-link">
          ← Voltar
        </Link>
      </div>

      {carregando && <p className="status">Carregando professores...</p>}
      {erro && <p className="status status--error">{erro}</p>}

      {!carregando && !erro && (
        <div className="cards-grid">
          {professores.map((professor) => (
            <ProfessorCard
              key={professor.id}
              nome={professor.nome}
              area={professor.area}
            />
          ))}
        </div>
      )}
    </main>
  );
}
