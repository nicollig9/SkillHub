'use client';

import React from 'react';
import { ArrowLeft, Award, Clock, HelpCircle, Lock } from 'lucide-react';
import { Course } from '@/types';
import { formatStudyTime } from '@/domain/courseQuiz';

interface CourseHeroHeaderProps {
  course: Course;
  isOrcamento: boolean;
  isEquilibrio: boolean;
  isCourseCompleted: boolean;
  progressPercent: number;
  completedModulesCount: number;
  hasReadingTimer: boolean;
  isTimerFinished: boolean;
  timeLeft: number;
  onBackToCatalog: () => void;
  onGoToDashboard: () => void;
  onOpenCertificate: () => void;
  onOpenQuiz: () => void;
}

export function CourseHeroHeader({
  course,
  isOrcamento,
  isEquilibrio,
  isCourseCompleted,
  progressPercent,
  completedModulesCount,
  hasReadingTimer,
  isTimerFinished,
  timeLeft,
  onBackToCatalog,
  onGoToDashboard,
  onOpenCertificate,
  onOpenQuiz,
}: CourseHeroHeaderProps) {
  return (
    <>
      {/* 1. NAVEGAÇÃO SUPERIOR */}
      <div className="w-full flex items-center justify-between text-xs pb-1">
        <button
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 font-medium text-slate-400 hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform text-purple-400" />
          <span>Voltar ao Catálogo de Cursos</span>
        </button>

        <button
          onClick={onGoToDashboard}
          className="text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          Painel Principal
        </button>
      </div>

      {/* 2. CABEÇALHO DO CURSO */}
      <div className="w-full bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-md shadow-lg space-y-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300">
                {isOrcamento ? 'Finanças Pessoais' : course.category}
              </span>

              <span className="rounded-full text-xs font-medium px-3 py-1 bg-slate-800 text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-400" />
                <span>
                  {course.hours === 1
                    ? '1 hora'
                    : isOrcamento || isEquilibrio
                    ? '4 Semanas (12 horas estimadas)'
                    : `${course.hours}h`}
                </span>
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
                <span
                  className={
                    isCourseCompleted ? 'text-emerald-400 font-bold' : 'text-purple-300 font-bold'
                  }
                >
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
                  : `${completedModulesCount} de ${course.modules.length} módulos concluídos`}
              </p>
            </div>

            {isCourseCompleted ? (
              <button
                onClick={onOpenCertificate}
                className="w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Ver Certificado</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  if (!hasReadingTimer || isTimerFinished) {
                    onOpenQuiz();
                  }
                }}
                disabled={hasReadingTimer && !isTimerFinished}
                className={`w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  hasReadingTimer && !isTimerFinished
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    : isOrcamento
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer shadow-md'
                    : 'bg-purple-600 hover:bg-purple-500 text-white cursor-pointer shadow-md shadow-purple-600/20'
                }`}
              >
                {hasReadingTimer && !isTimerFinished ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-slate-500" />
                    <span>🔒 Prova Bloqueada ({formatStudyTime(timeLeft)})</span>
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
    </>
  );
}
