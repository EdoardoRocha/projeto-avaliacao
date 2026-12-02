import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico",
  description: "Projeto Integrado - Backend + Frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
