'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  COURSES, 
  CURSO_EQUILIBRIO_EMOCIONAL,
  CURSO_EXCEL_AVANCADO_ANALISE_DADOS,
  CURSO_ANALISE_DADOS_POWER_BI
} from '@/data/coursesData';
import { 
  BookOpen, 
  CheckCircle2, 
  Award, 
  Clock, 
  AlertTriangle, 
  Check, 
  HelpCircle, 
  ArrowLeft,
  Maximize2,
  Download,
  Play,
  Lock,
  X,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  ArrowRight
} from 'lucide-react';
import OrcamentoMindMap from '@/components/OrcamentoMindMap';
import PremiumCertificateModal from '@/components/PremiumCertificateModal';
import { generateCertificateCode } from '@/utils/certificateUtils';
import {
  calculateCourseProgress,
  calculateModuleSectionProgress,
  CompletedSectionsMap,
  getCourseCompletedModuleIds,
  isCourseCompleted as checkCourseCompleted,
} from '@/domain/courseProgress';
import {
  getCourseSections,
  getCourseTimer,
  saveCourseSections,
  saveCourseTimer,
} from '@/infrastructure/storage';
function DualVideoGridPlayer({
  video1,
  video2,
  theme = 'pink'
}: {
  video1: {
    title: string;
    badge: string;
    description: string;
    youtubeId: string;
    url: string;
    autoPlay: boolean;
  };
  video2: {
    title: string;
    badge: string;
    description: string;
    youtubeId: string;
    url: string;
    autoPlay: boolean;
  };
  theme?: 'pink' | 'cyan' | 'purple';
}) {
  const [video1Muted, setVideo1Muted] = useState(true);
  const [video2Muted, setVideo2Muted] = useState(true);

  const isCyan = theme === 'cyan';
  const isPurple = theme === 'purple';
  const cardBorder = isCyan 
    ? 'border-cyan-500/30' 
    : isPurple 
    ? 'border-purple-500/30' 
    : 'border-pink-500/30';
  const badgeClass = isCyan 
    ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/30' 
    : isPurple
    ? 'bg-purple-950/80 text-purple-300 border-purple-500/30'
    : 'bg-pink-950/80 text-pink-300 border-pink-500/30';
  const iconColor = isCyan ? 'text-cyan-400' : isPurple ? 'text-purple-400' : 'text-pink-400';
  const linkClass = isCyan 
    ? 'text-cyan-400 hover:text-cyan-300' 
    : isPurple
    ? 'text-purple-400 hover:text-purple-300'
    : 'text-pink-400 hover:text-pink-300';
  const noticeBox = isCyan 
    ? 'bg-cyan-950/40 border-cyan-500/20 text-cyan-200' 
    : isPurple
    ? 'bg-purple-950/40 border-purple-500/20 text-purple-200'
    : 'bg-pink-950/40 border-pink-500/20 text-pink-200';
  const unmuteBtn = isCyan 
    ? 'text-cyan-300 hover:text-white' 
    : isPurple
    ? 'text-purple-300 hover:text-white'
    : 'text-pink-300 hover:text-white';

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* CARD VÍDEO 1 */}
      <div className={`flex flex-col rounded-2xl border ${cardBorder} bg-zinc-900/90 p-4 sm:p-5 shadow-md backdrop-blur-md space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${badgeClass}`}>
            <Play className={`w-3 h-3 ${iconColor}`} />
            {video1.badge}
          </span>
          <a
            href={video1.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[11px] font-medium ${linkClass} hover:underline flex items-center gap-1`}
          >
            YouTube ➔
          </a>
        </div>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-zinc-900 shadow-md">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video1.youtubeId}?autoplay=1&mute=${video1Muted ? 1 : 0}&controls=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3`}
            title={video1.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {video1Muted && (
          <div className={`flex items-center justify-between px-3 py-1.5 rounded-lg border text-[11px] ${noticeBox}`}>
            <span className="flex items-center gap-1.5">
              <span>🔊</span>
              <span>Iniciado no modo mudo.</span>
            </span>
            <button
              type="button"
              onClick={() => setVideo1Muted(false)}
              className={`font-semibold ${unmuteBtn} underline cursor-pointer`}
            >
              Ativar Som
            </button>
          </div>
        )}

        <div className="space-y-1 pt-1">
          <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
            {video1.title}
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            {video1.description}
          </p>
        </div>
      </div>

      {/* CARD VÍDEO 2 */}
      <div className={`flex flex-col rounded-2xl border ${cardBorder} bg-zinc-900/90 p-4 sm:p-5 shadow-md backdrop-blur-md space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${badgeClass}`}>
            <Play className={`w-3 h-3 ${iconColor}`} />
            {video2.badge}
          </span>
          <a
            href={video2.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[11px] font-medium ${linkClass} hover:underline flex items-center gap-1`}
          >
            YouTube ➔
          </a>
        </div>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-zinc-900 shadow-md">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video2.youtubeId}?autoplay=0&mute=${video2Muted ? 1 : 0}&controls=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3`}
            title={video2.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {video2Muted && (
          <div className={`flex items-center justify-between px-3 py-1.5 rounded-lg border text-[11px] ${noticeBox}`}>
            <span className="flex items-center gap-1.5">
              <span>🔊</span>
              <span>Iniciado no modo mudo.</span>
            </span>
            <button
              type="button"
              onClick={() => setVideo2Muted(false)}
              className={`font-semibold ${unmuteBtn} underline cursor-pointer`}
            >
              Ativar Som
            </button>
          </div>
        )}

        <div className="space-y-1 pt-1">
          <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
            {video2.title}
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            {video2.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function MinimalistVideoPlayer({ 
  youtubeId, 
  title, 
  isOrcamento,
  isExcel,
  isInformatica,
  isComunicacao,
  isEquilibrio,
  isGestaoTempo,
  isRotinas,
  isSoftSkills,
  isIaProdutividade,
  isExcelAvancado,
  isNotebookLM,
  isEtica,
  isConciliacaoEscola,
  isAtendimento,
  isPowerBi,
  isGestaoProjetos,
  isInteligenciaNegocios,
  isTransformacaoDigital,
  isResolucaoCriativa,
  isHardSkills,
  autoStartMuted = false
}: { 
  youtubeId: string; 
  title: string; 
  isOrcamento?: boolean; 
  isExcel?: boolean;
  isInformatica?: boolean;
  isComunicacao?: boolean;
  isEquilibrio?: boolean;
  isGestaoTempo?: boolean;
  isRotinas?: boolean;
  isSoftSkills?: boolean;
  isIaProdutividade?: boolean;
  isExcelAvancado?: boolean;
  isNotebookLM?: boolean;
  isEtica?: boolean;
  isConciliacaoEscola?: boolean;
  isAtendimento?: boolean;
  isPowerBi?: boolean;
  isGestaoProjetos?: boolean;
  isInteligenciaNegocios?: boolean;
  isTransformacaoDigital?: boolean;
  isResolucaoCriativa?: boolean;
  isHardSkills?: boolean;
  autoStartMuted?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState<boolean>(autoStartMuted || false);
  const [isMuted, setIsMuted] = useState<boolean>(autoStartMuted || false);

  useEffect(() => {
    setIsPlaying(autoStartMuted || false);
    setIsMuted(autoStartMuted || false);
  }, [youtubeId, autoStartMuted]);

  if (isPlaying) {
    return (
      <div className="w-full flex flex-col gap-2">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-purple-500/20 bg-slate-950 shadow-2xl group">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Indicador de Som e Controles */}
        {isMuted && (
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-200">
            <span className="flex items-center gap-2">
              <span className="text-sm">🔊</span>
              <span>Vídeo iniciado em modo silencioso para ocultar capa estática.</span>
            </span>
            <button
              type="button"
              onClick={() => setIsMuted(false)}
              className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer"
            >
              Ativar Som do Vídeo
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsPlaying(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsPlaying(true);
        }
      }}
      className={`relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-2xl flex flex-col items-center justify-center p-6 text-center cursor-pointer group transition-all duration-300 ${
        isOrcamento ? 'hover:border-emerald-500/50' : 'hover:border-purple-500/50'
      }`}
      title="Clique para assistir ao vídeo"
    >
      {/* Glow de Fundo */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100 ${
          isOrcamento 
            ? 'bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15)_0%,transparent_70%)]' 
            : 'bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15)_0%,transparent_70%)]'
        }`} 
      />

      {/* Botão Play Central Customizado com Efeito Pulsante */}
      <div 
        className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform group-hover:scale-110 mb-4 cursor-pointer ${
          isOrcamento
            ? 'bg-emerald-500 group-hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30 group-hover:shadow-emerald-500/50'
            : 'bg-purple-600 group-hover:bg-purple-500 text-white shadow-purple-600/30 group-hover:shadow-purple-600/50'
        }`}
      >
        <Play className={`w-7 h-7 sm:w-8 sm:h-8 translate-x-0.5 ${isOrcamento ? 'fill-slate-950' : 'fill-white'}`} />
      </div>

      {/* Título e Badges Informativas (Substituindo a Capa Padrão do YouTube) */}
      <div className="relative z-10 space-y-2 max-w-lg">
        <span 
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
            isOrcamento
              ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30'
              : 'bg-purple-950/70 text-purple-300 border-purple-500/30'
          }`}
        >
          <Play className="w-3 h-3" />
          Vídeo Oficial de Conclusão
        </span>
        <h4 className="text-base sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
          {title}
        </h4>
        <p className="text-xs text-slate-400">
          Clique para iniciar a reprodução em alta definição sem anúncios externos e liberar as etapas de conclusão.
        </p>
      </div>

      {/* Duração Estimada */}
      <div className="relative z-10 mt-4 flex items-center gap-2 text-[11px] text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
        <Clock className={`w-3 h-3 ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'}`} />
        <span>Duração estimada: 5 min</span>
        <span>•</span>
        <span>Player Minimalista SkillHub</span>
      </div>
    </div>
  );
}


export default function CourseViewer({ courseId }: { courseId?: string } = {}) {
  const { 
    selectedCourseId, 
    setSelectedCourseId,
    setCurrentView,
    showToast,
    completedModules,
    quizResults,
    markModuleComplete,
    submitCourseQuiz,
    completeCourseAndClaimBadge,
    currentUser,
    student
  } = useApp();

  const activeCourseId = courseId || selectedCourseId;

  const isHardSkillsId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-hard-skills-excel-ferramentas-digitais' ||
        id === 'hard-skills-excel-ferramentas-digitais' ||
        id === 'curso-hard-skills' ||
        id === 'hard-skills' ||
        id.includes('hard-skills')
      )
    );

  const isResolucaoCriativaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-resolucao-criativa-problemas-adaptacao' ||
        id === 'resolucao-criativa-problemas-adaptacao' ||
        id === 'curso-resolucao-criativa' ||
        id === 'resolucao-criativa' ||
        id.includes('resolucao-criativa')
      )
    );

  const isTransformacaoDigitalId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-transformacao-digital-inovacao' ||
        id === 'transformacao-digital-inovacao' ||
        id === 'curso-transformacao-digital' ||
        id === 'transformacao-digital' ||
        id.includes('transformacao-digital')
      )
    );

  const isInteligenciaNegociosId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-inteligencia-negocios-indicadores' ||
        id === 'inteligencia-negocios-indicadores' ||
        id === 'curso-inteligencia-negocios' ||
        id === 'inteligencia-negocios' ||
        id.includes('inteligencia-negocios')
      )
    );

  const isGestaoProjetosId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-gestao-estrategica-projetos' ||
        id === 'gestao-estrategica-projetos' ||
        id === 'curso-gestao-projetos' ||
        id === 'gestao-projetos' ||
        id.includes('gestao-estrategica-projetos') ||
        id.includes('gestao-projetos')
      )
    );

  const isPowerBiId = (id?: string | null) =>
    Boolean(
      id &&
      !id.includes('excel') && (
        id === 'curso-analise-dados-power-bi' ||
        id === 'analise-dados-power-bi' ||
        id === 'curso-power-bi' ||
        id === 'power-bi' ||
        id.includes('power-bi') ||
        id.includes('powerbi')
      )
    );

  const isAtendimentoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-atendimento-relacionamento-cliente' ||
        id === 'atendimento-relacionamento-cliente' ||
        id === 'curso-atendimento-cliente' ||
        id === 'atendimento-cliente' ||
        id === 'curso-atendimento-publico' ||
        id.includes('atendimento-relacionamento') ||
        id.includes('atendimento-cliente')
      )
    );

  const isConciliacaoEscolaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-financas-pessoais' ||
        id === 'curso-gestao-tempo-foco-conciliacao' ||
        id === 'gestao-tempo-foco-conciliacao' ||
        id === 'conciliacao-escola-trabalho' ||
        id.includes('conciliacao')
      )
    );

  const isEticaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-etica-etiqueta-corporativa' ||
        id === 'etica-etiqueta-corporativa' ||
        id === 'curso-etica-etiqueta' ||
        id === 'etica-etiqueta' ||
        id.includes('etica-etiqueta') ||
        id.includes('etica')
      )
    );

  const isNotebookLMId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-produtividade-notebooklm' ||
        id === 'produtividade-notebooklm' ||
        id === 'notebooklm' ||
        id.includes('notebooklm')
      )
    );

  const isExcelAvancadoId = (id?: string | null) =>
    Boolean(
      id &&
      !id.includes('power-bi') &&
      !id.includes('powerbi') && (
        id === 'curso-excel-avancado-analise-dados' ||
        id === 'excel-avancado-analise-dados' ||
        id === 'curso-excel-avancado' ||
        id === 'excel-avancado' ||
        id.includes('excel-avancado') ||
        (id.includes('excel') && id.includes('analise-dados')) ||
        (id.includes('excel') && id.includes('avancado'))
      )
    );

  const isIaProdutividadeId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-ia-produtividade' ||
        id === 'ia-produtividade' ||
        id === 'curso-inteligencia-artificial-automacao' ||
        id === 'inteligencia-artificial-automacao' ||
        id === 'c13' ||
        id.includes('ia-produtividade') ||
        id.includes('ia-automacao')
      )
    );

  const isSoftSkillsId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-soft-skills-comunicacao-interpessoal' ||
        id === 'soft-skills-comunicacao-interpessoal' ||
        id === 'curso-soft-skills' ||
        id === 'soft-skills' ||
        id.includes('soft-skills')
      )
    );

  const isRotinasId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-rotinas-administrativas' ||
        id === 'rotinas-administrativas' ||
        id === 'curso-rotinas-processos' ||
        id === 'rotinas-processos-escritorio' ||
        id === 'curso-rotinas-administrativas-escritorio' ||
        id.includes('rotinas-administrativas') ||
        id.includes('rotinas-processos')
      )
    );

  const isGestaoTempoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-gestao-tempo-produtividade-iniciante' ||
        id === 'gestao-tempo-produtividade' ||
        id === 'curso-gestao-tempo-produtividade' ||
        id === 'curso-gestao-tempo' ||
        id === 'gestao-tempo' ||
        id === 'c4' ||
        id.includes('gestao-tempo')
      )
    );

  const isEquilibrioId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'equilibrio-emocional' ||
        id === 'curso-equilibrio-emocional' ||
        id === 'curso-saude-mental-trabalho' ||
        id === 'inteligencia-emocional' ||
        id === 'curso-inteligencia-emocional' ||
        id === 'c16' ||
        id.includes('equilibrio') ||
        id.includes('inteligencia-emocional') ||
        id.includes('saude-mental')
      )
    );

  const isOrcamentoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'orcamento-primeiro-salario' ||
        id === 'orcamento-primeiro-salarial' ||
        id === 'curso-orcamento-primeiro-salario' ||
        id.includes('orcamento')
      )
    );

  const isExcelId = (id?: string | null) =>
    Boolean(
      id &&
      !id.includes('avancado') &&
      !id.includes('power-bi') &&
      !id.includes('powerbi') && (
        id === 'curso-excel-iniciante' ||
        id === 'c11' ||
        id === 'excel-do-zero' ||
        id === 'curso-excel-do-zero' ||
        id.includes('excel-iniciante') ||
        id.includes('excel-do-zero')
      )
    );

  const isComunicacaoId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-comunicacao-escrita-corporativa' ||
        id === 'curso-comunicacao-corporativa' ||
        id === 'comunicacao-escrita' ||
        id === 'curso-comunicacao-escrita' ||
        id === 'comunicacao-corporativa' ||
        id.includes('comunicacao-escrita') ||
        id.includes('comunicacao-corporativa')
      )
    );

  const isInformaticaId = (id?: string | null) =>
    Boolean(
      id && (
        id === 'curso-informatica-seguranca' ||
        id === 'informatica-basica-nuvem-seguranca' ||
        id === 'informatica-basica' ||
        id.includes('informatica')
      )
    );

  // 1. Prioridade absoluta: correspondência direta de ID único no catálogo
  const exactCourse = COURSES.find((c) => c.id === activeCourseId);

  // 2. Resolução especializada caso activeCourseId seja um alias ou slug alternativo
  const course = 
    exactCourse ||
    (isExcelAvancadoId(activeCourseId)
      ? (COURSES.find((c) => isExcelAvancadoId(c.id)) || CURSO_EXCEL_AVANCADO_ANALISE_DADOS)
      : null) ||
    (isPowerBiId(activeCourseId)
      ? (COURSES.find((c) => isPowerBiId(c.id)) || CURSO_ANALISE_DADOS_POWER_BI)
      : null) ||
    (isHardSkillsId(activeCourseId)
      ? COURSES.find((c) => isHardSkillsId(c.id))
      : null) ||
    (isResolucaoCriativaId(activeCourseId)
      ? COURSES.find((c) => isResolucaoCriativaId(c.id))
      : null) ||
    (isTransformacaoDigitalId(activeCourseId)
      ? COURSES.find((c) => isTransformacaoDigitalId(c.id))
      : null) ||
    (isInteligenciaNegociosId(activeCourseId)
      ? COURSES.find((c) => isInteligenciaNegociosId(c.id))
      : null) ||
    (isGestaoProjetosId(activeCourseId)
      ? COURSES.find((c) => isGestaoProjetosId(c.id))
      : null) ||
    (isAtendimentoId(activeCourseId)
      ? COURSES.find((c) => isAtendimentoId(c.id))
      : null) ||
    (isConciliacaoEscolaId(activeCourseId)
      ? COURSES.find((c) => isConciliacaoEscolaId(c.id))
      : null) ||
    (isEticaId(activeCourseId)
      ? COURSES.find((c) => isEticaId(c.id))
      : null) ||
    (isNotebookLMId(activeCourseId)
      ? COURSES.find((c) => isNotebookLMId(c.id))
      : null) ||
    (isIaProdutividadeId(activeCourseId)
      ? COURSES.find((c) => isIaProdutividadeId(c.id))
      : null) ||
    (isSoftSkillsId(activeCourseId)
      ? COURSES.find((c) => isSoftSkillsId(c.id))
      : null) ||
    (isRotinasId(activeCourseId)
      ? COURSES.find((c) => isRotinasId(c.id))
      : null) ||
    (isGestaoTempoId(activeCourseId)
      ? COURSES.find((c) => isGestaoTempoId(c.id))
      : null) ||
    (isComunicacaoId(activeCourseId)
      ? COURSES.find((c) => isComunicacaoId(c.id))
      : null) ||
    (isInformaticaId(activeCourseId)
      ? COURSES.find((c) => isInformaticaId(c.id))
      : null) ||
    (isEquilibrioId(activeCourseId) 
      ? (COURSES.find((c) => isEquilibrioId(c.id)) || CURSO_EQUILIBRIO_EMOCIONAL)
      : null) ||
    (isOrcamentoId(activeCourseId) 
      ? COURSES.find((c) => isOrcamentoId(c.id)) 
      : null) ||
    (isExcelId(activeCourseId)
      ? COURSES.find((c) => isExcelId(c.id))
      : null) ||
    COURSES.find((c) => isInformaticaId(c.id)) ||
    COURSES.find((c) => isEquilibrioId(c.id)) ||
    CURSO_EQUILIBRIO_EMOCIONAL ||
    COURSES[0];

  const isHardSkills = isHardSkillsId(course?.id) || isHardSkillsId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('hard skills') || course.title.toLowerCase().includes('ferramentas digitais')));
  const isResolucaoCriativa = isResolucaoCriativaId(course?.id) || isResolucaoCriativaId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('resolução criativa') || course.title.toLowerCase().includes('resolucao criativa')));
  const isTransformacaoDigital = isTransformacaoDigitalId(course?.id) || isTransformacaoDigitalId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('transformação digital') || course.title.toLowerCase().includes('transformacao digital')));
  const isInteligenciaNegocios = isInteligenciaNegociosId(course?.id) || isInteligenciaNegociosId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('inteligência de negócios') || course.title.toLowerCase().includes('inteligencia de negocios') || course.title.toLowerCase().includes('baseada em indicadores')));
  const isGestaoProjetos = isGestaoProjetosId(course?.id) || isGestaoProjetosId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('gestão estratégica de projetos') || course.title.toLowerCase().includes('gestao estrategica de projetos') || course.title.toLowerCase().includes('metodologias de gerenciamento')));
  const isExcelAvancado = isExcelAvancadoId(course?.id) || isExcelAvancadoId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('excel avançado') || course.title.toLowerCase().includes('excel avancado')));
  const isPowerBi = !isExcelAvancado && (isPowerBiId(course?.id) || isPowerBiId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('power bi') || course.title.toLowerCase().includes('business intelligence'))));
  const isAtendimento = isAtendimentoId(course?.id) || isAtendimentoId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('atendimento ao cliente') || course.title.toLowerCase().includes('experiência e relacionamento') || course.title.toLowerCase().includes('experiencia e relacionamento')));
  const isConciliacaoEscola = isConciliacaoEscolaId(course?.id) || isConciliacaoEscolaId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('conciliação') || course.title.toLowerCase().includes('conciliacao')));
  const isEtica = isEticaId(course?.id) || isEticaId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('ética') || course.title.toLowerCase().includes('etica')));
  const isNotebookLM = isNotebookLMId(course?.id) || isNotebookLMId(activeCourseId) || Boolean(course?.title && course.title.toLowerCase().includes('notebooklm'));
  const isIaProdutividade = isIaProdutividadeId(course?.id) || isIaProdutividadeId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('inteligência artificial e automação') || course.title.toLowerCase().includes('automacao no dia a dia') || course.title.toLowerCase().includes('automação no dia a dia')));
  const isSoftSkills = isSoftSkillsId(course?.id) || isSoftSkillsId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('soft skills') || course.title.toLowerCase().includes('comunicação interpessoal')));
  const isRotinas = isRotinasId(course?.id) || isRotinasId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('rotinas administrativas') || course.title.toLowerCase().includes('processos de escritório')));
  const isGestaoTempo = isGestaoTempoId(course?.id) || isGestaoTempoId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('gestão do tempo') || course.title.toLowerCase().includes('gestao do tempo')));
  const isOrcamento = isOrcamentoId(course?.id);
  const isEquilibrio = isEquilibrioId(course?.id) || isEquilibrioId(activeCourseId) || Boolean(course?.title && (course.title.toLowerCase().includes('equilíbrio') || course.title.toLowerCase().includes('inteligência emocional') || course.title.toLowerCase().includes('saúde mental')));
  const isExcel = !isExcelAvancado && (isExcelId(course?.id) || Boolean(course?.title && course.title.toLowerCase().includes('excel do zero')));
  const isInformatica = isInformaticaId(course?.id) || Boolean(course?.title && course.title.toLowerCase().includes('informática básica'));
  const isComunicacao = isComunicacaoId(course?.id) || Boolean(course?.title && course.title.toLowerCase().includes('comunicação escrita'));
  const hasReadingTimer = isHardSkills || isResolucaoCriativa || isOrcamento || isEquilibrio || isExcel || isInformatica || isComunicacao || isGestaoTempo || isRotinas || isSoftSkills || isIaProdutividade || isExcelAvancado || isNotebookLM || isEtica || isConciliacaoEscola || isAtendimento || isPowerBi || isGestaoProjetos || isInteligenciaNegocios || isTransformacaoDigital;

  const currentYoutubeId = isHardSkills
    ? (course?.youtubeId || 'HmLzrPf4x0I')
    : isResolucaoCriativa
    ? (course?.youtubeId || 'kKo9a3ZlqHo')
    : isTransformacaoDigital
    ? (course?.youtubeId || 'ip1XaFJi4g0')
    : isInteligenciaNegocios
    ? (course?.youtubeId || 'NtMwZXOXtKo')
    : isGestaoProjetos
    ? (course?.youtubeId || 'qO0GZGy76gc')
    : isPowerBi
    ? (course?.youtubeId || 'QnCSgEsIHMA')
    : isAtendimento
    ? (course?.youtubeId || '8rjey8HmRxM')
    : isConciliacaoEscola
    ? (course?.youtubeId || 'VcFK4u1IOZQ')
    : isEtica
    ? (course?.youtubeId || 'ps8k_bKoXoU')
    : isNotebookLM
    ? (course?.youtubeId || '1uIR8erwQmI')
    : isExcelAvancado
    ? (course?.youtubeId || 'wdzffBz9XtA')
    : isIaProdutividade
    ? '1uIR8erwQmI'
    : isSoftSkills
    ? 'SFC9uLZSevs'
    : isRotinas
    ? 'HRqLQmuW_kc'
    : isGestaoTempo
    ? (course?.youtubeId || 'Ipjxv5uU1R8')
    : isComunicacao
    ? 'Lt4zabLCJ9I'
    : isInformatica
    ? 'X2wgk02Bqt0'
    : isExcel 
    ? '9QbIuIZMVUw' 
    : isOrcamento 
    ? 'CIdkEei-BdU' 
    : isEquilibrio 
    ? 'PAVaaGa_gug' 
    : (course?.youtubeId || 'X2wgk02Bqt0');

  const currentVideoUrl = isHardSkills
    ? (course?.videoUrl || 'https://youtu.be/HmLzrPf4x0I?si=rNz7acTPrkmAcs84')
    : isResolucaoCriativa
    ? (course?.videoUrl || 'https://youtu.be/kKo9a3ZlqHo?si=yPsxbpTQaoZtGlQ')
    : isTransformacaoDigital
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=ip1XaFJi4g0')
    : isInteligenciaNegocios
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=NtMwZXOXtKo')
    : isGestaoProjetos
    ? (course?.videoUrl || 'https://youtu.be/qO0GZGy76gc')
    : isPowerBi
    ? (course?.videoUrl || 'https://youtu.be/QnCSgEsIHMA')
    : isAtendimento
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=8rjey8HmRxM')
    : isConciliacaoEscola
    ? (course?.videoUrl || 'https://youtu.be/VcFK4u1IOZQ?si=Tu1cU82TTmsVr1Gv')
    : isEtica
    ? (course?.videoUrl || 'https://youtu.be/ps8k_bKoXoU?si=zF7CUiC-AUmgArQB')
    : isNotebookLM
    ? (course?.videoUrl || 'https://youtu.be/LVYRzFxBZLE?si=hjVmprUh1FY5ifFd')
    : isExcelAvancado
    ? (course?.videoUrl || 'https://www.youtube.com/watch?v=wdzffBz9XtA')
    : isIaProdutividade
    ? 'https://youtu.be/1uIR8erwQmI?si=_Q067y0xVY9R8iWQ'
    : isSoftSkills
    ? 'https://youtu.be/SFC9uLZSevs?si=8uoTJHebCyg4PF9z'
    : isRotinas
    ? 'https://youtu.be/HRqLQmuW_kc?si=QN6bzX4Wc1Z-yZ6U'
    : isGestaoTempo
    ? (course?.videoUrl || 'https://youtu.be/Ipjxv5uU1R8?si=bS-CURqa2Exmfp7C')
    : isComunicacao
    ? 'https://youtu.be/Lt4zabLCJ9I?si=NpcDLAKgOkQYGDF9'
    : isInformatica
    ? 'https://youtu.be/X2wgk02Bqt0?si=vwlWKuVB6909U_dG'
    : isExcel
    ? 'https://youtu.be/9QbIuIZMVUw?si=WLZ2FTGusBMd0mU2'
    : isOrcamento
    ? 'https://youtu.be/CIdkEei-BdU?si=V5_UIYlhtdcZjtEZ'
    : isEquilibrio
    ? 'https://youtu.be/PAVaaGa_gug?si=JYdOWSYOz0oJj5TH'
    : (course?.videoUrl || 'https://youtu.be/X2wgk02Bqt0');

  const currentVideoTitle = isHardSkills
    ? 'Hard Skills (Excel e Ferramentas Digitais)'
    : isResolucaoCriativa
    ? 'Resolução Criativa de Problemas e Adaptação'
    : isTransformacaoDigital
    ? 'Transformação Digital, Inovação e Estratégias Empresariais (Aulas 01 e 02)'
    : isInteligenciaNegocios
    ? 'Inteligência de Negócios e Tomada de Decisão Baseada em Indicadores (Aulas 01 e 02)'
    : isGestaoProjetos
    ? 'Gestão Estratégica de Projetos e Metodologias de Gerenciamento'
    : isPowerBi
    ? 'Análise de Dados e Business Intelligence com Power BI'
    : isAtendimento
    ? 'Atendimento ao Cliente, Experiência e Relacionamento Profissional (Aulas 01 e 02)'
    : isConciliacaoEscola
    ? 'Gestão do Tempo, Foco e Conciliação Escola x Trabalho'
    : isEtica
    ? 'Ética e Etiqueta Corporativa (Presencial e Digital)'
    : isNotebookLM
    ? 'Produtividade com NotebookLM'
    : isExcelAvancado
    ? 'Excel Avançado e Análise de Dados'
    : isIaProdutividade
    ? 'Inteligência Artificial e Automação no Dia a Dia de Trabalho'
    : isSoftSkills
    ? 'Soft Skills e Comunicação Interpessoal'
    : isRotinas
    ? 'Rotinas Administrativas e Organização de Processos de Escritório'
    : isGestaoTempo
    ? 'Gestão do Tempo e Produtividade'
    : isComunicacao
    ? 'Comunicação Escrita, E-mails e Redação Corporativa'
    : isInformatica
    ? 'Informática Básica, Nuvem e Segurança da Informação'
    : isExcel
    ? 'Excel do Zero: Primeiras Planilhas, Fórmulas Básicas e Gráficos'
    : isOrcamento
    ? 'Orçamento do Primeiro Salário: Vídeo de Conclusão'
    : isEquilibrio
    ? 'Inteligência Emocional no Trabalho: Equilíbrio Emocional, Ansiedade e Foco'
    : (course?.title || 'Informática Básica, Nuvem e Segurança da Informação');

  useEffect(() => {
    if (courseId && setSelectedCourseId && selectedCourseId !== courseId) {
      setSelectedCourseId(courseId);
    }
  }, [courseId, selectedCourseId, setSelectedCourseId]);

  const [activeTab, setActiveTab] = useState<'AULA' | 'QUIZ'>('AULA');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState<boolean>(false);
  const [downloadingPdf, setDownloadingPdf] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);

  // Quiz State
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizPassedState, setQuizPassedState] = useState<boolean>(false);

  const completedInCourse = course?.id
    ? getCourseCompletedModuleIds(course.id, completedModules)
    : [];
  const isQuizPassedInContext = course?.id
    ? checkCourseCompleted(course.id, quizResults, completedModules)
    : false;
  const isCourseCompleted = isQuizPassedInContext || quizPassedState;
  const courseProgress = course?.id
    ? calculateCourseProgress(course.id, completedModules, quizResults)
    : { completedCount: 0, totalModules: 1, percentage: 0, isCompleted: false };
  const progressPercent = isCourseCompleted ? 100 : courseProgress.percentage;

  // Rastreamento granular de seções lidas/concluídas por módulo
  const [completedSections, setCompletedSections] = useState<CompletedSectionsMap>({});

  useEffect(() => {
    if (!course?.id) return;
    setCompletedSections(getCourseSections(course.id));
  }, [course?.id]);

  const updateCompletedSections = (newMap: CompletedSectionsMap) => {
    setCompletedSections(newMap);
    if (course?.id) {
      saveCourseSections(course.id, newMap);
    }
  };

  const toggleSectionComplete = (moduleId: string, sectionIdx: number, numSections: number) => {
    const key = `${course.id}_${moduleId}`;
    const current = completedSections[key] || [];
    const updated = current.includes(sectionIdx)
      ? current.filter((idx) => idx !== sectionIdx)
      : [...current, sectionIdx];
    const newMap = { ...completedSections, [key]: updated };
    updateCompletedSections(newMap);

    if (updated.length >= numSections) {
      markModuleComplete(course.id, moduleId);
    }
  };

  // Cronômetro de leitura / vídeo com persistência de estado
  const INITIAL_TIMER_SECONDS = (isHardSkills || isResolucaoCriativa || isOrcamento || isExcel || isInformatica || isComunicacao || isEquilibrio || isGestaoTempo || isRotinas || isSoftSkills || isIaProdutividade || isExcelAvancado || isNotebookLM || isEtica || isConciliacaoEscola || isAtendimento || isPowerBi || isGestaoProjetos || isInteligenciaNegocios || isTransformacaoDigital) ? 300 : 180;
  const [timeLeft, setTimeLeft] = useState<number>(INITIAL_TIMER_SECONDS);
  const isTimerFinished = timeLeft === 0;

  useEffect(() => {
    if (!hasReadingTimer) return;
    if (isQuizPassedInContext) {
      setTimeLeft(0);
      return;
    }

    const savedTimer = getCourseTimer(course.id);
    if (savedTimer !== null) {
      setTimeLeft(savedTimer);
      return;
    }

    setTimeLeft((isHardSkills || isResolucaoCriativa || isOrcamento || isExcel || isInformatica || isComunicacao || isEquilibrio || isGestaoTempo || isRotinas || isSoftSkills || isIaProdutividade || isExcelAvancado || isNotebookLM || isEtica || isConciliacaoEscola || isAtendimento || isPowerBi || isGestaoProjetos || isInteligenciaNegocios || isTransformacaoDigital) ? 300 : 180);
  }, [course.id, hasReadingTimer, isQuizPassedInContext, isOrcamento, isExcel, isInformatica, isComunicacao]);

  useEffect(() => {
    if (!hasReadingTimer) return;
    if (isQuizPassedInContext || timeLeft <= 0) {
      saveCourseTimer(course.id, 0);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const nextVal = prev <= 1 ? 0 : prev - 1;
        saveCourseTimer(course.id, nextVal);
        if (nextVal === 0) {
          clearInterval(timer);
        }
        return nextVal;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasReadingTimer, isQuizPassedInContext, timeLeft, course.id]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSkipTimerForTesting = () => {
    setTimeLeft(0);
    saveCourseTimer(course.id, 0);
    showToast('Timer Concluído para Testes', 'O Quiz do curso foi liberado para validação imediata.', 'info');
  };

  const handleDownloadInfografico = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadingPdf(true);
    setTimeout(() => {
      setDownloadingPdf(false);
      showToast(
        'Infográfico em PDF Gerado',
        `O mapa mental de "${course.title}" foi enviado para download no seu dispositivo.`,
        'success'
      );
    }, 800);
  };

  const handleAnswerSelect = (questionId: number, optionIdx: number) => {
    if (quizSubmitted) return;
    setUserQuizAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx
    }));
  };

  const handleSubmitQuiz = () => {
    const questions = course.quiz || [];
    if (questions.length === 0) return;

    const answeredCount = Object.keys(userQuizAnswers).length;
    if (answeredCount < questions.length) {
      showToast('Atenção', `Por favor, responda todas as ${questions.length} questões antes de enviar.`, 'warning');
      return;
    }

    let correct = 0;
    questions.forEach((q) => {
      if (userQuizAnswers[q.id] === q.correct) {
        correct++;
      }
    });

    const scorePct = Math.round((correct / questions.length) * 100);
    const passed = isEquilibrio ? correct >= 2 : scorePct >= 70;

    setQuizScore(scorePct);
    setQuizSubmitted(true);
    setQuizPassedState(passed);

    const answersArray = questions.map((q) => userQuizAnswers[q.id] ?? 0);
    submitCourseQuiz(course.id, scorePct, answersArray);

    if (passed) {
      completeCourseAndClaimBadge(course.id);
      setIsCertificateModalOpen(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 6000);
    }
  };

  const handleRetakeQuiz = () => {
    setUserQuizAnswers({});
    setQuizSubmitted(false);
  };

  const studentName = currentUser?.nome || student?.nome || 'Jovem Aprendiz';

  // Informações do Módulo Ativo
  const currentModuleIndex = selectedModuleId && course?.modules
    ? course.modules.findIndex((m) => m.id === selectedModuleId)
    : -1;
  const currentModule = currentModuleIndex >= 0 && course?.modules ? course.modules[currentModuleIndex] : null;
  const isCurrentModuleDone = currentModule ? completedInCourse.includes(currentModule.id) : false;

  return (
    <div className="max-w-6xl w-full mx-auto px-4 py-6 flex flex-col items-center space-y-6 pb-24 font-sans text-slate-100">
      
      {/* ========================================================================= */}
      {/* 1. NAVEGAÇÃO SUPERIOR                                                     */}
      {/* ========================================================================= */}
      <div className="w-full flex items-center justify-between text-xs pb-1">
        <button
          onClick={() => {
            if (typeof window !== 'undefined' && window.location.pathname.startsWith('/cursos')) {
              window.location.href = '/cursos';
            } else {
              setCurrentView('CURSOS_DISPONIVEIS');
            }
          }}
          className="inline-flex items-center gap-1.5 font-medium text-slate-400 hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-purple-400" />
          <span>Voltar ao Catálogo de Cursos</span>
        </button>

        <button
          onClick={() => {
            if (typeof window !== 'undefined' && window.location.pathname.startsWith('/cursos')) {
              window.location.href = '/';
            } else {
              setCurrentView('DASHBOARD');
            }
          }}
          className="text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          Painel Principal
        </button>
      </div>

      {/* ========================================================================= */}
      {/* 2. CABEÇALHO DO CURSO (DESIGN PADRÃO SKILLHUB COM BACKDROP-BLUR)          */}
      {/* ========================================================================= */}
      <div className="w-full bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-lg space-y-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          <div className="space-y-3 max-w-2xl">
            {/* Badges e Pills: rounded-full text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300">
                {isOrcamento ? 'Finanças Pessoais' : course.category}
              </span>

              <span className="rounded-full text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>{course.hours === 1 ? '1 hora' : (isOrcamento || isEquilibrio) ? '4 Semanas (12 horas estimadas)' : `${course.hours}h`}</span>
              </span>

              {course.level && (
                <span className="rounded-full text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300">
                  Nível: {isEquilibrio ? 'Iniciante a Intermediário / Prático' : course.level}
                </span>
              )}

              <span className="rounded-full text-xs font-medium px-3 py-1 bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                EAD 100% Gratuito
              </span>

              <span className="rounded-full text-xs font-medium px-3 py-1 bg-purple-950/60 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-purple-400" />
                <span>Selo: {course.badgeName}</span>
              </span>
            </div>

            {/* Título Principal com text-2xl md:text-3xl font-bold */}
            <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-tight">
              {course.title}
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              {course.subtitle}
            </p>
          </div>

          {/* Card Lateral de Progresso */}
          <div className="w-full md:w-64 bg-slate-900/60 border border-slate-800/80 rounded-xl p-4 shrink-0 flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-300">Progresso Geral</span>
                <span className={isCourseCompleted ? 'text-emerald-400 font-bold' : 'text-purple-300 font-bold'}>
                  {isCourseCompleted ? '100%' : `${progressPercent}%`}
                </span>
              </div>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    isCourseCompleted ? 'bg-emerald-500' : 'bg-purple-600'
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="text-[11px] text-slate-400">
                {isCourseCompleted 
                  ? 'Certificação homologada com sucesso!' 
                  : `${completedInCourse.length} de ${course.modules.length} módulos concluídos`}
              </p>
            </div>

            {isCourseCompleted ? (
              <button
                onClick={() => setIsCertificateModalOpen(true)}
                className="w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Ver Certificado</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  if (!hasReadingTimer || isTimerFinished) {
                    setActiveTab('QUIZ');
                  }
                }}
                disabled={hasReadingTimer && !isTimerFinished}
                className={`w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  hasReadingTimer && !isTimerFinished
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    : (isOrcamento ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shadow-md' : 'bg-purple-600 hover:bg-purple-500 text-white cursor-pointer shadow-md shadow-purple-600/20')
                }`}
              >
                {hasReadingTimer && !isTimerFinished ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-slate-500" />
                    <span>🔒 Prova Bloqueada ({formatTime(timeLeft)})</span>
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{isOrcamento ? 'Fazer Prova de Fixação' : 'Fazer Quiz Oficial'}</span>
                  </>
                )}
              </button>
            )}
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. CONTEÚDO PRINCIPAL: MODULAR (GRID DE CARDS) OU LEITURA FOCADA           */}
      {/* ========================================================================= */}
      {activeTab === 'AULA' && (
        <div className="w-full space-y-8">
          
          {/* --------------------------------------------------------------------- */}
          {/* CASO A: VISÃO GERAL EM GRID DE CARDS MODULARES (NENHUM MÓDULO ABERTO) */}
          {/* --------------------------------------------------------------------- */}
          {!selectedModuleId ? (
            <div className="w-full space-y-6 animate-fadeIn">
              
              {/* Barra de Título do Conteúdo */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Módulos do Curso
                  </h2>
                  <span className="rounded-full text-xs font-semibold px-2.5 py-0.5 bg-slate-800 text-slate-300">
                    {course?.modules?.length || 4} {(course?.modules?.length || 4) === 1 ? 'módulo' : 'módulos'}
                  </span>
                </div>

                <span className="text-xs text-slate-400 font-medium">
                  {completedInCourse.length} de {course?.modules?.length || 4} concluídos
                </span>
              </div>

              {/* GRID DE CARDS MODULARES LADO A LADO (2 ou 3 colunas) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {course.modules.map((module, mIdx) => {
                  const isModuleDone = completedInCourse.includes(module.id);
                  const {
                    doneSectionsCount,
                    totalSections,
                    percentage: modulePercent,
                  } = calculateModuleSectionProgress(
                    course.id,
                    module.id,
                    module.content?.sections?.length || 1,
                    isModuleDone,
                    completedSections
                  );

                  return (
                    <div 
                      key={module.id || mIdx}
                      className={`bg-slate-900/40 border rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between transition-all duration-300 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-950/20 group relative overflow-hidden ${
                        isModuleDone 
                          ? 'border-emerald-500/30 shadow-emerald-950/10' 
                          : 'border-slate-800/80'
                      }`}
                    >
                      {/* Topo do Card: Badge sutil + Título limpo */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full text-xs font-semibold px-3 py-1 bg-slate-800 text-slate-300 group-hover:bg-purple-950/60 group-hover:text-purple-300 transition-colors">
                            Módulo {mIdx + 1}
                          </span>

                          {isModuleDone ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-500/20">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Concluído
                            </span>
                          ) : doneSectionsCount > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-300 bg-purple-950/40 px-2 py-0.5 rounded-md border border-purple-500/20">
                              <Clock className="w-3 h-3 text-purple-400" />
                              {modulePercent}% lido
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                              <Clock className="w-3 h-3 text-slate-500" />
                              {module.estimatedMinutes || 15} min
                            </span>
                          )}
                        </div>

                        <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-purple-300 transition-colors line-clamp-2">
                          {module.title}
                        </h3>

                        {/* Meio do Card: Resumo/Descrição dos tópicos */}
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 font-normal">
                          {module.summary || 'Estudo detalhado dos conceitos essenciais, técnicas práticas e exemplos de aplicação corporativa.'}
                        </p>
                      </div>

                      {/* Rodapé do Card: Duração, barra e botão de acesso */}
                      <div className="pt-5 mt-4 border-t border-slate-800/80 space-y-3">
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span>
                            {isModuleDone 
                              ? 'Conteúdo validado' 
                              : doneSectionsCount > 0 
                              ? `Em leitura (${modulePercent}%)` 
                              : 'Pendente de leitura'}
                          </span>
                          <span className={`${isModuleDone ? 'text-emerald-400' : doneSectionsCount > 0 ? 'text-purple-300' : 'text-slate-400'} font-medium`}>
                            {doneSectionsCount} de {totalSections} seções concluídas
                          </span>
                        </div>

                        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isModuleDone 
                                ? 'bg-emerald-500' 
                                : doneSectionsCount > 0 
                                ? 'bg-purple-500' 
                                : 'bg-transparent'
                            }`}
                            style={{ width: `${modulePercent}%` }}
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedModuleId(module.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                            isModuleDone
                              ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                              : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/20'
                          }`}
                        >
                          <span>{isModuleDone ? 'Rever Módulo' : doneSectionsCount > 0 ? 'Continuar Módulo' : 'Estudar Módulo'}</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* SEÇÃO DE VÍDEO DE CONCLUSÃO (PLAYER MINIMALISTA 16:9 SKILLHUB) */}
              <div className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-md flex flex-col items-center gap-5 shadow-xl">
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                  <div className="space-y-1">
                    <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'}`}>
                      <Play className="w-3.5 h-3.5" />
                      <span>{hasReadingTimer ? 'Vídeo Oficial de Conclusão' : 'Material Audiovisual Complementar'}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {currentVideoTitle}
                    </h3>
                    <p className="text-xs text-slate-300 font-normal">
                      {isAtendimento
                        ? 'Assista às duas videoaulas completas de Atendimento ao Cliente e Experiência (CX) e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isTransformacaoDigital
                        ? 'Assista às duas videoaulas completas de Transformação Digital, Inovação e Estratégia Empresarial (Aulas 01 e 02) e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isInteligenciaNegocios
                        ? 'Assista às duas videoaulas completas de Inteligência de Negócios (BI) e Tomada de Decisão Baseada em Indicadores (Aulas 01 e 02) e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isHardSkills
                        ? 'Assista à videoaula completa de Hard Skills (Excel e Ferramentas Digitais) e acompanhe o temporizador para liberar o acesso à Prova de Fixação.'
                        : isResolucaoCriativa
                        ? 'Assista à videoaula completa de Resolução Criativa de Problemas e Adaptação e acompanhe o temporizador para liberar o acesso à Prova de Fixação.'
                        : isConciliacaoEscola
                        ? 'Assista à videoaula completa de Gestão do Tempo, Foco e Conciliação Escola x Trabalho e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isEtica
                        ? 'Assista à videoaula completa de Ética e Etiqueta Corporativa (Presencial e Digital) e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isComunicacao
                        ? 'Assista à aula completa de Comunicação Escrita e Redação Corporativa e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isInformatica
                        ? 'Assista à aula prática de Informática Básica, Nuvem e Segurança e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isExcel
                        ? 'Assista à videoaula prática de Excel e acompanhe o temporizador para liberar o acesso à Prova de Fixação.'
                        : isOrcamento 
                        ? 'Assista ao vídeo de conclusão completo e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isExcelAvancado
                        ? 'Assista à videoaula de Excel Avançado e Análise de Dados e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isIaProdutividade
                        ? 'Assista à videoaula de Inteligência Artificial e Automação e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isSoftSkills
                        ? 'Assista à videoaula de Soft Skills e Comunicação Interpessoal e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isRotinas
                        ? 'Assista à videoaula de Rotinas Administrativas e Organização de Processos e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isGestaoTempo
                        ? 'Assista à videoaula de Gestão do Tempo e Produtividade e aguarde o temporizador para liberar o acesso à Prova de Fixação.'
                        : isEquilibrio
                        ? 'Assista à aula de Inteligência Emocional no Trabalho e aguarde o temporizador para liberar o acesso à Prova de Fixação.' 
                        : 'Aprofunde seus conhecimentos assistindo à videoaula recomendada para fixar o aprendizado.'}
                    </p>
                  </div>

                  <a
                    href={currentVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-medium px-4 py-2 rounded-full transition-all shadow-md flex items-center gap-2 text-xs shrink-0 whitespace-nowrap cursor-pointer hover:scale-[1.02] text-white ${
                      isOrcamento ? 'bg-emerald-600 hover:bg-emerald-500' : isTransformacaoDigital ? 'bg-cyan-600 hover:bg-cyan-500' : 'bg-purple-600 hover:bg-purple-500'
                    }`}
                  >
                    <span>Abrir no YouTube ➔</span>
                  </a>
                </div>

                <div className="w-full max-w-4xl space-y-4">
                  {isAtendimento ? (
                    <DualVideoGridPlayer
                      theme="pink"
                      video1={{
                        title: 'Aula 01 — Fundamentos do Atendimento e Escuta Ativa',
                        badge: 'Aula 01 — Fundamentos do Atendimento',
                        description: 'Fundamentos de atendimento profissional, escuta ativa, postura empática e técnicas de desescalada de conflitos.',
                        youtubeId: '8rjey8HmRxM',
                        url: 'https://www.youtube.com/watch?v=8rjey8HmRxM',
                        autoPlay: true
                      }}
                      video2={{
                        title: 'Aula 02 — Experiência do Cliente, Métricas e Fidelização',
                        badge: 'Aula 02 — Experiência e Fidelização',
                        description: 'Customer Experience (CX), análise de indicadores de satisfação (NPS, CSAT, FCR) e estratégias de fidelização.',
                        youtubeId: 'mu7URey9TsI',
                        url: 'https://www.youtube.com/watch?v=mu7URey9TsI',
                        autoPlay: false
                      }}
                    />
                  ) : isTransformacaoDigital ? (
                    <DualVideoGridPlayer
                      theme="cyan"
                      video1={{
                        title: 'Aula 01 — Transformação Digital nas Empresas e Inovação',
                        badge: 'Aula 01 — Transformação Digital',
                        description: 'Conceitos fundamentais de transformação digital, cultura de inovação, automação de processos e uso estratégico da tecnologia nos negócios.',
                        youtubeId: 'ip1XaFJi4g0',
                        url: 'https://www.youtube.com/watch?v=ip1XaFJi4g0',
                        autoPlay: true
                      }}
                      video2={{
                        title: 'Aula 02 — Estratégia Empresarial e Vantagem Competitiva',
                        badge: 'Aula 02 — Estratégia Empresarial',
                        description: 'Definição de estratégia corporativa, análise de mercado, tomada de decisão e alinhamento entre inovação tecnológica e resultados.',
                        youtubeId: 'a32rtLp1VeU',
                        url: 'https://www.youtube.com/watch?v=a32rtLp1VeU',
                        autoPlay: false
                      }}
                    />
                  ) : isInteligenciaNegocios ? (
                    <DualVideoGridPlayer
                      theme="purple"
                      video1={{
                        title: 'Aula 01 — Fundamentos de Business Intelligence e Análise de Dados',
                        badge: 'Aula 01 — Inteligência de Negócios (BI)',
                        description: 'Introdução à inteligência de negócios, coleta e organização de dados estratégicos para apoiar decisões corporativas.',
                        youtubeId: 'NtMwZXOXtKo',
                        url: 'https://www.youtube.com/watch?v=NtMwZXOXtKo',
                        autoPlay: true
                      }}
                      video2={{
                        title: 'Aula 02 — Tomada de Decisão Baseada em Indicadores (KPIs)',
                        badge: 'Aula 02 — Indicadores e Decisão',
                        description: 'Definição, monitoramento e interpretação de métricas e KPIs essenciais para mensurar resultados e guiar estratégias.',
                        youtubeId: 'zr-3EEhmJCA',
                        url: 'https://www.youtube.com/watch?v=zr-3EEhmJCA',
                        autoPlay: false
                      }}
                    />
                  ) : (
                    <MinimalistVideoPlayer
                      youtubeId={currentYoutubeId}
                      title={currentVideoTitle}
                      isOrcamento={isOrcamento}
                      isExcel={isExcel}
                      isInformatica={isInformatica}
                      isComunicacao={isComunicacao}
                      isEquilibrio={isEquilibrio}
                      isGestaoTempo={isGestaoTempo}
                      isRotinas={isRotinas}
                      isSoftSkills={isSoftSkills}
                      isIaProdutividade={isIaProdutividade}
                      isExcelAvancado={isExcelAvancado}
                      isNotebookLM={isNotebookLM}
                      isEtica={isEtica}
                      isConciliacaoEscola={isConciliacaoEscola}
                      isAtendimento={isAtendimento}
                      isPowerBi={isPowerBi}
                      isGestaoProjetos={isGestaoProjetos}
                      isInteligenciaNegocios={isInteligenciaNegocios}
                      isTransformacaoDigital={isTransformacaoDigital}
                      isResolucaoCriativa={isResolucaoCriativa}
                      isHardSkills={isHardSkills}
                      autoStartMuted={isHardSkills || isResolucaoCriativa || isExcel || isInformatica || isComunicacao || isEquilibrio || isGestaoTempo || isRotinas || isSoftSkills || isIaProdutividade || isExcelAvancado || isNotebookLM || isEtica || isConciliacaoEscola || isAtendimento || isPowerBi || isGestaoProjetos || isInteligenciaNegocios || isTransformacaoDigital}
                    />
                  )}

                  {/* Barra de Progresso do Vídeo Vinculada ao Temporizador */}
                  {hasReadingTimer && (
                    <div className={`w-full bg-slate-900/60 border ${isOrcamento ? 'border-emerald-500/20' : isTransformacaoDigital ? 'border-cyan-500/20' : 'border-purple-500/20'} rounded-2xl p-4 backdrop-blur-md shadow-lg space-y-2.5`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 text-slate-300 font-medium">
                          <Clock className={`w-4 h-4 ${isOrcamento ? 'text-emerald-400' : isTransformacaoDigital ? 'text-cyan-400' : 'text-purple-400'}`} />
                          <span>
                            {isTimerFinished 
                              ? '✅ Tempo mínimo de visualização concluído!' 
                              : `⏱️ Tempo de visualização: ${formatTime(INITIAL_TIMER_SECONDS - timeLeft)} de ${formatTime(INITIAL_TIMER_SECONDS)}`}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-semibold ${isOrcamento ? 'text-emerald-400' : isTransformacaoDigital ? 'text-cyan-400' : 'text-purple-300'}`}>
                            {Math.round(((INITIAL_TIMER_SECONDS - timeLeft) / INITIAL_TIMER_SECONDS) * 100)}% concluído
                          </span>
                          {!isTimerFinished && (
                            <button
                              type="button"
                              onClick={handleSkipTimerForTesting}
                              className={`text-xs ${isOrcamento ? 'text-emerald-400' : isTransformacaoDigital ? 'text-cyan-400' : 'text-purple-400'} hover:underline cursor-pointer`}
                              title="Atalho de teste para validação imediata"
                            >
                              (pular tempo)
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 rounded-full ${
                            isTimerFinished 
                              ? 'bg-emerald-500 w-full' 
                              : isOrcamento 
                              ? 'bg-gradient-to-r from-emerald-600 to-teal-400' 
                              : isTransformacaoDigital
                              ? 'bg-gradient-to-r from-cyan-500 to-teal-400'
                              : 'bg-gradient-to-r from-purple-600 to-emerald-400'
                          }`}
                          style={{ width: `${Math.round(((INITIAL_TIMER_SECONDS - timeLeft) / INITIAL_TIMER_SECONDS) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* BARRA INFERIOR DE TIMER & QUIZ */}
              <div className="w-full bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-md shadow-lg">
                <div className="flex items-center gap-3">
                  {hasReadingTimer ? (
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
                      <Clock className={`w-3.5 h-3.5 ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'}`} />
                      <span>
                        {isTimerFinished ? '✅ Vídeo e leitura concluídos' : `⏱️ Tempo mínimo de visualização: ${formatTime(timeLeft)}`}
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
                      <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                      <span>{completedInCourse.length} de {course?.modules?.length || 4} módulos concluídos</span>
                    </div>
                  )}

                  {hasReadingTimer && !isTimerFinished && (
                    <button
                      type="button"
                      onClick={handleSkipTimerForTesting}
                      className={`text-xs ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'} hover:underline cursor-pointer`}
                      title="Atalho de teste para validação imediata"
                    >
                      (pular tempo)
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (!hasReadingTimer || isTimerFinished) {
                      setActiveTab('QUIZ');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  disabled={hasReadingTimer && !isTimerFinished && !isCourseCompleted}
                  className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md ${
                    isCourseCompleted
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer'
                      : !hasReadingTimer || isTimerFinished
                      ? (isOrcamento ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer hover:scale-[1.02]' : isTransformacaoDigital ? 'bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer hover:scale-[1.02]' : 'bg-purple-600 hover:bg-purple-500 text-white cursor-pointer hover:scale-[1.02]')
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700 opacity-70'
                  }`}
                >
                  {isCourseCompleted ? (
                    <>
                      <Award className="w-4 h-4" />
                      <span>Ver Certificado Oficial</span>
                    </>
                  ) : hasReadingTimer && !isTimerFinished ? (
                    <>
                      <Lock className="w-4 h-4 text-slate-500" />
                      <span>🔒 Prova Bloqueada ({formatTime(timeLeft)})</span>
                    </>
                  ) : (
                    <>
                      <HelpCircle className="w-4 h-4" />
                      <span>{isOrcamento ? '📝 Acessar Prova de Fixação ➔' : 'Fazer Prova de Fixação (Quiz) ➔'}</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          ) : (
            /* --------------------------------------------------------------------- */
            /* CASO B: LEITURA FOCADA DO MÓDULO INDIVIDUAL (VISÃO LIMPA E SEM RUÍDO)  */
            /* --------------------------------------------------------------------- */
            currentModule && (
              <div className="w-full space-y-6 animate-fadeIn">
                
                {/* Barra Superior da Leitura Focada */}
                <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedModuleId(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto group"
                  >
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-purple-400" />
                    <span>Voltar a Todos os Módulos</span>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full text-xs font-semibold px-3 py-1 bg-slate-800 text-slate-300">
                      Módulo {currentModuleIndex + 1} de {course?.modules?.length || 4}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        const key = `${course.id}_${currentModule.id}`;
                        const allIndices = Array.from({ length: currentModule.content.sections.length }, (_, i) => i);
                        updateCompletedSections({ ...completedSections, [key]: allIndices });
                        markModuleComplete(course.id, currentModule.id);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                        isCurrentModuleDone
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                          : 'bg-purple-600 hover:bg-purple-500 text-white shadow-sm'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isCurrentModuleDone ? 'Módulo Concluído' : 'Marcar Módulo como Concluído'}</span>
                    </button>
                  </div>
                </div>

                {/* Conteúdo Completo do Módulo */}
                <div className="w-full bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-md space-y-6 shadow-xl">
                  
                  {/* Cabeçalho do Módulo com Progresso Real de Seções */}
                  <div className="space-y-3 border-b border-slate-800 pb-5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                      Módulo {currentModuleIndex + 1} • {currentModule.estimatedMinutes || 15} minutos estimados
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                      {currentModule.title}
                    </h2>
                    {currentModule.summary && (
                      <p className="text-sm text-slate-300 font-normal leading-relaxed">
                        {currentModule.summary}
                      </p>
                    )}

                    {(() => {
                      const {
                        doneSectionsCount: count,
                        totalSections: totalSecs,
                        percentage: pct,
                      } = calculateModuleSectionProgress(
                        course.id,
                        currentModule.id,
                        currentModule.content?.sections?.length || 1,
                        isCurrentModuleDone,
                        completedSections
                      );

                      return (
                        <div className="pt-2">
                          <div className="w-full bg-slate-900/60 border border-slate-800 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <BookOpen className="w-4 h-4 text-purple-400" />
                              <span className="text-slate-300">
                                Progresso do módulo: <strong className="text-white">{count}</strong> de <strong className="text-white">{totalSecs}</strong> seções concluídas
                              </span>
                            </div>
                            <div className="flex items-center gap-3 w-full sm:w-auto">
                              <div className="w-full sm:w-36 h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-300 rounded-full ${isCurrentModuleDone ? 'bg-emerald-500' : count > 0 ? 'bg-purple-500' : 'bg-transparent'}`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className={`font-bold shrink-0 ${isCurrentModuleDone ? 'text-emerald-400' : count > 0 ? 'text-purple-300' : 'text-slate-400'}`}>
                                {pct}%
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Seções Internas com Marcação Individual */}
                  <div className="space-y-6 pt-2">
                    {currentModule.content.sections.map((section, sIdx) => {
                      const modKey = `${course.id}_${currentModule.id}`;
                      const doneSecs = isCurrentModuleDone
                        ? Array.from({ length: currentModule.content.sections.length }, (_, i) => i)
                        : (completedSections[modKey] || completedSections[currentModule.id] || []);
                      const isSectionDone = isCurrentModuleDone || doneSecs.includes(sIdx);

                      return (
                      <div key={sIdx} className="space-y-3 pt-4 border-t border-slate-800/60 first:border-t-0 first:pt-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <h3 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                            <ChevronRight className="w-4 h-4 text-purple-400 shrink-0" />
                            <span>{section.subheading}</span>
                          </h3>

                          <button
                            type="button"
                            onClick={() => toggleSectionComplete(currentModule.id, sIdx, currentModule.content.sections.length)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer self-start sm:self-auto ${
                              isSectionDone
                                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700'
                            }`}
                            title={isSectionDone ? 'Clique para desmarcar seção' : 'Marcar esta seção como lida/concluída'}
                          >
                            <CheckCircle2 className={`w-3.5 h-3.5 ${isSectionDone ? 'text-emerald-400' : 'text-slate-500'}`} />
                            <span>{isSectionDone ? 'Seção Concluída' : 'Marcar Seção como Concluída'}</span>
                          </button>
                        </div>

                        <div className="space-y-3 text-sm text-slate-300 leading-relaxed font-normal">
                          {section.body.map((p, pIdx) => {
                            if (p.startsWith('• ')) {
                              const colonIdx = p.indexOf(':');
                              const hasTitle = colonIdx !== -1;
                              const title = hasTitle ? p.slice(2, colonIdx).trim() : null;
                              const desc = hasTitle ? p.slice(colonIdx + 1).trim() : p.slice(2).trim();

                              return (
                                <div 
                                  key={pIdx} 
                                  className="bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 flex items-start gap-2.5 my-2"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                                  <div className="text-sm text-slate-300 leading-relaxed">
                                    {title && (
                                      <strong className="font-semibold text-white mr-1.5">
                                        {title}:
                                      </strong>
                                    )}
                                    <span>{desc}</span>
                                  </div>
                                </div>
                              );
                            }

                            return <p key={pIdx}>{p}</p>;
                          })}
                        </div>

                        {section.highlightBox && (
                          <div className="mt-4 border-l-2 border-purple-500 bg-purple-950/20 px-4 py-3 rounded-r-xl space-y-1 text-sm border border-y-0 border-r-0">
                            <div className="font-semibold text-purple-300">
                              {section.highlightBox.title}
                            </div>
                            <p className="text-slate-300 leading-relaxed text-sm">
                              {section.highlightBox.text}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                    })}
                  </div>

                  {/* VÍDEO DE ENCERRAMENTO COM TEMPORIZADOR (MÓDULO 4 / FINAL DO CURSO) */}
                  {(Boolean(currentModule) && (currentModuleIndex === (course?.modules?.length ? course.modules.length - 1 : 3) || currentModule?.number === 4)) && (
                    <div className="mt-8 pt-6 border-t border-slate-800 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'}`}>
                            <Play className="w-3.5 h-3.5" />
                            <span>Vídeo de Conclusão (Obrigatório)</span>
                          </div>
                          <h4 className="text-base font-bold text-white">
                            {currentVideoTitle}
                          </h4>
                          <p className="text-xs text-slate-300">
                            Assista ao vídeo de conclusão antes de realizar a Prova de Fixação. O botão de prova será desbloqueado quando o temporizador atingir 00:00.
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-medium">
                            <Clock className={`w-3.5 h-3.5 ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'}`} />
                            <span>{isTimerFinished ? 'Tempo concluído' : `⏱️ Mínimo: ${formatTime(timeLeft)}`}</span>
                          </div>
                          {!isTimerFinished && (
                            <button
                              type="button"
                              onClick={handleSkipTimerForTesting}
                              className={`text-[11px] ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'} hover:underline cursor-pointer`}
                              title="Pular tempo para validação imediata"
                            >
                              (pular tempo)
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="w-full max-w-4xl mx-auto space-y-4">
                        {isAtendimento ? (
                          <DualVideoGridPlayer
                            theme="pink"
                            video1={{
                              title: 'Aula 01 — Fundamentos do Atendimento e Escuta Ativa',
                              badge: 'Aula 01 — Fundamentos do Atendimento',
                              description: 'Fundamentos de atendimento profissional, escuta ativa, postura empática e técnicas de desescalada de conflitos.',
                              youtubeId: '8rjey8HmRxM',
                              url: 'https://www.youtube.com/watch?v=8rjey8HmRxM',
                              autoPlay: true
                            }}
                            video2={{
                              title: 'Aula 02 — Experiência do Cliente, Métricas e Fidelização',
                              badge: 'Aula 02 — Experiência e Fidelização',
                              description: 'Customer Experience (CX), análise de indicadores de satisfação (NPS, CSAT, FCR) e estratégias de fidelização.',
                              youtubeId: 'mu7URey9TsI',
                              url: 'https://www.youtube.com/watch?v=mu7URey9TsI',
                              autoPlay: false
                            }}
                          />
                        ) : isTransformacaoDigital ? (
                          <DualVideoGridPlayer
                            theme="cyan"
                            video1={{
                              title: 'Aula 01 — Transformação Digital nas Empresas e Inovação',
                              badge: 'Aula 01 — Transformação Digital',
                              description: 'Conceitos fundamentais de transformação digital, cultura de inovação, automação de processos e uso estratégico da tecnologia nos negócios.',
                              youtubeId: 'ip1XaFJi4g0',
                              url: 'https://www.youtube.com/watch?v=ip1XaFJi4g0',
                              autoPlay: true
                            }}
                            video2={{
                              title: 'Aula 02 — Estratégia Empresarial e Vantagem Competitiva',
                              badge: 'Aula 02 — Estratégia Empresarial',
                              description: 'Definição de estratégia corporativa, análise de mercado, tomada de decisão e alinhamento entre inovação tecnológica e resultados.',
                              youtubeId: 'a32rtLp1VeU',
                              url: 'https://www.youtube.com/watch?v=a32rtLp1VeU',
                              autoPlay: false
                            }}
                          />
                        ) : isInteligenciaNegocios ? (
                          <DualVideoGridPlayer
                            theme="purple"
                            video1={{
                              title: 'Aula 01 — Fundamentos de Business Intelligence e Análise de Dados',
                              badge: 'Aula 01 — Inteligência de Negócios (BI)',
                              description: 'Introdução à inteligência de negócios, coleta e organização de dados estratégicos para apoiar decisões corporativas.',
                              youtubeId: 'NtMwZXOXtKo',
                              url: 'https://www.youtube.com/watch?v=NtMwZXOXtKo',
                              autoPlay: true
                            }}
                            video2={{
                              title: 'Aula 02 — Tomada de Decisão Baseada em Indicadores (KPIs)',
                              badge: 'Aula 02 — Indicadores e Decisão',
                              description: 'Definição, monitoramento e interpretação de métricas e KPIs essenciais para mensurar resultados e guiar estratégias.',
                              youtubeId: 'zr-3EEhmJCA',
                              url: 'https://www.youtube.com/watch?v=zr-3EEhmJCA',
                              autoPlay: false
                            }}
                          />
                        ) : (
                          <MinimalistVideoPlayer
                            youtubeId={currentYoutubeId}
                            title={currentVideoTitle}
                            isOrcamento={isOrcamento}
                            isExcel={isExcel}
                            isInformatica={isInformatica}
                            isComunicacao={isComunicacao}
                            isEquilibrio={isEquilibrio}
                            isGestaoTempo={isGestaoTempo}
                            isRotinas={isRotinas}
                            isSoftSkills={isSoftSkills}
                            isIaProdutividade={isIaProdutividade}
                            isExcelAvancado={isExcelAvancado}
                            isNotebookLM={isNotebookLM}
                            isEtica={isEtica}
                            isConciliacaoEscola={isConciliacaoEscola}
                            isAtendimento={isAtendimento}
                            isPowerBi={isPowerBi}
                            isGestaoProjetos={isGestaoProjetos}
                            isInteligenciaNegocios={isInteligenciaNegocios}
                            isTransformacaoDigital={isTransformacaoDigital}
                            isResolucaoCriativa={isResolucaoCriativa}
                            isHardSkills={isHardSkills}
                            autoStartMuted={isHardSkills || isResolucaoCriativa || isExcel || isInformatica || isComunicacao || isEquilibrio || isGestaoTempo || isRotinas || isSoftSkills || isIaProdutividade || isExcelAvancado || isNotebookLM || isEtica || isConciliacaoEscola || isAtendimento || isPowerBi || isGestaoProjetos || isInteligenciaNegocios || isTransformacaoDigital}
                          />
                        )}

                        {/* Barra de Progresso do Vídeo Vinculada ao Temporizador */}
                        {hasReadingTimer && (
                          <div className={`w-full bg-slate-900/60 border ${isOrcamento ? 'border-emerald-500/20' : isTransformacaoDigital ? 'border-cyan-500/20' : 'border-purple-500/20'} rounded-2xl p-4 backdrop-blur-md shadow-lg space-y-2.5`}>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-2 text-slate-300 font-medium">
                                <Clock className={`w-4 h-4 ${isOrcamento ? 'text-emerald-400' : isTransformacaoDigital ? 'text-cyan-400' : 'text-purple-400'}`} />
                                <span>
                                  {isTimerFinished 
                                    ? '✅ Tempo mínimo de visualização concluído!' 
                                    : `⏱️ Tempo de visualização: ${formatTime(INITIAL_TIMER_SECONDS - timeLeft)} de ${formatTime(INITIAL_TIMER_SECONDS)}`}
                                </span>
                              </div>

                              <div className="flex items-center gap-3">
                                <span className={`text-xs font-semibold ${isOrcamento ? 'text-emerald-400' : isTransformacaoDigital ? 'text-cyan-400' : 'text-purple-300'}`}>
                                  {Math.round(((INITIAL_TIMER_SECONDS - timeLeft) / INITIAL_TIMER_SECONDS) * 100)}% concluído
                                </span>
                                {!isTimerFinished && (
                                  <button
                                    type="button"
                                    onClick={handleSkipTimerForTesting}
                                    className={`text-xs ${isOrcamento ? 'text-emerald-400' : isTransformacaoDigital ? 'text-cyan-400' : 'text-purple-400'} hover:underline cursor-pointer`}
                                    title="Pular tempo para validação imediata"
                                  >
                                    (pular tempo)
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-500 rounded-full ${
                                  isTimerFinished 
                                    ? 'bg-emerald-500 w-full' 
                                    : isOrcamento 
                                    ? 'bg-gradient-to-r from-emerald-600 to-teal-400' 
                                    : isTransformacaoDigital
                                    ? 'bg-gradient-to-r from-cyan-500 to-teal-400'
                                    : 'bg-gradient-to-r from-purple-600 to-emerald-400'
                                }`}
                                style={{ width: `${Math.round(((INITIAL_TIMER_SECONDS - timeLeft) / INITIAL_TIMER_SECONDS) * 100)}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <span className="text-xs text-slate-400">
                          {isTimerFinished
                            ? '✅ Temporizador concluído! Prova de Fixação liberada.'
                            : '⏳ Assista ao vídeo de conclusão para desbloquear a Prova de Fixação.'}
                        </span>

                        <button
                          type="button"
                          disabled={!isTimerFinished}
                          onClick={() => {
                            if (!isCurrentModuleDone) {
                              markModuleComplete(course.id, currentModule.id);
                            }
                            setActiveTab('QUIZ');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md ${
                            isTimerFinished
                              ? (isOrcamento ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer hover:scale-[1.02]' : isTransformacaoDigital ? 'bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer hover:scale-[1.02]' : 'bg-purple-600 hover:bg-purple-500 text-white cursor-pointer hover:scale-[1.02]')
                              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700 opacity-70'
                          }`}
                        >
                          {isTimerFinished ? (
                            <>
                              <span>Avançar para Prova de Fixação</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5 text-slate-500" />
                              <span>🔒 Prova Bloqueada ({formatTime(timeLeft)})</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Rodapé de Navegação Entre Módulos */}
                  <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                    {currentModuleIndex > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedModuleId(course.modules[currentModuleIndex - 1].id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto px-4 py-2 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Módulo Anterior</span>
                      </button>
                    ) : (
                      <div />
                    )}

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => markModuleComplete(course.id, currentModule.id)}
                        className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          isCurrentModuleDone
                            ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{isCurrentModuleDone ? 'Concluído' : 'Marcar Concluído'}</span>
                      </button>

                      {currentModuleIndex < course.modules.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (!isCurrentModuleDone) {
                              markModuleComplete(course.id, currentModule.id);
                            }
                            setSelectedModuleId(course.modules[currentModuleIndex + 1].id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full sm:w-auto px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md shadow-purple-600/20"
                        >
                          <span>Próximo Módulo</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (!isCurrentModuleDone) {
                              markModuleComplete(course.id, currentModule.id);
                            }
                            setSelectedModuleId(null);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="w-full sm:w-auto px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <span>Concluir Todos os Módulos</span>
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. AVALIAÇÃO FINAL (QUIZ INTERATIVO)                                      */}
      {/* ========================================================================= */}
      {activeTab === 'QUIZ' && (
        <div className="w-full bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 space-y-6 backdrop-blur-md shadow-xl animate-fadeIn">
          
          <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Avaliação Oficial do Curso</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Prova de Fixação: {course.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                Nota mínima para certificação: <strong>{isEquilibrio ? '2 acertos' : '70% de aproveitamento'}</strong>.
              </p>
            </div>

            <button
              onClick={() => setActiveTab('AULA')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar aos Módulos</span>
            </button>
          </div>

          {/* Feedback de Resultado */}
          {quizSubmitted && (
            <div className={`p-4 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-4 ${
              quizPassedState
                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                : 'bg-amber-950/40 border-amber-500/30 text-amber-200'
            }`}>
              <div className="space-y-1">
                <div className="font-semibold flex items-center gap-2 text-sm sm:text-base">
                  {quizPassedState ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertTriangle className="w-5 h-5 text-amber-400" />}
                  <span>{quizPassedState ? `Aprovado com ${quizScore}%!` : `Nota: ${quizScore}%. Você precisa de aprovação para validar o selo.`}</span>
                </div>
                <p className="text-xs opacity-90">
                  {quizPassedState 
                    ? 'Parabéns! Sua certificação oficial foi homologada no sistema.' 
                    : 'Revise os tópicos dos módulos e tente novamente.'}
                </p>
              </div>

              {!quizPassedState && (
                <button
                  type="button"
                  onClick={handleRetakeQuiz}
                  className="px-3.5 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refazer Prova</span>
                </button>
              )}
            </div>
          )}

          {/* Questões do Quiz */}
          <div className="space-y-5 pt-1">
            {course.quiz.map((q, idx) => {
              const selectedOption = userQuizAnswers[q.id];
              const isCorrect = selectedOption === q.correct;

              return (
                <div 
                  key={q.id || idx}
                  className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {q.question}
                    </h3>
                  </div>

                  <div className="space-y-2 pt-1 sm:pl-8">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = selectedOption === oIdx;
                      let optionClasses = 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60';

                      if (isSelected) {
                        optionClasses = 'border-purple-500 bg-purple-950/30 text-white';
                      }

                      if (quizSubmitted) {
                        if (oIdx === q.correct) {
                          optionClasses = 'border-emerald-500/60 bg-emerald-950/30 text-emerald-200';
                        } else if (isSelected && !isCorrect) {
                          optionClasses = 'border-rose-500/60 bg-rose-950/30 text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleAnswerSelect(q.id, oIdx)}
                          disabled={quizSubmitted}
                          className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${optionClasses}`}
                        >
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 mt-0.5 ${
                            isSelected ? 'border-purple-400 bg-purple-600 text-white' : 'border-slate-700'
                          }`}>
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span className="leading-relaxed">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && q.explanation && (
                    <div className="mt-2 ml-0 sm:ml-8 p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-300">
                      <strong className="font-semibold text-white">Explicação Técnica:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted ? (
            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <Check className="w-4 h-4" />
                <span>Enviar Respostas</span>
              </button>
            </div>
          ) : quizPassedState && (
            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setIsCertificateModalOpen(true)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <Award className="w-4 h-4" />
                <span>Ver Certificado Oficial</span>
              </button>
            </div>
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. MODAL DE CERTIFICADO OFICIAL                                           */}
      {/* ========================================================================= */}
      <PremiumCertificateModal
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        course={course}
        studentName={studentName}
        score={quizScore || 100}
        issueDate={new Date().toLocaleDateString('pt-BR')}
        validationCode={
          student?.badgesEarned?.find((b) => b.badgeId === course.id && b.code?.startsWith('SH-2026-'))?.code ||
          generateCertificateCode(course.id, studentName)
        }
        isFirstEarned={quizPassedState}
      />

      {/* ========================================================================= */}
      {/* 7. ANIMAÇÃO DE CELEBRAÇÃO (CONFETTI)                                      */}
      {/* ========================================================================= */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-purple-500/10 backdrop-blur-[1px] animate-pulse" />
          <div className="flex flex-col items-center justify-center space-y-3 animate-bounce select-none">
            <div className="text-6xl sm:text-8xl">🎉 🌟 🎊</div>
            <div className="px-6 py-2 rounded-full bg-purple-600 text-white font-extrabold text-sm sm:text-base shadow-2xl border border-purple-400">
              PARABÉNS! CERTIFICAÇÃO CONQUISTADA COM SUCESSO!
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
