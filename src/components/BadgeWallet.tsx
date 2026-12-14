'use client';

import React, { useMemo, useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  BadgeEligibilityStatus,
  evaluateWalletBadges,
} from '@/domain/badgeEligibility';
import { COURSE_CATALOG_REF } from '@/application/courseCatalogAdapter';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Eye,
  EyeOff,
  FileText,
  HeartPulse,
  Lock,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

export default function BadgeWallet() {
  const { student, badges, quizResults, completedModules, setCurrentView, openCourse } =
    useApp();
  const [selectedBadgeStatus, setSelectedBadgeStatus] =
    useState<BadgeEligibilityStatus | null>(null);
  const [showSensitiveData, setShowSensitiveData] = useState<boolean>(false);

  const badgeStatuses = useMemo(
    () =>
      evaluateWalletBadges(badges, {
        student,
        quizResults,
        completedModules,
        catalog: COURSE_CATALOG_REF,
      }),
    [badges, student, quizResults, completedModules]
  );

  const unlockedCount = useMemo(
    () => badgeStatuses.filter((status) => status.isUnlocked).length,
    [badgeStatuses]
  );

  const getIcon = (iconName: string, isEarned: boolean) => {
    const colorClass = isEarned ? 'text-white' : 'text-slate-500 dark:text-zinc-400';
    switch (iconName) {
      case 'Scale':
        return <Scale className={`w-5 h-5 ${colorClass}`} />;
      case 'DollarSign':
        return <DollarSign className={`w-5 h-5 ${colorClass}`} />;
      case 'HeartPulse':
        return <HeartPulse className={`w-5 h-5 ${colorClass}`} />;
      case 'Briefcase':
        return <Briefcase className={`w-5 h-5 ${colorClass}`} />;
      default:
        return <FileText className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  const initials = student.nome
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="space-y-6 max-w-6xl w-full mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-white dark:bg-gradient-to-r dark:from-[#1A1033] dark:via-[#110E1B] dark:to-[#13172B] border border-slate-200 dark:border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-xl">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-xs uppercase tracking-wider">
              <Award className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Carteira Digital de Competências &amp; Perfil do Candidato</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Minhas Badges Conquistadas &amp; Perfil LGPD
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Selos digitais verificáveis liberados apenas após a conclusão dos cursos e aprovação mínima de 70% na avaliação final.
            </p>
          </div>

          <div className="w-full lg:w-auto bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-500/40 rounded-2xl px-5 py-4 text-center shrink-0 flex flex-row lg:flex-col items-center justify-between lg:justify-center gap-2 min-w-[170px]">
            <div className="text-2xl sm:text-3xl font-black text-purple-700 dark:text-white">
              {unlockedCount} / {badges.length}
            </div>
            <div className="text-xs text-purple-800 dark:text-purple-200 font-bold">
              Badges Conquistadas
            </div>
          </div>
        </div>
      </div>

      {/* Student Profile Card with LGPD Privacy Controls */}
      <div className="bg-white dark:bg-[#110E1B] border border-slate-200 dark:border-[#2D1B4E]/80 rounded-3xl p-5 sm:p-7 shadow-sm dark:shadow-xl space-y-5">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-5 pb-5 border-b border-slate-200 dark:border-[#2D1B4E]/60">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white text-lg sm:text-xl font-black shadow-lg shadow-purple-600/25 shrink-0">
              {initials}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {student.nome}
                </h2>
                <span className="bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  Conta Validada
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium">
                {student.escolaridade} • Turno {student.turnoEscola}
              </p>
              <div className="text-xs text-purple-700 dark:text-purple-300 font-semibold inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 shrink-0" />
                <span>Bairro {student.endereco.bairro} — Curitiba/PR</span>
              </div>
            </div>
          </div>

          {/* Privacy Toggle Simulator */}
          <div className="w-full lg:w-auto lg:min-w-[340px] bg-slate-50 dark:bg-[#171126] border border-slate-200 dark:border-[#2D1B4E] p-4 rounded-2xl text-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-slate-700 dark:text-zinc-200 font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Máscara LGPD (Visão do Recrutador)</span>
              </span>
              <button
                type="button"
                onClick={() => setShowSensitiveData(!showSensitiveData)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/80 dark:hover:bg-purple-900/80 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/40 font-bold text-[11px] transition-colors cursor-pointer"
              >
                {showSensitiveData ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showSensitiveData ? 'Ocultar Dados' : 'Desbloquear Visualização'}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px] font-mono">
              <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#100A1D] border border-slate-200 dark:border-[#2D1B4E] text-slate-600 dark:text-zinc-300">
                CPF:{' '}
                <strong className="text-purple-700 dark:text-purple-300">
                  {showSensitiveData ? student.cpfRaw : student.cpfMasked}
                </strong>
              </div>
              <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#100A1D] border border-slate-200 dark:border-[#2D1B4E] text-slate-600 dark:text-zinc-300">
                Tel:{' '}
                <strong className="text-purple-700 dark:text-purple-300">
                  {showSensitiveData ? student.telefoneRaw : student.telefoneMasked}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Bio / Apresentação Profissional */}
        <div className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed bg-slate-50 dark:bg-[#171126] p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-[#2D1B4E]/80 space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
            Apresentação Profissional
          </div>
          <p>{student.bio}</p>
        </div>
      </div>

      {/* Empty State Delicado para Novos Usuários */}
      {unlockedCount === 0 && (
        <div className="bg-white dark:bg-[#110E1B] border border-dashed border-purple-300 dark:border-purple-500/30 rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-100 dark:bg-purple-950/80 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-700 dark:text-purple-300">
            <Award className="w-7 h-7" />
          </div>

          <div className="max-w-md mx-auto space-y-1.5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Você ainda não conquistou nenhuma badge
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Conclua os módulos e obtenha aprovação mínima de 70% na avaliação de um curso vinculado para desbloquear seus selos oficiais.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setCurrentView('CURSOS_DISPONIVEIS')}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Explorar Cursos Gratuitos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Badges Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-wider">
            Galeria de Selos Oficiais de Competência
          </h2>
          <span className="text-xs text-purple-700 dark:text-purple-300 font-semibold">
            Selos conquistados liberam o certificado digital; selos pendentes exibem o requisito
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {badgeStatuses.map((status) => {
            const {
              badge,
              isUnlocked,
              progressPercentage,
              requiredCourseId,
              requirementDescription,
            } = status;

            if (isUnlocked) {
              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => setSelectedBadgeStatus(status)}
                  className="w-full text-left p-5 rounded-3xl border bg-white dark:bg-[#140E24] border-purple-300 dark:border-purple-500/40 hover:border-purple-500 shadow-sm dark:shadow-lg transition-colors cursor-pointer flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3 w-full">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 bg-gradient-to-br from-purple-600 to-indigo-600 shadow-md shadow-purple-600/25">
                          {getIcon(badge.icon, true)}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block truncate">
                            {badge.category}
                          </span>
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                            {badge.title}
                          </h3>
                        </div>
                      </div>

                      <span className="shrink-0 bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/40 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        Conquistada
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed line-clamp-2">
                      {badge.description}
                    </p>
                  </div>

                  <div className="w-full pt-3 border-t border-slate-200 dark:border-[#2D1B4E]/70 flex items-center justify-between text-xs">
                    <span className="text-slate-600 dark:text-zinc-400 font-medium inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{badge.workloadHours}h de Formação</span>
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Ver Certificado</span>
                    </span>
                  </div>
                </button>
              );
            }

            return (
              <div
                key={badge.id}
                className="w-full text-left p-5 rounded-3xl border bg-slate-50/90 dark:bg-[#110E1B]/85 border-slate-200 dark:border-[#2D1B4E]/70 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3 w-full">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 bg-slate-200 dark:bg-[#1F1535] border border-slate-300 dark:border-[#2D1B4E]">
                        {getIcon(badge.icon, false)}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block truncate">
                          {badge.category}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                          {badge.title}
                        </h3>
                      </div>
                    </div>

                    <span className="shrink-0 bg-slate-200/80 dark:bg-[#1A122C] text-slate-700 dark:text-zinc-300 border border-slate-300 dark:border-[#2D1B4E] text-[10px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      <span>Bloqueado</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                    {badge.description}
                  </p>

                  {/* Progresso e Requisito Explícito para Desbloqueio */}
                  <div className="p-3 rounded-2xl bg-white dark:bg-[#171126] border border-slate-200 dark:border-[#2D1B4E] space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-700 dark:text-zinc-200">
                        Progresso do requisito
                      </span>
                      <span className="font-bold text-purple-700 dark:text-purple-300">
                        {progressPercentage}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 dark:bg-[#0D0818] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-600 rounded-full transition-all"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-snug">
                      {requirementDescription}
                    </p>
                  </div>
                </div>

                <div className="w-full pt-3 border-t border-slate-200 dark:border-[#2D1B4E]/70 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600 dark:text-zinc-400 font-medium inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{badge.workloadHours}h</span>
                  </span>
                  {requiredCourseId ? (
                    <button
                      type="button"
                      onClick={() => openCourse(requiredCourseId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      <span>{progressPercentage > 0 ? 'Continuar Curso' : 'Cumprir Requisito'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <span className="text-slate-500 dark:text-zinc-400 font-semibold flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Requisito pendente</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal / Certificate Viewer (somente para selos com elegibilidade cumprida) */}
      {selectedBadgeStatus && selectedBadgeStatus.isUnlocked && (
        <div
          onClick={() => setSelectedBadgeStatus(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#110E1B] border border-slate-200 dark:border-purple-500/40 rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#2D1B4E] pb-3">
              <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-bold text-xs">
                <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Certificado Digital de Competência</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBadgeStatus(null)}
                className="text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white p-1.5 bg-slate-100 dark:bg-[#171126] rounded-lg transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Certificate Canvas Box */}
            <div className="bg-slate-50 dark:bg-gradient-to-b dark:from-purple-950/60 dark:to-[#0B0714] border-2 border-purple-300 dark:border-purple-500/40 rounded-2xl p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center mx-auto shadow-lg shadow-purple-500/25">
                {getIcon(selectedBadgeStatus.badge.icon, true)}
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-purple-700 dark:text-purple-300 tracking-wider">
                  SkillHub • Curitiba Metropolitana
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {selectedBadgeStatus.badge.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-300 max-w-xs mx-auto leading-relaxed">
                  {selectedBadgeStatus.badge.description}
                </p>
              </div>

              <div className="bg-white dark:bg-[#171126] border border-slate-200 dark:border-[#2D1B4E] p-3.5 rounded-xl text-xs space-y-1.5">
                <div className="text-slate-600 dark:text-zinc-400">
                  Titular: <strong className="text-slate-900 dark:text-white">{student.nome}</strong>
                </div>
                <div className="text-slate-600 dark:text-zinc-400">
                  Carga Horária:{' '}
                  <strong className="text-purple-700 dark:text-purple-300">
                    {selectedBadgeStatus.badge.workloadHours} Horas
                  </strong>
                </div>
                <div className="text-slate-600 dark:text-zinc-400">
                  Aproveitamento:{' '}
                  <strong className="text-emerald-700 dark:text-emerald-300">
                    {selectedBadgeStatus.earnedScore ?? 100}%
                  </strong>
                </div>
                <div className="text-slate-600 dark:text-zinc-400">
                  Código de Validação:{' '}
                  <strong className="text-emerald-700 dark:text-emerald-400 font-mono">
                    {selectedBadgeStatus.verificationCode}
                  </strong>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Credencial verificável com conformidade LGPD</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSelectedBadgeStatus(null)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Concluído
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
