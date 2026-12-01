'use client';

import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  HelpCircle,
  Lock,
  Play,
} from 'lucide-react';
import { Course } from '@/types';
import {
  calculateModuleSectionProgress,
  CompletedSectionsMap,
} from '@/domain/courseProgress';
import { formatStudyTime } from '@/domain/courseQuiz';
import { CourseVideoFlags } from '@/domain/courseVideoConfig';
import {
  DualVideoGridPlayer,
  MinimalistVideoPlayer,
} from '@/components/course/CourseVideoPlayers';

interface CourseModulesOverviewProps {
  course: Course;
  completedInCourse: string[];
  completedSections: CompletedSectionsMap;
  flags: CourseVideoFlags;
  hasReadingTimer: boolean;
  currentVideoTitle: string;
  currentVideoUrl: string;
  currentYoutubeId: string;
  initialTimerSeconds: number;
  timeLeft: number;
  isTimerFinished: boolean;
  isCourseCompleted: boolean;
  onSelectModule: (moduleId: string) => void;
  onSkipTimer: () => void;
  onOpenQuiz: () => void;
  onOpenCertificate: () => void;
}

export function CourseModulesOverview({
  course,
  completedInCourse,
  completedSections,
  flags,
  hasReadingTimer,
  currentVideoTitle,
  currentVideoUrl,
  currentYoutubeId,
  initialTimerSeconds,
  timeLeft,
  isTimerFinished,
  isCourseCompleted,
  onSelectModule,
  onSkipTimer,
  onOpenQuiz,
  onOpenCertificate,
}: CourseModulesOverviewProps) {
  const {
    isHardSkills,
    isResolucaoCriativa,
    isTransformacaoDigital,
    isInteligenciaNegocios,
    isGestaoProjetos,
    isExcelAvancado,
    isPowerBi,
    isAtendimento,
    isConciliacaoEscola,
    isEtica,
    isNotebookLM,
    isIaProdutividade,
    isSoftSkills,
    isRotinas,
    isGestaoTempo,
    isOrcamento,
    isEquilibrio,
    isExcel,
    isInformatica,
    isComunicacao,
  } = flags;

  const INITIAL_TIMER_SECONDS = initialTimerSeconds;
  const formatTime = (seconds: number) => formatStudyTime(seconds);
  const setSelectedModuleId = onSelectModule;
  const handleSkipTimerForTesting = onSkipTimer;
  const setActiveTab = (tab: 'AULA' | 'QUIZ') => {
    if (tab === 'QUIZ') onOpenQuiz();
  };
  const setIsCertificateModalOpen = (open: boolean) => {
    if (open) onOpenCertificate();
  };

  return (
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
  );
}
