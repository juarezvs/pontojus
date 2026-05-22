"use client";

import React from "react";
import Link from "next/link";
import {
  FiClock,
  FiFileText,
  FiCheckSquare,
  FiArrowRight,
  FiCornerDownRight,
  FiActivity,
} from "react-icons/fi";

export default function LandingPage() {
  // Pilares funcionais exigidos pela governança da Portaria SJAM-DIREF 135/2025
  const pilaresNormativos = [
    {
      icon: FiClock,
      titulo: "Cômputo Exato em Minutos",
      descricao:
        "Tratamento temporal nativo baseado em números inteiros (Int), eliminando falhas de arredondamento e protegendo os relatórios do SEI.",
    },
    {
      icon: FiCheckSquare,
      titulo: "Multiplicadores Fiscais",
      descricao:
        "Controle autônomo de saldos excedentes com adicionais de finais de semana (+50% aos sábados e em dobro/100% aos domingos e feriados).",
    },
    {
      icon: FiFileText,
      titulo: "Ampla Defesa Integrada",
      descricao:
        "Workflow automatizado que notifica o servidor e concede a janela legal de 2 dias úteis para anexar justificativas de saldos negativos.",
    },
    {
      icon: FiActivity,
      titulo: "Rastreabilidade Total",
      descricao:
        "Log de auditoria imutável armazenando snapshots (JSON) das alterações manuais da folha, sob a fiscalização direta da Corregedoria.",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-background text-foreground transition-colors duration-300 relative overflow-hidden flex flex-col">
      {/* Subfundo Decorativo Vetorial — Blueprint Orbund SIS */}
      <div className="absolute inset-0 bg-radial-[at_50%_0%] from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-[-10%] right-[-10%] w-[50rem] h-[50rem] rounded-full bg-primary/2 opacity-[0.03] blur-3xl pointer-events-none" />

      {/* 1. Header Simplificado da Landing Page */}
      <header className="w-full max-w-7xl mx-auto h-20 px-6 md:px-8 flex items-center justify-between border-b border-card-border relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
            <FiClock className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base tracking-tight leading-none">
              PONTOJUS
            </span>
            <span className="text-[10px] text-muted font-semibold mt-0.5 uppercase tracking-wider">
              JFAM
            </span>
          </div>
        </div>

        <div>
          <span className="text-[10px] font-bold bg-card border border-card-border text-muted px-3 py-1.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
            Portaria DIREF 135/2025
          </span>
        </div>
      </header>

      {/* 2. Seção Hero (Apresentação Principal) */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        {/* Bloco de Conteúdo de Texto */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Sub-rede SJAM-JFAM Conectada
          </div> */}

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            Controle de Ponto <br className="hidden md:block" />
            <span className="text-primary">Transparente e Imutável</span> <br />
            da Seção Judiciária do AM.
          </h1>

          <p className="text-base text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed text-justify lg:text-left">
            Ecossistema corporativo homologado para o registro eletrônico de
            frequência, gestão ativa de banco de horas e validação
            descentralizada de ocorrências para magistrados, servidores e
            chefias imediatas.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Link
              href="/login"
              className="
    w-full sm:w-auto px-7 py-3.5 
    bg-gradient-to-r from-primary to-indigo-600 
    text-white text-sm font-bold rounded-lg 
    shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/40
    hover:scale-[1.03] active:scale-[0.98] 
    transition-all duration-300 ease-out 
    flex items-center justify-center gap-2 
    group uppercase tracking-wider relative overflow-hidden
  "
            >
              {/* Efeito de Brilho Reflexivo Passivo (Overlay) no Hover */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />

              <span className="relative z-10">Acessar Autenticação</span>

              {/* Ícone Animado: Desloca para a direita e ganha tração visual */}
              <FiArrowRight
                className="
      w-4 h-4 relative z-10
      transition-all duration-300 ease-in-out
      group-hover:translate-x-1.5 group-hover:scale-110
    "
              />
            </Link>

            {/* Botão: Consultar Portaria Direto no Navegador */}
            <button
              type="button"
              onClick={() => {
                // Redireciona o servidor diretamente para a biblioteca jurídica ou repositório oficial da JFAM
                window.open(
                  "https://sistemas.trf1.jus.br/dspace/handle/123/395611",
                  "_blank",
                  "noopener,noreferrer",
                );
              }}
              className="w-full sm:w-auto px-6 py-3 bg-card text-foreground text-sm font-semibold rounded-lg hover:bg-background border border-card-border active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <span>Consultar Portaria</span>
            </button>
          </div>
        </div>

        {/* Bloco do Mockup Visual (Casca Orbund SIS Simulada) */}
        <div className="flex-1 w-full max-w-md lg:max-w-none animate-fadeIn">
          <div className="w-full bg-card border border-card-border rounded-xl shadow-2xl p-6 relative overflow-hidden">
            {/* Topo do Mockup (Faux Browser) */}
            <div className="flex items-center justify-between border-b border-card-border pb-4 mb-6">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="text-[10px] text-muted font-mono bg-background border border-card-border px-4 py-0.5 rounded-md">
                jaraki.jfam.jus.br/dashboard
              </div>
              <div className="w-4" />
            </div>

            {/* Simulação Interna do Painel */}
            <div className="space-y-4 font-sans">
              <div className="p-4 rounded-lg bg-background border border-card-border flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wide">
                    Banco de Horas Coletivo
                  </p>
                  <p className="text-xl font-bold text-foreground mt-0.5">
                    +42:15
                  </p>
                </div>
                <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded">
                  Saldo Credito
                </span>
              </div>

              {/* Linhas da Tabela Simuladas */}
              <div className="border border-card-border rounded-lg overflow-hidden bg-background">
                <div className="bg-card px-4 py-2 border-b border-card-border text-[10px] font-bold text-muted uppercase tracking-wider">
                  Últimos Registros de Frequência
                </div>
                <div className="p-3 divide-y divide-card-border/60 text-xs">
                  <div className="py-2 flex items-center justify-between">
                    <span className="font-semibold text-foreground">
                      Matrícula AM123
                    </span>
                    <span className="text-muted font-mono">
                      08:00 · 12:00 · 13:00 · 17:00
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span className="font-semibold text-foreground">
                      Gabinete 3ª Vara
                    </span>
                    <span className="text-primary font-bold flex items-center gap-1">
                      <FiCornerDownRight className="w-3 h-3" /> Homologado
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 3. Seção Grid de Pilares Normativos */}
      <section className="w-full bg-card border-t border-card-border py-16 transition-colors duration-300 relative z-10 shrink-0">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pilaresNormativos.map((pilar, index) => {
              const Icon = pilar.icon;
              return (
                <div
                  key={index}
                  className="space-y-3 p-4 rounded-xl hover:bg-background/50 transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-foreground uppercase tracking-wide">
                    {pilar.titulo}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed text-justify">
                    {pilar.descricao}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Rodapé Institucional */}
      <footer className="w-full max-w-7xl mx-auto h-8 px-6 md:px-8 flex items-center justify-between text-[10px] text-muted border-t border-card-border/60 relative z-10 shrink-0">
        <p>© 2026 Seção Judiciária do Amazonas — NUTEC.</p>
        <p className="font-medium tracking-wider uppercase">
          Todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
