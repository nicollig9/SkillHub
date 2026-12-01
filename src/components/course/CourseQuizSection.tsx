'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
} from 'lucide-react';
import { QuizQuestion } from '@/types';

interface CourseQuizSectionProps {
  courseTitle: string;
  questions: QuizQuestion[];
  isEquilibrio: boolean;
  userQuizAnswers: Record<number, number>;
  quizSubmitted: boolean;
  quizScore: number;
  quizPassedState: boolean;
  onBackToModules: () => void;
  onAnswerSelect: (questionId: number, optionIdx: number) => void;
  onSubmitQuiz: () => void;
  onRetakeQuiz: () => void;
  onOpenCertificate: () => void;
}

export function CourseQuizSection({
  courseTitle,
  questions,
  isEquilibrio,
  userQuizAnswers,
  quizSubmitted,
  quizScore,
  quizPassedState,
  onBackToModules,
  onAnswerSelect,
  onSubmitQuiz,
  onRetakeQuiz,
  onOpenCertificate,
}: CourseQuizSectionProps) {
  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 space-y-6 backdrop-blur-md shadow-xl animate-fadeIn">
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">
            <HelpCircle className="w-4 h-4" />
            <span>Avaliação Oficial do Curso</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Prova de Fixação: {courseTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Nota mínima para certificação:{' '}
            <strong>{isEquilibrio ? '2 acertos' : '70% de aproveitamento'}</strong>.
          </p>
        </div>

        <button
          onClick={onBackToModules}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar aos Módulos</span>
        </button>
      </div>

      {/* Feedback de Resultado */}
      {quizSubmitted && (
        <div
          className={`p-4 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-4 ${
            quizPassedState
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
              : 'bg-amber-950/40 border-amber-500/30 text-amber-200'
          }`}
        >
          <div className="space-y-1">
            <div className="font-semibold flex items-center gap-2 text-sm sm:text-base">
              {quizPassedState ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              )}
              <span>
                {quizPassedState
                  ? `Aprovado com ${quizScore}%!`
                  : `Nota: ${quizScore}%. Você precisa de aprovação para validar o selo.`}
              </span>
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
              onClick={onRetakeQuiz}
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
        {questions.map((q, idx) => {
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
                  let optionClasses =
                    'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60';

                  if (isSelected) {
                    optionClasses = 'border-purple-500 bg-purple-950/30 text-white';
                  }

                  if (quizSubmitted) {
                    if (oIdx === q.correct) {
                      optionClasses =
                        'border-emerald-500/60 bg-emerald-950/30 text-emerald-200';
                    } else if (isSelected && !isCorrect) {
                      optionClasses = 'border-rose-500/60 bg-rose-950/30 text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => onAnswerSelect(q.id, oIdx)}
                      disabled={quizSubmitted}
                      className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${optionClasses}`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] shrink-0 mt-0.5 ${
                          isSelected
                            ? 'border-purple-400 bg-purple-600 text-white'
                            : 'border-slate-700'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {quizSubmitted && q.explanation && (
                <div className="mt-2 ml-0 sm:ml-8 p-3 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-300">
                  <strong className="font-semibold text-white">Explicação Técnica:</strong>{' '}
                  {q.explanation}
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
            onClick={onSubmitQuiz}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
          >
            <Check className="w-4 h-4" />
            <span>Enviar Respostas</span>
          </button>
        </div>
      ) : (
        quizPassedState && (
          <div className="pt-3 flex justify-end">
            <button
              type="button"
              onClick={onOpenCertificate}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
            >
              <Award className="w-4 h-4" />
              <span>Ver Certificado Oficial</span>
            </button>
          </div>
        )
      )}
    </div>
  );
}
