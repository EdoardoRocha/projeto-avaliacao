import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container">
      <h1 className="home-title">SISTEMA ACADÊMICO</h1>

      <div className="home-grid">
        <Link href="/alunos" className="home-card home-card--alunos">
          <h2>ALUNOS</h2>
          <p>Visualizar</p>
        </Link>

        <Link href="/cursos" className="home-card home-card--cursos">
          <h2>CURSOS</h2>
          <p>Visualizar</p>
        </Link>

        <Link href="/professores" className="home-card home-card--professores">
          <h2>PROFESSORES</h2>
          <p>Visualizar</p>
        </Link>
      </div>
    </main>
  );
}
