"use client";

import React from "react";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  return (
    <header className="h-16 bg-card border-b border-card-border transition-colors duration-300 px-6 flex items-center justify-between sticky top-0 z-10">
      {/* SEÇÃO ESQUERDA: Barra de Busca Contextualizada */}
      <div className="flex items-center w-full max-w-md relative group">
        <FiSearch className="absolute left-3 text-muted group-focus-within:text-primary transition-colors w-4 h-4" />
        <input
          type="text"
          placeholder="Buscar no barramento JFAM (Matrícula, Servidor...)"
          className="w-full pl-10 pr-4 py-2 text-sm rounded-lg bg-background border border-card-border text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/40 transition-all"
        />
      </div>

      {/* SEÇÃO DIREITA: Controles, Notificações e Perfil */}
      <div className="flex items-center gap-6 pl-4">
        {/* Componente de Toggle de Temas */}
        <ThemeToggle />

        <div className="h-6 w-px bg-card-border hidden sm:block" />

        {/* Notificações Institucionais */}
        <button
          type="button"
          className="relative p-2 text-muted hover:text-foreground hover:bg-background rounded-full transition-colors cursor-pointer"
        >
          <FiBell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full ring-2 ring-card" />
        </button>

        {/* Identificação de Perfil (Mock do Servidor) */}
        <div className="flex items-center gap-3 border-l border-card-border pl-4">
          <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-sm shadow-inner shrink-0">
            <FiUser className="w-4 h-4" />
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-sm font-semibold text-foreground leading-tight">
              Anísio Jobim
            </span>
            <span className="text-xs font-medium text-muted">
              Matrícula: AM123
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
