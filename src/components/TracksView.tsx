'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { TRACKS, COURSES } from '@/data/coursesData';
import { calculateTrackProgress } from '@/domain/courseProgress';
import { buildTrackJourney } from '@/domain/trackJourney';
import { COURSE_CATALOG_REF } from '@/application/courseCatalogAdapter';
import TrackJourneyTimeline from '@/components/tracks/TrackJourneyTimeline';
import { Track, CandidateProfileType } from '@/types';
import { 
  GraduationCap, 
  Clock, 
  Award, 
  CheckCircle2, 
  BookOpen, 
  Sparkles,
  ChevronDown,
  ChevronUp,
  MapPin,
  Search,
  Target,
  Layers,
  Compass
} from 'lucide-react';

export default function TracksView() {
  const { openCourse, candidateProfileType, completedModules, quizResults, student, currentView } = useApp();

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
  const [selectedAudience, setSelectedAudience] = useState<CandidateProfileType | 'TODOS'>('TODOS');
  const [selectedLevel, setSelectedLevel] = useState<string>('TODOS');
  const [searchQuery, setSearchQuery] = useState('');

  // Sincronizar com o perfil do candidato ativo
  React.useEffect(() => {
    if (candidateProfileType) {
      setSelectedAudience(candidateProfileType);
    }
  }, [candidateProfileType]);

  const toggleExpand = (trackId: string) => {
    setExpandedTrackId(expandedTrackId === trackId ? null : trackId);
  };

  // Cálculo de progresso de cada trilha centralizado no domínio
  const getTrackProgress = (track: Track) => {
    return calculateTrackProgress(track, quizResults, completedModules, COURSE_CATALOG_REF);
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

  // Filtragem de trilhas
  const filteredTracks = TRACKS.filter((track) => {
    // Filtro por aba: Minhas Trilhas só exibe trilhas com progresso real do aluno
    if (activeTab === 'MINHAS') {
      const { completed } = getTrackProgress(track);
      const stepIds = track.steps ? track.steps.map((s) => s.courseId) : track.courseIds;
      const hasProgress = completed > 0 || stepIds.some((id) => (completedModules[id]?.length || 0) > 0);
      if (!hasProgress) return false;
    }

    // Filtro por perfil
    const matchesAudience = 
      selectedAudience === 'TODOS' ||
      track.targetAudienceType === 'TODOS' ||
      (Array.isArray(track.targetAudienceType) && track.targetAudienceType.includes(selectedAudience));

    // Filtro por nível
    const matchesLevel = 
      selectedLevel === 'TODOS' || track.level === selectedLevel;

    // Filtro por busca de texto
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = 
      !q ||
      track.name.toLowerCase().includes(q) ||
      track.description.toLowerCase().includes(q) ||
      track.badgeReward.toLowerCase().includes(q) ||
      (track.steps && track.steps.some((s) => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)));

    return matchesAudience && matchesLevel && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-6xl w-full mx-auto pb-16">
      
      {/* ===================================================== */}
      {/* 1. HERO BANNER PRINCIPAL: CONCEITO & EDUCAÇÃO         */}
      {/* ===================================================== */}
      <div className="w-full bg-white dark:bg-[#110E1B] border border-slate-200 dark:border-[#2D1B4E]/60 rounded-3xl p-6 lg:p-8 shadow-sm dark:shadow-2xl relative overflow-hidden space-y-6">
        
        {/* Cabeçalho do Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10 pb-6 border-b border-[#2D1B4E]/60">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-slate-200 dark:bg-[#171126] border border-slate-300 dark:border-purple-500/30 px-3 py-1 rounded-full text-xs font-semibold text-slate-800 dark:text-zinc-300">
                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                <span>Selos Oficiais de Especialista</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-slate-200 dark:bg-[#171126] border border-slate-300 dark:border-purple-500/30 px-3 py-1 rounded-full text-xs font-semibold text-slate-800 dark:text-zinc-300">
                <MapPin className="w-3.5 h-3.5 text-rose-400" />
                <span>Focado em Curitiba &amp; RMC</span>
              </span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Trilhas de Formação Profissional
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
              Jornadas guiadas passo a passo que conectam múltiplos cursos em uma sequência lógica para você conquistar Selos de Especialista e se destacar no mercado.
            </p>
          </div>

          {/* Card Dinâmico de Métricas */}
          <div className="bg-slate-50 dark:bg-[#171126] border border-slate-300 dark:border-[#2D1B4E] rounded-2xl p-4 sm:p-5 text-center shrink-0 shadow-lg min-w-[190px] flex flex-col items-center justify-center">
            <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {filteredTracks.length}
            </div>
            <div className="text-xs text-zinc-400 font-medium mt-1">
              Trilhas Disponíveis
            </div>
          </div>
        </div>

        {/* Card Informativo/Educativo: Diferença entre Cursos e Trilhas (2 Colunas) */}
        <div className="relative z-10 pt-1">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
            <Compass className="w-4 h-4 text-purple-400" />
            <span>Entenda a Estrutura de Aprendizagem</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Coluna 1: O que são Cursos? */}
            <div className="bg-slate-50 dark:bg-[#171126] border border-slate-300 dark:border-[#2D1B4E] hover:border-purple-500/30 rounded-2xl p-5 space-y-2.5 transition-all">
              <div className="flex items-center gap-2.5 text-white font-bold text-sm">
                <div className="w-8 h-8 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span>O que são Cursos?</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                Módulos individuais e focados. Ideal para quem quer aprender uma habilidade específica de forma rápida (ex: aprender apenas Excel ou apenas LGPD).
              </p>
              <div className="text-[11px] text-zinc-400 pt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                <span>Objetivo pontual e certificação modular por disciplina.</span>
              </div>
            </div>

            {/* Coluna 2: O que são Trilhas? */}
            <div className="bg-[#171126] border border-amber-500/20 hover:border-amber-500/40 rounded-2xl p-5 space-y-2.5 transition-all">
              <div className="flex items-center gap-2.5 text-white font-bold text-sm">
                <div className="w-8 h-8 rounded-xl bg-amber-950/60 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <span>O que são Trilhas?</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                Pacotes completos organizados em etapas sequenciais (Etapa 1 ➔ Etapa 2 ➔ Etapa 3). Ao concluir todos os cursos da trilha, você ganha um Selo Oficial de Especialista para o seu currículo.
              </p>
              <div className="text-[11px] text-amber-300/80 pt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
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
        
        {/* Linha 1: Input de Busca + Filtro por Público */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Pesquisar por formação, selo, etapa ou palavra-chave..."
              className="w-full bg-white dark:bg-[#0D0818] border border-slate-300 dark:border-[#2D1B4E] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-zinc-500 font-semibold focus:outline-none focus:border-purple-600"
            />
          </div>

          <div className="md:col-span-5 flex items-center gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-zinc-400 shrink-0">Para quem:</span>
            <select
              value={selectedAudience}
              onChange={(e) => setSelectedAudience(e.target.value as CandidateProfileType | 'TODOS')}
              className="w-full bg-white dark:bg-[#0D0818] border border-slate-300 dark:border-[#2D1B4E] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-purple-600"
            >
              <option value="TODOS">Todos os Públicos</option>
              <option value="JOVEM_APRENDIZ">🛡️ Jovem Aprendiz</option>
              <option value="ESTAGIARIO">💼 Estagiário</option>
              <option value="PRIMEIRO_EMPREGO">🚀 Primeiro Emprego</option>
              <option value="ESTUDANTE">🎒 Estudante</option>
            </select>
          </div>

        </div>

        {/* Linha 2: Filtro Rápido por Nível */}
        <div className="flex flex-wrap items-center justify-start sm:justify-center gap-2 pt-2 border-t border-slate-300 dark:border-[#2D1B4E]/40 text-xs">
          <span className="text-zinc-400 font-bold shrink-0 flex items-center gap-1.5 mr-1">
            <Target className="w-3.5 h-3.5 text-amber-400" />
            Níveis:
          </span>
          <button
            onClick={() => setSelectedLevel('TODOS')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
              selectedLevel === 'TODOS'
                ? 'bg-purple-700 text-white font-black shadow'
                : 'bg-slate-200 text-slate-800 hover:text-black hover:bg-slate-300 font-bold border border-slate-300 dark:bg-[#0D0818] dark:text-zinc-400 dark:hover:text-white dark:border-[#2D1B4E]'
            }`}
          >
            Todas as Trilhas ({TRACKS.length})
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
                onClick={() => setSelectedLevel(selectedLevel === lvl.id ? 'TODOS' : lvl.id)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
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
          filteredTracks.map((track) => {
            const isExpanded = expandedTrackId === track.id;
            const levelInfo = getLevelBadge(track.level);
            const journey = buildTrackJourney(
              track,
              quizResults,
              completedModules,
              COURSE_CATALOG_REF
            );
            const {
              completedCount,
              totalSteps,
              percentage,
              completedHours,
              totalHours,
              nextStep,
              isCompleted: isTrackCompleted,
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
                      <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                        <span>{totalSteps} Etapas</span>
                      </span>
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
