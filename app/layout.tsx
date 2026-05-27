import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Progresa | Ideas que se convierten en proyectos",
  description:
    "Progresa ayuda a jóvenes a convertir ideas comunitarias en proyectos sociales ejecutables.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
