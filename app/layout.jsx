import "./globals.css";

export const metadata = {
  title: "Dra. Luma Vale | Clínica Odontológica",
  description: "Landing page institucional para clínica odontológica.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
