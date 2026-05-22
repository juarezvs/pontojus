"use client";

import React from "react";
import Sidebar from "@/components/global/sidebar";
import ThemeToggle from "@/components/global/theme-toggle";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  // Função auxiliar simulada para desconexão segura via invalidação de cookie JWT
  const handleLogout = () => {
    if (confirm("Deseja encerrar com segurança sua sessão do PONTOJUS?")) {
      document.cookie =
        "pontojus_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict";
      window.location.href = "/login";
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-background text-foreground overflow-hidden transition-colors duration-300">
      {/* 1. Sidebar Corporativa Unificada com Efeito Slide de Expansão */}
      <Sidebar />

      {/* 2. Content Shell: Bloco Principal de Renderização Operacional */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* 3. Header de Topo Executivo das Rotinas Internas */}
        <header className="h-14 w-full border-b border-card-border bg-card flex items-center justify-between px-6 shrink-0 z-20 shadow-xs">
          {/* Identificação da Sub-rede e Conformidade Legal */}
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <p className="text-xs font-bold text-muted uppercase tracking-wider hidden sm:block">
              JFAM — Conexão Segura
            </p>
            <span className="text-[10px] font-semibold bg-background border border-card-border px-2 py-0.5 rounded text-primary/90 uppercase tracking-tight">
              Portaria DIREF 135/2025
            </span>
            <ThemeToggle />
          </div>

          {/* Menu de Perfil e Estado de Autenticação JWT */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-bold text-foreground leading-tight">
                Operador Logado
              </span>
              <span className="text-[10px] text-muted font-medium">
                Perfil Coletivo Ativo
              </span>
            </div>

            <div className="h-8 w-px bg-card-border hidden md:block" />

            {/* Botão de Encerramento Seguro de Sessão */}
            <button
              onClick={handleLogout}
              className="text-xs font-bold px-3 py-1.5 rounded-md bg-rose-500/10 hover:bg-rose-500 text-rose-600 dark:text-rose-400 hover:text-white border border-rose-500/20 hover:border-transparent transition-all cursor-pointer active:scale-95 uppercase tracking-wide"
            >
              Sair
            </button>
          </div>
        </header>

        {/* 4. Área Útil Dinâmica: Renderiza o conteúdo específico de cada página privada */}
        <main className="flex-1 overflow-y-auto bg-background/50 p-6 md:p-8 focus:outline-none">
          <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
