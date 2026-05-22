import React from "react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden transition-colors duration-300">
      {/* Elementos Vetoriais de Subfundo - Identidade Orbund SIS Blueprint */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-primary/2 opacity-[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-indigo-500/2 opacity-[0.03] blur-3xl pointer-events-none" />

      {/* Container Utilitário Isolado e Centralizado */}
      <main className="w-full max-w-6xl relative z-10 flex items-center justify-center px-4 py-8 animate-fadeIn">
        {children}
      </main>
    </div>
  );
}
