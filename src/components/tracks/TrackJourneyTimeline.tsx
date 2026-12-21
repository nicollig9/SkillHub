'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  ExternalLink,
  Layers,
  Lock,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import { Track } from '@/types';
import { TrackJourneySummary } from '@/domain/trackJourney';

export interface TrackJourneyTimelineProps {
  track: Track;
  journey: TrackJourneySummary;
  onOpenCourse: (courseId: string) => void;
}

export default function TrackJourneyTimeline({
  track,
  journey,
  onOpenCourse,
}: TrackJourneyTimelineProps) {
  const [expandedVideosStep, setExpandedVideosStep] = useState<number | null>(null);
  const [activeVideoKey, setActiveVideoKey] = useState<string | null>(null);

  const {
    steps,
    nextStep,
    isCompleted,
    completedHours,
    totalHours,
    passportBadges,
    matchingOpportunities,
  } = journey;

  return (
    <div className="mt-6 pt-6 border-t border-slate-300 dark:border-[#2D1B4E]/60 space-y-6">
      {/* Cabeçalho da Linha do Tempo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="text-xs font-bold text-slate-800 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-500 dark:text-purple-400" />
          <span>Jornada Passo a Passo ({steps.length} Etapas)</span>
        </div>
        <div className="text-[11px] text-slate-600 dark:text-zinc-400 flex items-center gap-2">
          <span>
            Carga horária concluída:{' '}
            <strong className="text-slate-900 dark:text-white">
              {completedHours}h / {totalHours}h
            </strong>
          </span>
        </div>
      </div>

      {/* Fluxo Visual Sequencial (Etapa 1 ➔ Etapa 2 ➔ Etapa 3) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
        {steps.map((item, i) => {
          const pillStyle =
            item.status === 'COMPLETED'
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : item.status === 'NEXT'
              ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500/60 text-amber-800 dark:text-amber-200 ring-1 ring-amber-400/40'
              : 'bg-slate-100 dark:bg-[#100A1D] border-slate-300 dark:border-[#2D1B4E] text-slate-600 dark:text-zinc-400';

          return (
            <React.Fragment key={item.step.stepNumber}>
              <button
                type="button"
                onClick={() => onOpenCourse(item.step.courseId)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs shrink-0 transition-all cursor-pointer hover:opacity-90 ${pillStyle}`}
              >
                {item.status === 'COMPLETED' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : item.status === 'NEXT' ? (
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-300 shrink-0" />
                ) : (
                  <span className="font-extrabold">#{item.step.stepNumber}</span>
                )}
                <span className="font-semibold truncate max-w-[180px]">{item.step.title}</span>
              </button>
              {i < steps.length - 1 && (
                <span className="text-purple-500/80 dark:text-purple-400/80 font-black text-sm shrink-0 px-0.5">
                  ➔
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Timeline de Etapas */}
      <div className="space-y-4">
        {steps.map((item, idx) => {
          const {
            step,
            status,
            courseProgressPercentage,
            practicalFocus,
            expectedDeliverable,
            competencyBadge,
            evolutionCriteria,
            connectedOpportunitiesCount,
            videos,
          } = item;
          const isLast = idx === steps.length - 1;
          const isStepCompleted = status === 'COMPLETED';
          const isNext = status === 'NEXT';
          const isVideosOpen = expandedVideosStep === step.stepNumber;

          const cardClass = isStepCompleted
            ? 'bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-500/35 hover:border-emerald-500/60'
            : isNext
            ? 'bg-gradient-to-r from-purple-50 via-amber-50/50 to-purple-50 dark:from-[#1B1033] dark:via-[#23143F] dark:to-[#1B1033] border-amber-500/60 ring-1 ring-amber-400/40 shadow-lg shadow-purple-950/20'
            : 'bg-slate-50/80 dark:bg-[#100A1D]/80 border-slate-300 dark:border-[#2D1B4E]/80 opacity-90 hover:border-purple-500/30';

          const buttonLabel = isStepCompleted
            ? 'Revisar Conteúdo'
            : isNext
            ? courseProgressPercentage > 0
              ? `Continuar Etapa (${courseProgressPercentage}%)`
              : 'Iniciar Próxima Etapa'
            : courseProgressPercentage > 0
            ? `Continuar (${courseProgressPercentage}%)`
            : 'Visualizar Etapa';

          const buttonClass = isNext
            ? 'bg-gradient-to-r from-amber-500 via-purple-600 to-violet-600 hover:from-amber-400 hover:to-violet-500 text-white shadow-lg shadow-purple-950/40'
            : isStepCompleted
            ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
            : 'bg-slate-200 hover:bg-slate-300 text-slate-800 dark:bg-[#1F1535] dark:hover:bg-[#2A1C47] dark:text-zinc-200 border border-slate-300 dark:border-[#2D1B4E]';

          return (
            <div key={step.stepNumber} className="relative">
              <div
                className={`border rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${cardClass}`}
              >
                <div className="flex items-start gap-3.5">
                  {/* Indicador Visual do Passo */}
                  <div className="shrink-0 mt-0.5">
                    {isStepCompleted ? (
                      <div className="w-9 h-9 rounded-xl bg-emerald-600/15 dark:bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-xs">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    ) : isNext ? (
                      <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/70 flex items-center justify-center text-amber-600 dark:text-amber-300 shadow-sm">
                        <Sparkles className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-xl bg-slate-200 dark:bg-[#1F1535] border border-slate-300 dark:border-[#2D1B4E] flex items-center justify-center text-xs font-bold text-slate-600 dark:text-zinc-400">
                        #{step.stepNumber}
                      </div>
                    )}
                  </div>

                  {/* Textos da Etapa */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold text-purple-700 dark:text-purple-300">
                        Etapa #{step.stepNumber}
                      </span>
                      <span className="text-[10px] text-slate-600 dark:text-zinc-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{step.hours}h</span>
                      </span>

                      {isStepCompleted ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Etapa Concluída</span>
                        </span>
                      ) : isNext ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/50 border border-amber-500/40 px-2 py-0.5 rounded-md">
                          <Sparkles className="w-3 h-3" />
                          <span>Próximo Passo Recomendado</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600 dark:text-zinc-400 bg-slate-200/80 dark:bg-[#171126] border border-slate-300 dark:border-[#2D1B4E] px-2 py-0.5 rounded-md">
                          <Lock className="w-2.5 h-2.5" />
                          <span>Pendente na Sequência</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-100/70 dark:bg-purple-950/50 border border-purple-300/60 dark:border-purple-500/30 px-2 py-0.5 rounded-md">
                        <Award className="w-2.5 h-2.5 text-amber-500 dark:text-amber-300" />
                        <span>{competencyBadge}</span>
                      </span>

                      {connectedOpportunitiesCount > 0 && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100/70 dark:bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                          <Briefcase className="w-2.5 h-2.5" />
                          <span>
                            {connectedOpportunitiesCount}{' '}
                            {connectedOpportunitiesCount === 1 ? 'vaga RMC' : 'vagas RMC'}
                          </span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>

                    {step.subtitle && (
                      <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium">
                        {step.subtitle}
                      </p>
                    )}

                    <p className="text-xs text-slate-700 dark:text-zinc-300/90 leading-relaxed pt-0.5">
                      {step.description}
                    </p>

                    {/* Foco Prático, Evidência Esperada & Critério de Evolução */}
                    <div className="mt-2.5 pt-2.5 border-t border-slate-200/80 dark:border-[#2D1B4E]/70 grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                      <div className="rounded-xl bg-white/80 dark:bg-[#160F28] border border-slate-200/80 dark:border-[#2D1B4E]/80 p-2.5 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-1">
                          <Compass className="w-3 h-3" />
                          <span>Cenário &amp; Aplicação Prática</span>
                        </div>
                        <p className="text-[11px] text-slate-700 dark:text-zinc-300 leading-relaxed line-clamp-3">
                          {practicalFocus}
                        </p>
                      </div>

                      <div className="rounded-xl bg-white/80 dark:bg-[#160F28] border border-slate-200/80 dark:border-[#2D1B4E]/80 p-2.5 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          <span>Competência &amp; Evidência Esperada</span>
                        </div>
                        <p className="text-[11px] text-slate-700 dark:text-zinc-300 leading-relaxed line-clamp-3">
                          {expectedDeliverable}
                        </p>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-600 dark:text-zinc-400 pt-1">
                      <strong className="text-slate-800 dark:text-zinc-200">Critério de evolução:</strong>{' '}
                      {evolutionCriteria}
                    </p>
                  </div>
                </div>

                {/* Ação da Etapa */}
                <div className="shrink-0 flex flex-wrap items-center gap-2 self-end md:self-center">
                  {videos.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedVideosStep(isVideosOpen ? null : step.stepNumber)
                      }
                      aria-expanded={isVideosOpen}
                      className={`flex items-center gap-1.5 font-bold px-3 py-2 rounded-xl text-xs border transition-all cursor-pointer ${
                        isVideosOpen
                          ? 'bg-purple-600/20 text-purple-700 dark:text-purple-200 border-purple-500/50'
                          : 'bg-white dark:bg-[#171126] text-slate-700 dark:text-zinc-200 border-slate-300 dark:border-[#2D1B4E] hover:border-purple-500/40'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5 text-purple-500 dark:text-purple-300" />
                      <span>Vídeos de apoio ({videos.length})</span>
                      {isVideosOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenCourse(step.courseId)}
                    className={`flex items-center gap-2 font-bold px-4 py-2 rounded-xl text-xs transition-all transform hover:scale-[1.02] cursor-pointer ${buttonClass}`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{buttonLabel}</span>
                  </button>
                </div>
              </div>

              {/* Vídeos de Apoio da Etapa (expansão sob demanda) */}
              {videos.length > 0 && isVideosOpen && (
                <div className="mt-2 rounded-2xl bg-white dark:bg-[#120B22] border border-purple-500/30 p-4 space-y-3 animate-fadeIn">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-purple-500 dark:text-purple-300" />
                      <span>Vídeos de Apoio — {step.title}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                      {videos.length} materiais recomendados
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {videos.map((video) => {
                      const videoKey = `${step.stepNumber}-${video.youtubeId}`;
                      const isPlayingHere = activeVideoKey === videoKey;

                      return (
                        <div
                          key={videoKey}
                          className="rounded-xl bg-slate-50 dark:bg-[#191030] border border-slate-200 dark:border-[#2D1B4E] p-3 flex flex-col justify-between gap-2.5"
                        >
                          <div className="space-y-1">
                            {video.badge && (
                              <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-300/60 dark:border-purple-500/30">
                                {video.badge}
                              </span>
                            )}
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                              {video.title}
                            </h4>
                            {video.description && (
                              <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                                {video.description}
                              </p>
                            )}
                          </div>

                          {isPlayingHere ? (
                            <div className="space-y-2">
                              <div className="aspect-video w-full rounded-lg overflow-hidden border border-purple-500/30 bg-black">
                                <iframe
                                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                                  title={video.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                  className="w-full h-full"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => setActiveVideoKey(null)}
                                className="text-[11px] font-semibold text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                              >
                                Fechar player
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/80 dark:border-[#2D1B4E]">
                              <button
                                type="button"
                                onClick={() => setActiveVideoKey(videoKey)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-purple-700 dark:text-purple-300 hover:underline cursor-pointer"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>Assistir aqui</span>
                              </button>
                              <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                              >
                                <span>YouTube</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {!isLast && (
                <div className="flex justify-center my-1.5">
                  <div
                    className={`text-[11px] font-bold flex items-center gap-1 ${
                      isStepCompleted
                        ? 'text-emerald-500/80'
                        : 'text-purple-400/60'
                    }`}
                  >
                    <span>↓</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Conexão com Passaporte de Competências & Vagas da RMC */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#100A1D] border border-slate-300 dark:border-[#2D1B4E] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-500 dark:text-purple-400" />
              <span>Competências &amp; Selos no Passaporte</span>
            </div>
            <Link
              href="/perfil"
              className="text-[11px] font-bold text-purple-600 dark:text-purple-300 hover:underline flex items-center gap-1"
            >
              <span>Ver Passaporte</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {passportBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-purple-100/80 dark:bg-purple-950/60 text-purple-800 dark:text-purple-200 border border-purple-300/70 dark:border-purple-500/30"
              >
                <Award className="w-3 h-3 text-amber-500 dark:text-amber-300 shrink-0" />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#100A1D] border border-slate-300 dark:border-[#2D1B4E] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              <span>
                Vagas Conectadas na RMC ({matchingOpportunities.length})
              </span>
            </div>
            <Link
              href="/vagas"
              className="text-[11px] font-bold text-emerald-600 dark:text-emerald-300 hover:underline flex items-center gap-1"
            >
              <span>Ver no Mapa</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {matchingOpportunities.length > 0 ? (
            <div className="space-y-2">
              {matchingOpportunities.slice(0, 2).map((opp) => (
                <Link
                  key={opp.id}
                  href="/vagas"
                  className="block p-2.5 rounded-xl bg-white dark:bg-[#171126] border border-slate-200 dark:border-[#2D1B4E]/80 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {opp.title}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                      {opp.salary}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-zinc-400 flex items-center gap-2 mt-0.5 truncate">
                    <span>{opp.company}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="w-3 h-3 text-rose-400" />
                      {opp.neighborhood}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-600 dark:text-zinc-400">
              Esta trilha prepara você para oportunidades em {track.category} em Curitiba e RMC.
            </p>
          )}
        </div>
      </div>

      {/* Box de Selo Final e Premiação Oficial */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-[#171126] border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 border border-amber-500/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Selo Oficial de Especialista
            </div>
            <div className="text-xs text-amber-700 dark:text-amber-300 font-bold">
              {track.badgeReward}
            </div>
            <div className="text-[11px] text-slate-600 dark:text-zinc-400 mt-0.5">
              {isCompleted
                ? `Parabéns! Você concluiu todas as ${steps.length} etapas e desbloqueou este selo.`
                : `Conclua todas as ${steps.length} etapas desta trilha para emitir o selo e enriquecer seu currículo no SkillHub.`}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const targetStep = nextStep?.step || steps[0]?.step;
            if (targetStep) {
              onOpenCourse(targetStep.courseId);
            }
          }}
          className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 bg-[#2D164E] hover:bg-[#3D1E68] border border-purple-500/40 text-purple-100 hover:text-white font-bold px-4 py-2 rounded-xl text-xs transition-all cursor-pointer"
        >
          <span>
            {isCompleted
              ? 'Revisar Trilha'
              : nextStep
              ? `Ir para Etapa #${nextStep.step.stepNumber}`
              : 'Começar Trilha Agora'}
          </span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
