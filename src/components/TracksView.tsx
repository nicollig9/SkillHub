'use client';

import React, { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { TRACKS } from '@/data/coursesData';
import {
  buildTrackJourney,
  countTracksByStatus,
  filterTracksWithJourneys,
  TrackStatusFilter,
} from '@/domain/trackJourney';
import { COURSE_CATALOG_REF } from '@/application/courseCatalogAdapter';
import { TRACK_OPPORTUNITY_REFS } from '@/application/trackCatalogAdapter';
import TrackJourneyTimeline from '@/components/tracks/TrackJourneyTimeline';
import { 
  GraduationCap, 
  Clock, 
  Award, 
  Briefcase,
  CheckCircle2, 
  BookOpen, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  MapPin,
  RotateCcw,
  Search,
  Target,
  Layers,
  Compass,
  Video
} from 'lucide-react';

export default function TracksView() {
  const { openCourse, completedModules, quizResults, currentView } = useApp();

  // Modo de exibição: Catálogo Completo ("Explorar Trilhas") ou Apenas em Andamento ("Minhas Trilhas")
  const [activeTab, setActiveTab] = useState<'CATALOGO' | 'MINHAS'>('CATALOGO');

  // Sincronizar com a rota/visão ativa (Minhas Trilhas vs Explorar Trilhas)
  React.useEffect(() => {
    if (currentView === 'MINHAS_TRILHAS') {
      setActiveTab('MINHAS');
    } else if (currentView === 'TRILHAS_DISPONIVEIS' || currentView === 'TRILHAS') {
      setActiveTab('CATALOGO');
    }
  }, [currentView]);

  // Cards recolhidos por padrão (accordion)
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<TrackStatusFilter>('TODAS');
  const [selectedLevel, setSelectedLevel] = useState<string>('TODOS');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleExpand = (trackId: string) => {
    setExpandedTrackId(expandedTrackId === trackId ? null : trackId);
  };

  // Construção pura da jornada de cada trilha (progresso, carga horária, selos e vagas RMC)
  const tracksWithJourneys = useMemo(
    () =>
      TRACKS.map((track) => ({
        track,
        journey: buildTrackJourney(
          track,
          quizResults,
          completedModules,
          COURSE_CATALOG_REF,
          TRACK_OPPORTUNITY_REFS
        ),
      })),
    [quizResults, completedModules]
  );

  const statusCounts = useMemo(
    () => countTracksByStatus(tracksWithJourneys),
    [tracksWithJourneys]
  );

  const filteredTracks = useMemo(
    () =>
      filterTracksWithJourneys(tracksWithJourneys, {
        activeTab,
        statusFilter: selectedStatus,
        level: selectedLevel,
        searchQuery,
      }),
    [tracksWithJourneys, activeTab, selectedStatus, selectedLevel, searchQuery]
  );

  const hasActiveFilters =
    selectedStatus !== 'TODAS' ||
    selectedLevel !== 'TODOS' ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedStatus('TODAS');
    setSelectedLevel('TODOS');
    setSearchQuery('');
  };

  // Estilos de badge por nível
  const getLevelBadge = (level?: string) => {
    switch (level) {
      case 'Iniciante':
        return {
          label: '🟢 Nível 1: Iniciante',
          class: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
        };
      case 'Intermediário':
        return {
          label: '🟡 Nível 2: Intermediário',
          class: 'bg-amber-950/60 text-amber-300 border-amber-500/30'
        };
      case 'Avançado':
        return {
          label: '🔴 Nível 3: Avançado',
          class: 'bg-rose-950/60 text-rose-300 border-rose-500/30'
        };
      default:
        return {
          label: 'Formação Oficial',
          class: 'bg-purple-950/60 text-purple-300 border-purple-500/30'
        };
    }
  };

  return (
    <div className="space-y-8 max-w-6xl w-full mx-auto pb-16">
      
      {/* ===================================================== */}
      {/* 1. HERO BANNER PRINCIPAL: CONCEITO & EDUCAÇÃO         */}
      {/* ===================================================== */}
      <div className="w-full bg-white dark:bg-[#110E1B] border border-slate-200 dark:border-[#2D1B4E]/60 rounded-3xl p-5 sm:p-7 lg:p-8 shadow-sm dark:shadow-2xl relative overflow-hidden space-y-6 sm:space-y-7">
        
        {/* Cabeçalho do Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 sm:gap-6 relative z-10 pb-6 border-b border-slate-200 dark:border-[#2D1B4E]/60">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-purple-50 dark:bg-[#171126] border border-purple-200 dark:border-purple-500/30 px-3 py-1 rounded-full text-xs font-semibold text-purple-800 dark:text-zinc-200">
                <GraduationCap className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Selos Oficiais de Especialista</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-rose-50 dark:bg-[#171126] border border-rose-200 dark:border-purple-500/30 px-3 py-1 rounded-full text-xs font-semibold text-rose-800 dark:text-zinc-200">
                <MapPin className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
                <span>Focado em Curitiba &amp; RMC</span>
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
              Trilhas de Formação Profissional
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Jornadas guiadas passo a passo que conectam múltiplos cursos em uma sequência lógica para você conquistar Selos de Especialista e se destacar no mercado.
            </p>
          </div>

          {/* Card Dinâmico de Métricas */}
          <div className="w-full md:w-auto bg-slate-50 dark:bg-[#171126] border border-slate-200 dark:border-[#2D1B4E] rounded-2xl px-6 py-4 sm:py-5 text-center shrink-0 shadow-sm dark:shadow-lg min-w-[180px] flex flex-row md:flex-col items-center justify-between md:justify-center gap-2">
            <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {filteredTracks.length}
            </div>
            <div className="text-xs text-slate-600 dark:text-zinc-400 font-semibold">
              {filteredTracks.length === 1 ? 'Trilha Disponível' : 'Trilhas Disponíveis'}
            </div>
          </div>
        </div>

        {/* Seção Explicativa: Diferença entre Cursos e Trilhas (2 Colunas) */}
        <div className="relative z-10 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400 flex items-center gap-2">
              <Compass className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Entenda a Estrutura de Aprendizagem</span>
            </div>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">
              Escolha módulos pontuais ou siga uma jornada completa
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Coluna 1: O que são Cursos? */}
            <div className="bg-slate-50/90 dark:bg-[#171126]/90 border border-slate-200 dark:border-[#2D1B4E] hover:border-purple-400/50 dark:hover:border-purple-500/40 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-700 dark:text-purple-300 shrink-0">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      O que são Cursos?
                    </h2>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-100/80 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30 shrink-0">
                    Módulo Único
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                  Módulos individuais e focados. Ideal para quem quer aprender uma habilidade específica de forma rápida (ex: aprender apenas Excel ou apenas LGPD).
                </p>
              </div>

              <div className="text-[11px] font-medium text-slate-600 dark:text-zinc-400 pt-3 border-t border-slate-200/80 dark:border-[#2D1B4E]/70 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />
                <span>Objetivo pontual e certificação modular por disciplina.</span>
              </div>
            </div>

            {/* Coluna 2: O que são Trilhas? */}
            <div className="bg-gradient-to-br from-purple-50/90 via-amber-50/40 to-white dark:from-[#1B1230] dark:via-[#171126] dark:to-[#140E24] border border-amber-300/80 dark:border-amber-500/30 hover:border-amber-400 dark:hover:border-amber-500/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-500/40 flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0">
                      <Layers className="w-4 h-4" />
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                      O que são Trilhas?
                    </h2>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/40 shrink-0">
                    Jornada + Selo
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                  Pacotes completos organizados em etapas sequenciais (Etapa 1 ➔ Etapa 2 ➔ Etapa 3). Ao concluir todos os cursos da trilha, você ganha um Selo Oficial de Especialista para o seu currículo.
                </p>
              </div>

              <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300/90 pt-3 border-t border-amber-200/80 dark:border-amber-500/20 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                <span>Formação integrada com selo master reconhecido por empresas.</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ===================================================== */}
      {/* 2. BARRA DE FILTROS & PESQUISA                        */}
      {/* ===================================================== */}
      <div className="w-full bg-white dark:bg-[#140E24] border border-slate-300 dark:border-[#2D1B4E]/60 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        
        {/* Linha 1: Input de Busca Direta */}
        <div className="relative">
          <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar trilha, selo, vaga da RMC ou etapa..."
            className="w-full bg-white dark:bg-[#0D0818] border border-slate-300 dark:border-[#2D1B4E] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-zinc-500 font-semibold focus:outline-none focus:border-purple-600"
          />
        </div>

        {/* Linha 2: Filtros Rápidos por Status da Jornada */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-300 dark:border-[#2D1B4E]/40 text-xs">
          <span className="text-slate-700 dark:text-zinc-400 font-bold shrink-0 flex items-center gap-1.5 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            Status:
          </span>
          {(
            [
              { id: 'TODAS', label: 'Todas', count: statusCounts.TODAS },
              { id: 'EM_ANDAMENTO', label: 'Em Andamento', count: statusCounts.EM_ANDAMENTO },
              { id: 'CONCLUIDAS', label: 'Concluídas', count: statusCounts.CONCLUIDAS },
              { id: 'NAO_INICIADAS', label: 'Não Iniciadas', count: statusCounts.NAO_INICIADAS },
            ] as const
          ).map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setSelectedStatus(st.id)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedStatus === st.id
                  ? 'bg-purple-700 text-white font-black shadow'
                  : 'bg-slate-200 text-slate-800 hover:text-black hover:bg-slate-300 border border-slate-300 dark:bg-[#0D0818] dark:text-zinc-400 dark:hover:text-white dark:border-[#2D1B4E]'
              }`}
            >
              <span>{st.label}</span>
              <span className="text-[10px] opacity-80">({st.count})</span>
            </button>
          ))}
        </div>

        {/* Linha 3: Filtro Rápido por Nível + Feedback de Resultado */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-300 dark:border-[#2D1B4E]/40 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-700 dark:text-zinc-400 font-bold shrink-0 flex items-center gap-1.5 mr-1">
              <Target className="w-3.5 h-3.5 text-amber-400" />
              Níveis:
            </span>
            <button
              type="button"
              onClick={() => setSelectedLevel('TODOS')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                selectedLevel === 'TODOS'
                  ? 'bg-purple-700 text-white font-black shadow'
                  : 'bg-slate-200 text-slate-800 hover:text-black hover:bg-slate-300 font-bold border border-slate-300 dark:bg-[#0D0818] dark:text-zinc-400 dark:hover:text-white dark:border-[#2D1B4E]'
              }`}
            >
              Todos ({TRACKS.length})
            </button>
            
            {[
              { id: 'Iniciante', label: '🟢 Iniciante' },
              { id: 'Intermediário', label: '🟡 Intermediário' },
              { id: 'Avançado', label: '🔴 Avançado' }
            ].map((lvl) => {
              const count = TRACKS.filter((t) => t.level === lvl.id).length;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSelectedLevel(selectedLevel === lvl.id ? 'TODOS' : lvl.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    selectedLevel === lvl.id
                      ? 'bg-purple-700 text-white font-black shadow ring-2 ring-purple-600/50'
                      : 'bg-slate-200 text-slate-800 hover:text-black hover:bg-slate-300 font-bold border border-slate-300 dark:bg-[#0D0818] dark:text-zinc-400 dark:hover:text-white dark:border-[#2D1B4E]'
                  }`}
                >
                  <span>{lvl.label}</span>
                  <span className="text-[10px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-zinc-400">
            <span>
              Exibindo <strong className="text-slate-900 dark:text-white">{filteredTracks.length}</strong> de {TRACKS.length} trilhas
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-[#1F1535] hover:bg-slate-300 dark:hover:bg-[#2A1C47] text-slate-800 dark:text-purple-200 font-semibold transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Limpar filtros</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* ===================================================== */}
      {/* 3. LISTAGEM DE TRILHAS (ACCORDION RECOLHIDO PADRÃO)   */}
      {/* ===================================================== */}
      <div className="space-y-4">
        {filteredTracks.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-[#140E24] rounded-2xl border border-slate-300 dark:border-[#2D1B4E] p-6 space-y-3">
            <Layers className="w-10 h-10 text-purple-400 mx-auto" />
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {activeTab === 'MINHAS' ? 'Nenhuma trilha em andamento' : 'Nenhuma trilha encontrada'}
            </p>
            <p className="text-xs text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
              {activeTab === 'MINHAS' 
                ? 'Você ainda não iniciou nenhuma trilha de qualificação. Escolha uma das trilhas disponíveis no catálogo para começar seu aprendizado e conquistar selos de especialista!'
                : 'Tente ajustar seus termos de pesquisa ou filtros selecionados.'}
            </p>
            {activeTab === 'MINHAS' && (
              <button
                onClick={() => setActiveTab('CATALOGO')}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow transition-all inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>Explorar Trilhas Disponíveis</span>
              </button>
            )}
          </div>
        ) : (
          filteredTracks.map(({ track, journey }) => {
            const isExpanded = expandedTrackId === track.id;
            const levelInfo = getLevelBadge(track.level);
            const {
              completedCount,
              totalSteps,
              percentage,
              completedHours,
              totalHours,
              totalVideosCount,
              nextStep,
              isCompleted: isTrackCompleted,
              passportBadges,
              matchingOpportunities,
            } = journey;

            return (
              <div
                key={track.id}
                className={`bg-white dark:bg-[#140E24] border border-slate-300 dark:border-[#2D1B4E]/60 rounded-3xl p-5 sm:p-6 shadow-sm dark:shadow-xl transition-all duration-200 ${
                  isExpanded 
                    ? 'border-[#8B5CF6]/70 shadow-purple-950/40 ring-1 ring-[#8B5CF6]/30' 
                    : 'border-[#2D1B4E]/60 hover:border-purple-500/40'
                }`}
              >
                {/* TOPO DO CARD: Visualização Recolhida (Accordion Header) */}
                <div
                  onClick={() => toggleExpand(track.id)}
                  className="cursor-pointer select-none space-y-4"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleExpand(track.id);
                    }
                  }}
                >
                  {/* Linha Superior: Badges de Nível, Categoria, Horas e Cursos */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-md border ${levelInfo.class}`}>
                        {levelInfo.label}
                      </span>
                      <span className="text-[10px] font-bold bg-slate-200 text-slate-900 border border-slate-300 dark:bg-[#1F1535] dark:text-zinc-300 dark:border-[#2D1B4E] px-2.5 py-0.5 rounded-md">
                        {track.category}
                      </span>
                      <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        <span>
                          {completedHours}h / {totalHours}h
                        </span>
                      </span>
                      <span className="text-xs font-semibold text-slate-600 dark:text-zinc-400 flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-purple-500 dark:text-purple-400" />
                        <span>{totalSteps} Etapas</span>
                      </span>
                      {totalVideosCount > 0 && (
                        <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-100/70 dark:bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                          <Video className="w-3 h-3" />
                          <span>{totalVideosCount} {totalVideosCount === 1 ? 'vídeo' : 'vídeos'} de apoio</span>
                        </span>
                      )}
                      {matchingOpportunities.length > 0 && (
                        <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-950/50 border border-emerald-500/30 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
                          <Briefcase className="w-3 h-3" />
                          <span>{matchingOpportunities.length} {matchingOpportunities.length === 1 ? 'vaga RMC' : 'vagas RMC'}</span>
                        </span>
                      )}
                      {passportBadges.length > 1 && (
                        <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-100/70 dark:bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded-md hidden sm:inline-flex items-center gap-1">
                          <span>+{passportBadges.length - 1} selos no Passaporte</span>
                        </span>
                      )}
                    </div>

                    {/* Destaque para o Selo Final no Header */}
                    <div className="inline-flex items-center gap-1.5 bg-[#1F1535] border border-amber-500/30 px-3 py-1 rounded-xl text-xs font-bold text-amber-300">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>Selo: {track.badgeReward}</span>
                    </div>
                  </div>

                  {/* Linha Central: Título e Descrição da Trilha */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-3xl">
                      <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight transition-colors">
                        {track.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-medium">
                        {track.description}
                      </p>
                    </div>

                    {/* Botão de Expansão / Toggle */}
                    <div className="shrink-0 flex items-center gap-2 self-start md:self-center">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                          isExpanded 
                            ? 'bg-[#2D164E] text-white border-purple-500/50 shadow' 
                            : 'bg-[#171126] text-zinc-300 border-[#2D1B4E] hover:border-purple-500/30'
                        }`}
                      >
                        <span>{isExpanded ? 'Recolher Trilha' : 'Ver Etapas da Trilha'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-purple-300 transition-transform" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-purple-300 transition-transform" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Linha Inferior: Barra de Progresso Visual e Próximo Passo */}
                  <div className="pt-2 border-t border-slate-300 dark:border-[#2D1B4E]/40 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-zinc-400">
                      <span className="font-medium">
                        {completedCount} de {totalSteps}{' '}
                        {totalSteps === 1 ? 'etapa concluída' : 'etapas concluídas'} ({completedHours}h de{' '}
                        {totalHours}h)
                      </span>
                      <div className="flex items-center gap-3">
                        {isTrackCompleted ? (
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Trilha Concluída!</span>
                          </span>
                        ) : nextStep ? (
                          <span className="text-amber-700 dark:text-amber-300 font-semibold hidden sm:inline">
                            Próximo: Etapa #{nextStep.step.stepNumber} — {nextStep.step.title}
                          </span>
                        ) : null}
                        <span className="font-bold text-slate-900 dark:text-zinc-200">
                          {percentage}% concluído
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-slate-200 dark:bg-[#0D0818] rounded-full overflow-hidden border border-slate-300 dark:border-[#2D1B4E]/60">
                      <div
                        className="h-full bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-emerald-400 transition-all duration-500 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* ===================================================== */}
                {/* CONTEÚDO EXPANDIDO: LINHA DO TEMPO / ETAPAS           */}
                {/* ===================================================== */}
                {isExpanded && (
                  <TrackJourneyTimeline
                    track={track}
                    journey={journey}
                    onOpenCourse={openCourse}
                  />
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
