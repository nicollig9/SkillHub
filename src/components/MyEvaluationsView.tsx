'use client';

import React, { useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { COURSES } from '@/data/coursesData';
import {
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
} from 'lucide-react';

export default function MyEvaluationsView() {
  const {
    quizResults,
    quizExecutions,
    isLoadingQuizHistory,
    isDemoMode,
    openCourse,
    setCurrentView,
  } = useApp();

  const evaluations = useMemo(() => {
    if (!isDemoMode && quizExecutions.length > 0) {
      return quizExecutions.map((exec) => {
        const course = COURSES.find((c) => c.id === exec.course_id);
        return {
          key: `exec-${exec.id_execucao}`,
          courseId: exec.course_id,
          courseTitle: course?.title || exec.course_id,
          badgeName: exec.badge_titulo || course?.badgeName || 'Badge Oficial',
          date: exec.created_at
            ? new Date(exec.created_at).toLocaleString('pt-BR', {
                dateStyle: 'short',
                timeStyle: 'short',
              })
            : '-',
          score: Number(exec.nota),
          acertos: exec.acertos,
          totalQuestoes: exec.total_questoes,
          passed: Boolean(exec.aprovado),
          codeVerificador: exec.codigo_validacao || undefined,
        };
      });
    }

    // Fallback para Modo Demonstração (ou resultados em memória da sessão demo)
    return Object.entries(quizResults).map(([courseId, result]) => {
      const course = COURSES.find((c) => c.id === courseId);
      return {
        key: `local-${courseId}`,
        courseId,
        courseTitle: course?.title || courseId,
        badgeName: course?.badgeName || 'Badge Oficial',
        date: result.date,
        score: result.score,
        acertos: undefined,
        totalQuestoes: course?.quiz?.length,
        passed: result.passed,
        codeVerificador: result.codeVerificador,
      };
    });
  }, [isDemoMode, quizExecutions, quizResults]);

  const averageScore = useMemo(() => {
    if (evaluations.length === 0) return 0;
    const total = evaluations.reduce((acc, ev) => acc + ev.score, 0);
    return Math.round(total / evaluations.length);
  }, [evaluations]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#22103B] via-[#351859] to-[#481F78] border border-[#6D34A8]/40 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#17092A] border border-[#7C3AED]/40 px-3 py-1 rounded-full text-xs font-bold text-[#DDD6FE]">
              <Award className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Painel de Avaliações e Verificação de Competências</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Minhas Avaliações &amp; Quizzes
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 leading-relaxed">
              Consulte seu histórico real de provas registradas no banco de dados, notas obtidas e selos emitidos com validação mínima de 70%.
            </p>
          </div>

          <div className="bg-[#140824]/90 border border-[#7C3AED]/50 rounded-2xl p-4 text-center shrink-0 shadow-lg min-w-[160px]">
            <div className="text-2xl font-black text-emerald-400">
              {evaluations.length > 0 ? `${averageScore}%` : '--'}
            </div>
            <div className="text-[11px] text-purple-200 mt-0.5">Média Geral de Desempenho</div>
          </div>
        </div>
      </div>

      {/* Lista de Avaliações Reais */}
      {isLoadingQuizHistory && !isDemoMode ? (
        <div className="bg-[#170C2B] border border-[#4C1D95]/40 rounded-2xl p-8 text-center space-y-3">
          <div className="w-8 h-8 mx-auto border-2 border-purple-500/30 border-t-purple-400 rounded-full animate-spin" />
          <p className="text-xs text-purple-200">Carregando histórico de avaliações do Supabase...</p>
        </div>
      ) : evaluations.length === 0 ? (
        <div className="bg-[#170C2B] border border-dashed border-[#6D34A8]/50 rounded-2xl p-10 text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-purple-900/50 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="text-base font-bold text-white">
              Você ainda não enviou nenhum quiz
            </h2>
            <p className="text-xs text-purple-200/80 leading-relaxed">
              Acesse um curso gratuito, finalize a prova de fixação e acompanhe aqui sua nota e seu certificado validado.
            </p>
          </div>
          <button
            onClick={() => setCurrentView('CURSOS_DISPONIVEIS')}
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all cursor-pointer"
          >
            <span>Explorar Cursos Disponíveis</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {evaluations.map((ev) => (
            <div
              key={ev.key}
              className="bg-[#170C2B] border border-[#4C1D95]/40 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  {ev.passed ? (
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Aprovado (Nota &ge; 70%)</span>
                    </span>
                  ) : (
                    <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>Necessário Refazer</span>
                    </span>
                  )}
                  <span className="text-xs text-purple-300">Data: {ev.date}</span>
                  {typeof ev.acertos === 'number' && typeof ev.totalQuestoes === 'number' && (
                    <span className="text-xs text-purple-300">
                      • {ev.acertos}/{ev.totalQuestoes} acertos
                    </span>
                  )}
                </div>

                <h2 className="text-base font-bold text-white">
                  {ev.courseTitle}
                </h2>

                <div className="flex flex-wrap items-center gap-4 text-xs text-purple-200">
                  <span>
                    Badge Associada: <strong className="text-[#FDE68A]">{ev.badgeName}</strong>
                  </span>
                  {ev.codeVerificador && (
                    <span>
                      • Chave: <strong className="font-mono text-purple-300">{ev.codeVerificador}</strong>
                    </span>
                  )}
                </div>
              </div>

              {/* Score & Ação */}
              <div className="flex items-center gap-4 shrink-0 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <div className="text-2xl font-black text-white">{ev.score}%</div>
                  <div className="text-[10px] text-purple-300">
                    {ev.passed ? 'Certificado Emitido' : 'Corte: 70%'}
                  </div>
                </div>

                <button
                  onClick={() => openCourse(ev.courseId)}
                  className="flex items-center gap-1.5 bg-[#24123E] hover:bg-[#341858] border border-[#7C3AED]/50 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                >
                  {ev.passed ? (
                    <>
                      <span>Revisar Prova</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-3.5 h-3.5 text-[#FDE68A]" />
                      <span>Refazer Quiz</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
