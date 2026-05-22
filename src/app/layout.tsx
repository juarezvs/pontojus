import React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // Contém os tokens do Tailwind CSS v4 e variáveis de tema

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "JARAKI-PONTO — Sistema Corporativo JFAM",
  description:
    "Controle de Ponto Eletrônico da Seção Judiciária do Amazonas (Portaria DIREF 135/2025)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen selection:bg-primary/20 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
