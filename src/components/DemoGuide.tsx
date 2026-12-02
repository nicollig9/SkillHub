'use client';

import React, { useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Lightbulb,
  LogOut,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CandidateProfileType } from '@/types';
import { getFeatureGuideContent, getRouteGuideContent } from '@/components/demo/demoGuideContent';

export interface DemoGuideProps {
  mode?: 'page' | 'feature';
}

export default function DemoGuide({ mode = 'page' }: DemoGuideProps) {
  const pathname = usePathname();
  const {
    isDemoMode,
    isAuthenticated,
    currentView,
    role,
    candidateProfileType,
    loginUser,
    logout,
    setCurrentView,
  } = useApp();

  const [isDismissed, setIsDismissed] = useState<boolean>(false);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const routeGuide = useMemo(() => getRouteGuideContent(pathname, role), [pathname, role]);
  const featureGuide = useMemo(
    () => getFeatureGuideContent(role, currentView),
    [role, currentView]
  );

  if (mode === 'page') {
    if (!isDemoMode || !isAuthenticated || pathname === '/login') {
      return null;
    }

    if (isDismissed) {
      return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-2 pb-1 print:hidden animate-fadeIn">
          <button
            type="button"
            onClick={() => setIsDismissed(false)}
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 text-purple-200 border border-purple-500/30 shadow-sm transition-all cursor-pointer"
            title="Reabrir a visita guiada desta página"
          >
            <Compass className="w-3.5 h-3.5 text-amber-300 animate-spin-slow" />
            <span>Ver Dica de Avaliação da Página</span>
            <Eye className="w-3.5 h-3.5 text-purple-300" />
          </button>
        </div>
      );
    }

    return (
      <aside
        aria-label="Guia do Modo Demonstração"
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-1 print:hidden animate-fadeIn"
      >
        <div
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${routeGuide.accentBg} backdrop-blur-xl border ${routeGuide.accentBorder} p-4 sm:p-5 shadow-2xl transition-all`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-black/30 border border-white/10 shadow-inner">
                  {routeGuide.icon}
                </span>

                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-900/60 text-purple-200 border border-purple-400/30">
                  {routeGuide.tag}
                </span>

                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  Guia de Avaliação
                </span>

                {routeGuide.badges.map((b) => (
                  <span
                    key={b}
                    className="hidden lg:inline-flex text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/5 text-zinc-300 border border-white/10"
                  >
                    {b}
                  </span>
                ))}
              </div>

              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <span>{routeGuide.title}</span>
              </h2>

              {!isCollapsed && (
                <p className="text-xs sm:text-sm text-purple-100/90 dark:text-zinc-200 leading-relaxed font-normal max-w-4xl">
                  {routeGuide.description}
                </p>
              )}

              {!isCollapsed && routeGuide.whatToTest.length > 0 && (
                <div className="mt-3 p-3 rounded-xl bg-black/30 border border-white/10 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>💡 O que testar nesta página durante a avaliação:</span>
                  </div>
                  <ul className="space-y-1 pl-1">
                    {routeGuide.whatToTest.map((tip, idx) => (
                      <li
                        key={idx}
                        className="text-[11px] sm:text-xs text-zinc-300 flex items-start gap-2 leading-snug"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 shrink-0 pt-1 border-t md:border-t-0 border-white/10">
              <button
                type="button"
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="text-[11px] font-semibold text-purple-200 hover:text-white px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-1.5"
                title={isCollapsed ? 'Expandir explicações detalhadas' : 'Recolher detalhes do card'}
              >
                <span>{isCollapsed ? 'Expandir Dica' : 'Recolher'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDismissed(true)}
                className="text-[11px] font-semibold text-zinc-400 hover:text-zinc-200 px-2.5 py-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer flex items-center gap-1.5"
                title="Ocultar esta dica durante a navegação desta página"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Ocultar Dica</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    );
  }

  if (!isDemoMode) {
    return null;
  }

  const getProfileLabel = () => {
    if (role === 'RECRUTADOR') return 'Empresa / Recrutador RH';
    if (candidateProfileType === 'ESTAGIARIO') return 'Estagiário (Lei 11.788)';
    if (candidateProfileType === 'PRIMEIRO_EMPREGO') return '1º Emprego (Sem Experiência)';
    return 'Jovem Aprendiz (Lei 10.097)';
  };

  const switchDemoProfile = (targetProfile: CandidateProfileType) => {
    loginUser(
      'demo@skillhub.com.br',
      'ALUNO',
      targetProfile,
      `Visitante (Demonstração - ${targetProfile})`,
      true
    );
  };

  const switchDemoToCompany = () => {
    loginUser(
      'rh.demo@empresa.com.br',
      'RECRUTADOR',
      'JOVEM_APRENDIZ',
      'Empresa Parceira (Demonstração)',
      true
    );
  };

  return (
    <div className="w-full mb-6 relative z-20">
      <div className="rounded-2xl border border-amber-500/40 bg-gradient-to-br from-[#230D42] via-[#1A0A31] to-[#120524] text-white shadow-xl overflow-hidden transition-all duration-300">
        <div className="px-4 py-3 bg-gradient-to-r from-amber-600/30 via-purple-600/30 to-amber-600/20 border-b border-amber-500/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1.5 shadow-sm">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Modo Demonstração Ativo</span>
              </span>
              <span className="text-xs text-purple-200 hidden sm:inline">
                • Navegando como: <strong className="text-amber-300">{getProfileLabel()}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 bg-[#10061D]/80 p-1 rounded-xl border border-purple-500/30 text-[11px]">
              <span className="text-purple-300 px-1.5 font-semibold">Testar como:</span>
              <button
                type="button"
                onClick={() => switchDemoProfile('JOVEM_APRENDIZ')}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  role === 'ALUNO' && candidateProfileType === 'JOVEM_APRENDIZ'
                    ? 'bg-purple-600 text-white font-bold'
                    : 'text-purple-300 hover:text-white'
                }`}
                title="Mudar para visão de Jovem Aprendiz"
              >
                Aprendiz
              </button>
              <button
                type="button"
                onClick={() => switchDemoProfile('ESTAGIARIO')}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  role === 'ALUNO' && candidateProfileType === 'ESTAGIARIO'
                    ? 'bg-purple-600 text-white font-bold'
                    : 'text-purple-300 hover:text-white'
                }`}
                title="Mudar para visão de Estagiário"
              >
                Estágio
              </button>
              <button
                type="button"
                onClick={() => switchDemoProfile('PRIMEIRO_EMPREGO')}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  role === 'ALUNO' && candidateProfileType === 'PRIMEIRO_EMPREGO'
                    ? 'bg-purple-600 text-white font-bold'
                    : 'text-purple-300 hover:text-white'
                }`}
                title="Mudar para visão de 1º Emprego"
              >
                1º Emprego
              </button>
              <button
                type="button"
                onClick={switchDemoToCompany}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  role === 'RECRUTADOR'
                    ? 'bg-amber-600 text-white font-bold'
                    : 'text-amber-300 hover:text-white'
                }`}
                title="Mudar para visão de Empresa RH"
              >
                Empresa RH
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-2.5 py-1 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-500/40 text-purple-200 text-xs font-semibold flex items-center gap-1.5 transition-all"
              title={isExpanded ? 'Recolher explicações desta tela' : 'Ver explicações detalhadas desta tela'}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
              <span>{isExpanded ? 'Recolher Guia' : 'Como Funciona Esta Página?'}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={logout}
              className="px-2.5 py-1 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 text-rose-300 hover:text-white text-xs font-semibold flex items-center gap-1 transition-all"
              title="Encerrar tour e voltar para o login"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sair do Tour</span>
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="p-4 sm:p-5 space-y-4 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-800/40 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-900/50 border border-purple-500/40 flex items-center justify-center shrink-0">
                  {featureGuide.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {featureGuide.badge}
                    </span>
                  </div>
                  <h2 className="text-sm sm:text-base font-extrabold text-white">
                    {featureGuide.title}
                  </h2>
                </div>
              </div>

              <div className="text-[11px] text-purple-300 bg-purple-950/50 px-3 py-1.5 rounded-xl border border-purple-700/30">
                💡 <span className="font-semibold text-white">Objetivo Pedagógico:</span> Explicação ativa do Modo Demonstração
              </div>
            </div>

            <p className="text-xs sm:text-sm text-purple-100 leading-relaxed font-normal">
              {featureGuide.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
              <div className="p-3.5 rounded-xl bg-[#140625]/90 border border-purple-500/30 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Como Funciona Esta Funcionalidade:</span>
                </div>
                <ul className="space-y-1.5 text-xs text-purple-200">
                  {featureGuide.howItWorks.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-[#140625]/90 border border-purple-500/30 space-y-2">
                <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-emerald-400" />
                  <span>O Que Você Pode Testar Nesta Tela:</span>
                </div>
                <ul className="space-y-1.5 text-xs text-purple-200">
                  {featureGuide.whatToTest.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold shrink-0">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-600/40 flex items-start gap-2.5 text-xs text-purple-200">
              <ShieldCheck className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Proteção Legal & Compliance Aplicado: </strong>
                <span>{featureGuide.legalRule}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-purple-800/40 text-[11px]">
              <span className="text-purple-300 font-medium">Navegação rápida do tour:</span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentView('DASHBOARD')}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    currentView === 'DASHBOARD'
                      ? 'bg-purple-600 border-purple-400 text-white font-bold'
                      : 'bg-purple-950/50 border-purple-700/40 text-purple-300 hover:text-white'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentView('CURSOS')}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    currentView === 'CURSOS' || currentView === 'CURSOS_DISPONIVEIS'
                      ? 'bg-purple-600 border-purple-400 text-white font-bold'
                      : 'bg-purple-950/50 border-purple-700/40 text-purple-300 hover:text-white'
                  }`}
                >
                  Cursos & Quizzes
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentView('MAPA_PROXIMIDADE')}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    currentView === 'MAPA_PROXIMIDADE'
                      ? 'bg-purple-600 border-purple-400 text-white font-bold'
                      : 'bg-purple-950/50 border-purple-700/40 text-purple-300 hover:text-white'
                  }`}
                >
                  Mapa por Bairro
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentView('HOLERITE')}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    currentView === 'HOLERITE'
                      ? 'bg-purple-600 border-purple-400 text-white font-bold'
                      : 'bg-purple-950/50 border-purple-700/40 text-purple-300 hover:text-white'
                  }`}
                >
                  Simulador de Holerite
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentView('BADGES_PERFIL')}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    currentView === 'BADGES_PERFIL'
                      ? 'bg-purple-600 border-purple-400 text-white font-bold'
                      : 'bg-purple-950/50 border-purple-700/40 text-purple-300 hover:text-white'
                  }`}
                >
                  Badges & Carteira
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
