"use client";

import React, { useState } from "react";
import {
  FiShield,
  FiLock,
  FiUser,
  FiAlertTriangle,
  FiEye,
  FiEyeOff,
  FiClock,
} from "react-icons/fi";

export default function LoginPage() {
  // Estados reativos para controle do formulário e UX
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simulação de autenticação integrada com o barramento da JFAM
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    if (!matricula || !senha) {
      setError(
        "Por favor, preencha todos os campos obrigatórios corporativos.",
      );
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      if (matricula === "AM123" && senha === "ponto123") {
        // Simulação da estratégia JWT salvando o token em cookie seguro
        document.cookie =
          "jaraki_ponto_token=mocked-jwt-token-jfam; path=/; max-age=28800; SameSite=Strict";

        // Captura se havia alguma rota que o servidor tentou acessar previamente
        const params = new URLSearchParams(window.location.search);
        const callbackUrl = params.get("callbackUrl") || "/servidor/dashboard";

        window.location.href = callbackUrl;
      } else {
        setError(
          "Credenciais inválidas ou usuário não localizado na sub-rede JFAM.",
        );
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-background px-4 overflow-hidden transition-colors duration-300">
      {/* Container Principal em Card - Orbund SIS Blueprint */}
      <div className="w-full max-w-md bg-card border border-card-border rounded-xl p-8 shadow-xl transition-all duration-300">
        {/* Cabeçalho de Identificação Institucional */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
            <FiClock className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            PONTOJUS
          </h1>
          <p className="text-xs text-muted mt-1 uppercase tracking-wider font-semibold">
            Justiça Federal do Amazonas — JFAM
          </p>
          <span className="text-[10px] bg-background border border-card-border text-muted px-2 py-0.5 rounded-full mt-2 font-medium">
            Portaria DIREF 135/2025
          </span>
        </div>

        {/* Banner de Aviso Reativo de Erro (Se houver) */}
        {error && (
          <div className="mb-6 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-start gap-2.5 text-rose-600 dark:text-rose-400 text-xs animate-fadeIn">
            <FiAlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        {/* Formulário de Acesso Técnico */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Campo: Matrícula Funcional */}
          <div className="space-y-1.5">
            <label
              htmlFor="matricula"
              className="text-xs font-bold text-foreground/80 uppercase tracking-wider"
            >
              Matrícula Funcional
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-muted">
                <FiUser className="w-4 h-4" />
              </span>
              <input
                id="matricula"
                type="text"
                placeholder="Ex: AM12345"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value)}
                disabled={isLoading}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg bg-background border border-card-border text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors disabled:opacity-50"
              />
            </div>
          </div>

          {/* Campo: Senha do Sistema */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="senha"
                className="text-xs font-bold text-foreground/80 uppercase tracking-wider"
              >
                Senha de Acesso
              </label>
              <a
                href="#"
                className="text-xs font-medium text-primary hover:underline"
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    "Para recuperação de credenciais, abra um chamado no SEI direcionado ao NUTEC.",
                  );
                }}
              >
                Esqueceu a senha?
              </a>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-muted">
                <FiLock className="w-4 h-4" />
              </span>
              <input
                id="senha"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                disabled={isLoading}
                className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg bg-background border border-card-border text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors disabled:opacity-50"
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-muted hover:text-foreground transition-colors cursor-pointer disabled:opacity-50"
              >
                {showPassword ? (
                  <FiEyeOff className="w-4 h-4" />
                ) : (
                  <FiEye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Termo de Responsabilidade Legal Exigido pela Auditoria */}
          <div className="pt-1">
            <p className="text-[10px] text-muted text-justify leading-relaxed">
              * Notificação de Segurança: O acesso a este sistema é restrito a
              servidores e autoridades da Seção Judiciária do Amazonas. Toda e
              qualquer retificação manual ou batida de ponto será registrada de
              forma imutável no Log de Auditoria para fiscalização da
              Corregedoria.
            </p>
          </div>

          {/* Botão de Submissão Executivo */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 active:scale-[0.99] transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Autenticando no Barramento...</span>
              </>
            ) : (
              <span>Entrar no Sistema</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
