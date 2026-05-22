"use client";

import { useState } from "react";
import {
  FiLock,
  FiUnlock,
  FiChevronRight,
  FiGrid,
  FiCalendar,
  FiClock,
  FiFileText,
} from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarChefia() {
  const pathname = usePathname();

  // 1. Inicialização Pura do Estado: O menu sempre nasce colapsado (padrão SSR seguro)
  // Sem useEffects síncronos injetando dados na montagem, o erro desaparece de vez.
  const [isCollapsed, setIsCollapsed] = useState<boolean>(true);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [isHoveringButton, setIsHoveringButton] = useState(false);

  const handleSidebarMouseEnter = () => {
    if (!isLocked) setIsCollapsed(false);
  };

  const handleSidebarMouseLeave = () => {
    if (!isLocked) setIsCollapsed(true);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    // Regra estrita do botão divisor:
    if (isCollapsed) {
      // Se colapsado, expande e trava (Cadeado Fechado)
      setIsCollapsed(false);
      setIsLocked(true);
    } else {
      if (isLocked) {
        // Se expandido e travado, destrava, colapsa e devolve ao piloto automático (Setas)
        setIsCollapsed(true);
        setIsLocked(false);
      } else {
        // Se expandido temporariamente via hover, trava no modo expandido (Cadeado Fechado)
        setIsLocked(true);
      }
    }
  };

  const navigationLinks = [
    { href: "/painel-chefia", label: "Painel do Gestor", icon: FiGrid },
    {
      href: "/chefia/validar-ocorrencia",
      label: "Validar Ocorrências",
      icon: FiCalendar,
    },
    {
      href: "/chefia/escalas-unidade",
      label: "Escalas da Unidade",
      icon: FiClock,
    },
    {
      href: "/chefia/espelho-equipe",
      label: "Espelho de Equipe",
      icon: FiFileText,
    },
  ];

  return (
    <div
      onMouseEnter={handleSidebarMouseEnter}
      onMouseLeave={handleSidebarMouseLeave}
      className={`relative h-screen bg-card border-r border-card-border transition-all duration-300 ease-in-out flex flex-col z-20 shrink-0 will-change-[width] ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* ÁREA DE LOGO INSTITUCIONAL */}
      <div className="p-4 border-b border-card-border flex items-center gap-3 overflow-hidden h-16 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-xs">SECP</span>
        </div>
        <div
          className={`flex flex-col transition-all duration-300 ease-in-out origin-left ${
            isCollapsed
              ? "opacity-0 scale-95 pointer-events-none max-w-0"
              : "opacity-100 scale-100 max-w-xs"
          }`}
        >
          <span className="font-bold text-sm text-foreground tracking-tight leading-none">
            JFAM
          </span>
          <span className="text-[10px] text-muted font-medium whitespace-nowrap mt-0.5">
            Controle de Ponto
          </span>
        </div>
      </div>

      {/* LINKS DE NAVEGAÇÃO CORPORATIVA */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto overflow-x-hidden">
        <div
          className={`text-[10px] font-bold uppercase tracking-wider text-muted px-3 py-2 h-8 transition-opacity duration-200 ${
            isCollapsed ? "opacity-0" : "opacity-100"
          }`}
        >
          {isCollapsed ? "" : "Menu"}
        </div>

        {navigationLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group relative ${
                isActive
                  ? "bg-primary/10 text-primary font-semibold border-l-4 border-primary pl-2.5"
                  : "text-foreground hover:bg-background/80"
              }`}
            >
              <Icon
                className={`w-5 h-5 shrink-0 transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-muted group-hover:text-primary"
                }`}
              />
              <span
                className={`text-sm font-medium whitespace-nowrap transition-all duration-300 ease-in-out origin-left ${
                  isCollapsed
                    ? "opacity-0 translate-x-[-10px] pointer-events-none"
                    : "opacity-100 translate-x-0"
                }`}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* BOTÃO DA DIVISÓRIA (CONTROLE DE TRAVA MECÂNICA) */}
      <button
        type="button"
        onClick={handleButtonClick}
        onMouseEnter={(e) => {
          e.stopPropagation();
          setIsHoveringButton(true);
        }}
        onMouseLeave={() => setIsHoveringButton(false)}
        className={`absolute right-[-14px] top-20 w-7 h-7 rounded-full bg-card border border-card-border flex items-center justify-center shadow-sm pointer-events-auto transition-all duration-200 cursor-pointer hover:scale-105 hover:border-2 hover:border-primary z-30 ${
          isLocked && !isCollapsed ? "ring-2 ring-primary/40" : ""
        }`}
      >
        {isCollapsed ? (
          isHoveringButton ? (
            <FiUnlock className="w-4 h-4 text-primary" />
          ) : (
            <FiChevronRight className="w-4 h-4 text-muted" />
          )
        ) : isLocked ? (
          <FiLock className="w-4 h-4 text-primary" />
        ) : (
          <FiUnlock className="w-4 h-4 text-muted" />
        )}
      </button>
    </div>
  );
}
