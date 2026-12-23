'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { resolveCourseAndVideoConfig } from '@/domain/courseVideoConfig';
import { COURSE_CATALOG_REF, COURSE_VIDEO_CATALOG_INPUT } from '@/application/courseCatalogAdapter';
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
import { CourseQuizSection } from '@/components/course/CourseQuizSection';
import { CourseHeroHeader } from '@/components/course/CourseHeroHeader';
import { CourseModulesOverview } from '@/components/course/CourseModulesOverview';
import { formatStudyTime, gradeCourseQuiz } from '@/domain/courseQuiz';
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
import { DualVideoGridPlayer, MinimalistVideoPlayer } from '@/components/course/CourseVideoPlayers';

interface DbQuizQuestion {
  id_quiz: number;
  id_badge: number;
  ordem: number;
  pergunta: string;
  options: string[];
}

interface DbQuizCorrectionItem {
  id_quiz: number;
  selected_index: number;
  correct_index: number;
  is_correct: boolean;
  explicacao: string | null;
}

export default function CourseViewer({ courseId }: { courseId?: string } = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    selectedCourseId, 
    setSelectedCourseId,
    setCurrentView,
    showToast,
    completedModules,
    quizResults,
    markModuleComplete,
    submitCourseQuiz,
    applyServerQuizSubmission,
    isDemoMode,
    currentUser,
    student
  } = useApp();

  const activeCourseId = courseId || selectedCourseId;

  const {
    course,
    flags,
    hasReadingTimer,
    currentYoutubeId,
    currentVideoUrl,
    currentVideoTitle,
    initialTimerSeconds: INITIAL_TIMER_SECONDS,
  } = resolveCourseAndVideoConfig(activeCourseId, COURSE_VIDEO_CATALOG_INPUT);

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
  const [dbQuestions, setDbQuestions] = useState<DbQuizQuestion[]>([]);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState<boolean>(false);
  const [quizFetchError, setQuizFetchError] = useState<string | null>(null);
  const [isSubmittingQuiz, setIsSubmittingQuiz] = useState<boolean>(false);
  const [userQuizAnswers, setUserQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizPassedState, setQuizPassedState] = useState<boolean>(false);
  const [quizCorrection, setQuizCorrection] = useState<Record<number, DbQuizCorrectionItem>>({});
  const [certificateCode, setCertificateCode] = useState<string | null>(null);

  const loadCourseQuizFromDb = React.useCallback(async () => {
    setIsLoadingQuiz(true);
    setQuizFetchError(null);
    try {
      const res = await fetch(`/api/quizzes?courseId=${encodeURIComponent(course.id)}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao carregar perguntas do quiz.');
      }

      const loaded: DbQuizQuestion[] = Array.isArray(data.questions) ? data.questions : [];
      setDbQuestions(loaded);

      if (!isDemoMode && data.lastExecution) {
        const exec = data.lastExecution;
        const answersMap: Record<number, number> = {};
        const corrMap: Record<number, DbQuizCorrectionItem> = {};
        if (Array.isArray(exec.correction)) {
          for (const c of exec.correction) {
            answersMap[c.id_quiz] = c.selected_index;
            corrMap[c.id_quiz] = c;
          }
        }
        setUserQuizAnswers(answersMap);
        setQuizCorrection(corrMap);
        setQuizScore(Number(exec.nota));
        setQuizSubmitted(true);
        setQuizPassedState(Boolean(exec.aprovado));
        setCertificateCode(exec.codigo_validacao || null);
      }
    } catch (err: any) {
      setQuizFetchError(err?.message || 'Não foi possível carregar o quiz do banco de dados.');
    } finally {
      setIsLoadingQuiz(false);
    }
  }, [course.id, isDemoMode]);

  useEffect(() => {
    setUserQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setQuizPassedState(false);
    setQuizCorrection({});
    setCertificateCode(null);
    setDbQuestions([]);
    void loadCourseQuizFromDb();
  }, [course.id, loadCourseQuizFromDb]);

  const completedInCourse = course?.id
    ? getCourseCompletedModuleIds(course.id, completedModules, COURSE_CATALOG_REF)
    : [];
  const isQuizPassedInContext = course?.id
    ? checkCourseCompleted(course.id, quizResults, completedModules, COURSE_CATALOG_REF)
    : false;
  const isCourseCompleted = isQuizPassedInContext || quizPassedState;
  const courseProgress = course?.id
    ? calculateCourseProgress(course.id, completedModules, quizResults, COURSE_CATALOG_REF)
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

  const formatTime = (seconds: number) => formatStudyTime(seconds);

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

  const activeQuestions = isDemoMode
    ? (course.quiz || []).map((q, idx) => ({
        id_quiz: q.id,
        id_badge: 0,
        ordem: idx + 1,
        pergunta: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation,
      }))
    : dbQuestions.map((q) => ({
        ...q,
        correct: quizCorrection[q.id_quiz]?.correct_index,
        explanation: quizCorrection[q.id_quiz]?.explicacao || undefined,
      }));

  const handleSubmitQuiz = async () => {
    if (activeQuestions.length === 0) return;

    const answeredCount = activeQuestions.filter((q) => userQuizAnswers[q.id_quiz] !== undefined).length;
    if (answeredCount < activeQuestions.length) {
      showToast('Atenção', `Por favor, responda todas as ${activeQuestions.length} questões antes de enviar.`, 'warning');
      return;
    }

    if (isDemoMode) {
      const { scorePct, passed, answersArray } = gradeCourseQuiz(
        course.quiz || [],
        userQuizAnswers,
        isEquilibrio
      );
      const demoCorrection: Record<number, DbQuizCorrectionItem> = {};
      activeQuestions.forEach((q) => {
        const sel = userQuizAnswers[q.id_quiz] ?? 0;
        const corr = q.correct ?? 0;
        demoCorrection[q.id_quiz] = {
          id_quiz: q.id_quiz,
          selected_index: sel,
          correct_index: corr,
          is_correct: sel === corr,
          explicacao: q.explanation || null,
        };
      });

      setQuizCorrection(demoCorrection);
      setQuizScore(scorePct);
      setQuizSubmitted(true);
      setQuizPassedState(passed);

      submitCourseQuiz(course.id, scorePct, answersArray);

      if (passed) {
        course.modules.forEach((m) => markModuleComplete(course.id, m.id));
        setIsCertificateModalOpen(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 6000);
      }
      return;
    }

    setIsSubmittingQuiz(true);
    try {
      const response = await fetch('/api/quizzes/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          answers: activeQuestions.map((q) => ({
            id_quiz: q.id_quiz,
            selected_index: userQuizAnswers[q.id_quiz],
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Erro ao enviar respostas do quiz.');
      }

      const corrMap: Record<number, DbQuizCorrectionItem> = {};
      if (Array.isArray(data.correction)) {
        for (const item of data.correction) {
          corrMap[item.id_quiz] = item;
        }
      }

      const scorePct = Number(data.execucao?.nota ?? 0);
      const passed = Boolean(data.execucao?.aprovado);

      setQuizCorrection(corrMap);
      setQuizScore(scorePct);
      setQuizSubmitted(true);
      setQuizPassedState(passed);
      setCertificateCode(data.codigoValidacao || null);

      applyServerQuizSubmission(data);

      if (passed) {
        setIsCertificateModalOpen(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 6000);
      }
    } catch (err: any) {
      console.error('Erro ao submeter quiz no Supabase:', err);
      showToast('Erro ao Enviar Quiz', err?.message || 'Não foi possível salvar suas respostas no banco de dados.', 'error');
    } finally {
      setIsSubmittingQuiz(false);
    }
  };

  const handleRetakeQuiz = () => {
    setUserQuizAnswers({});
    setQuizSubmitted(false);
    setQuizCorrection({});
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
      
      <CourseHeroHeader
        course={course}
        isOrcamento={isOrcamento}
        isEquilibrio={isEquilibrio}
        isCourseCompleted={isCourseCompleted}
        progressPercent={progressPercent}
        completedModulesCount={completedInCourse.length}
        hasReadingTimer={hasReadingTimer}
        isTimerFinished={isTimerFinished}
        timeLeft={timeLeft}
        onBackToCatalog={() => {
          setCurrentView('CURSOS_DISPONIVEIS');
          if (pathname?.startsWith('/cursos')) {
            router.push('/cursos');
          }
        }}
        onGoToDashboard={() => {
          setCurrentView('DASHBOARD');
          if (pathname?.startsWith('/cursos')) {
            router.push('/');
          }
        }}
        onOpenCertificate={() => setIsCertificateModalOpen(true)}
        onOpenQuiz={() => setActiveTab('QUIZ')}
      />

      {/* ========================================================================= */}
      {/* 3. CONTEÚDO PRINCIPAL: MODULAR (GRID DE CARDS) OU LEITURA FOCADA           */}
      {/* ========================================================================= */}
      {activeTab === 'AULA' && (
        <div className="w-full space-y-8">
          
          {/* --------------------------------------------------------------------- */}
          {/* CASO A: VISÃO GERAL EM GRID DE CARDS MODULARES (NENHUM MÓDULO ABERTO) */}
          {/* --------------------------------------------------------------------- */}
          {!selectedModuleId ? (
            <CourseModulesOverview
              course={course}
              completedInCourse={completedInCourse}
              completedSections={completedSections}
              flags={flags}
              hasReadingTimer={hasReadingTimer}
              currentVideoTitle={currentVideoTitle}
              currentVideoUrl={currentVideoUrl}
              currentYoutubeId={currentYoutubeId}
              initialTimerSeconds={INITIAL_TIMER_SECONDS}
              timeLeft={timeLeft}
              isTimerFinished={isTimerFinished}
              isCourseCompleted={isCourseCompleted}
              onSelectModule={(moduleId) => setSelectedModuleId(moduleId)}
              onSkipTimer={handleSkipTimerForTesting}
              onOpenQuiz={() => setActiveTab('QUIZ')}
              onOpenCertificate={() => setIsCertificateModalOpen(true)}
            />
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
        <div className="w-full space-y-3">
          {!isDemoMode && isLoadingQuiz && (
            <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-950/20 text-xs text-purple-200 flex items-center gap-2">
              <RefreshCw className="w-4 h-4 animate-spin text-purple-400" />
              <span>Carregando questões oficiais do Supabase...</span>
            </div>
          )}
          {!isDemoMode && quizFetchError && (
            <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-950/30 text-xs text-amber-200 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{quizFetchError}</span>
              </span>
            </div>
          )}
          <CourseQuizSection
            courseTitle={course.title}
            questions={activeQuestions.map((q) => ({
              id: q.id_quiz,
              question: q.pergunta,
              options: q.options,
              correct: q.correct ?? -1,
              explanation: q.explanation || '',
            }))}
            isEquilibrio={isEquilibrio}
            userQuizAnswers={userQuizAnswers}
            quizSubmitted={quizSubmitted}
            quizScore={quizScore}
            quizPassedState={quizPassedState}
            onBackToModules={() => setActiveTab('AULA')}
            onAnswerSelect={handleAnswerSelect}
            onSubmitQuiz={handleSubmitQuiz}
            onRetakeQuiz={handleRetakeQuiz}
            onOpenCertificate={() => setIsCertificateModalOpen(true)}
          />
          {isSubmittingQuiz && (
            <div className="text-center text-xs text-purple-300 flex items-center justify-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Enviando e corrigindo respostas no servidor...</span>
            </div>
          )}
        </div>
      )}


      {/* ========================================================================= */}
      <PremiumCertificateModal
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        course={course}
        studentName={studentName}
        score={quizScore || 100}
        issueDate={new Date().toLocaleDateString('pt-BR')}
        validationCode={
          certificateCode ||
          quizResults[course.id]?.codeVerificador ||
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
