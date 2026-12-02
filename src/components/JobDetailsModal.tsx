'use client';

import React, { useState } from 'react';
import { JobVacancy } from '@/types';
import { useApp } from '@/context/AppContext';
import {
  X,
  Building2,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  Briefcase,
  Target,
  Layers,
  Compass,
  HeartHandshake,
} from 'lucide-react';
import {
  JobDetailsTab,
  getCompanyProfile,
  getCuritibaMapLocationData,
  getRecommendedCourses,
} from '@/components/jobs/jobDetailsHelpers';
import JobDetailsSections from '@/components/jobs/JobDetailsSections';

interface JobDetailsModalProps {
  isOpen: boolean;
  vaga: JobVacancy | null;
  distanceKm: number;
  adherencePercent: number;
  onClose: () => void;
  onApply: (vaga: JobVacancy) => void;
}

export default function JobDetailsModal({
  isOpen,
  vaga,
  distanceKm,
  adherencePercent,
  onClose,
  onApply
}: JobDetailsModalProps) {
  const { student, badges } = useApp();
  const [activeTab, setActiveTab] = useState<JobDetailsTab>('TODAS');

  if (!isOpen || !vaga) return null;

  const company = getCompanyProfile(vaga);
  const locationData = getCuritibaMapLocationData(vaga.bairro, student?.endereco?.bairro || 'CIC');

  const userBadgeIds = student.badgesEarned.map((b) => b.badgeId);
  const matchingBadgesCount = vaga.badgesRequeridas.filter((req) =>
    userBadgeIds.some((ub) => req.includes(ub.replace('badge-', '')) || ub.includes(req.replace('badge-', '')))
  ).length;

  const recommendedCourses = getRecommendedCourses(vaga);

  const formattedSalary = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(vaga.remuneracao);

  const cargaSemanal = vaga.cargaSemanal || (vaga.cargaHorariaDiaria === 4 ? '20h/semanais' : '30h/semanais');

  return (
    /* ===================================================== */
    /* 1. CONTAINER PAI (WRAPPER DA PÁGINA "VER MAIS")       */
    /* Espaçamento compacto: gap: 16px; padding: 24px 16px;  */
    /* ===================================================== */
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        width: '100%',
        minHeight: '100vh',
        padding: '24px 16px',
        overflowY: 'auto',
        alignItems: 'center'
      }}
      onClick={onClose}
    >
      {/* ===================================================== */}
      {/* CONTAINER DO CARTÃO CENTRALIZADO (TEMA ESCURO)        */ }
      {/* Padding reduzido para 18px a 20px, gap de 12px a 16px */}
      {/* ===================================================== */}
      <div
        className="w-full max-w-[820px] mx-auto bg-[#110E1B] border border-purple-500/30 rounded-2xl sm:rounded-3xl shadow-2xl relative"
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '820px',
          boxSizing: 'border-box',
          margin: '0 auto',
          marginBottom: '16px',
          padding: '18px sm:padding: 20px',
          height: 'auto',
          maxHeight: 'none'
        }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="job-details-title"
      >
        {/* ===================================================== */}
        {/* BLOCO DE TOPO / CABEÇALHO DO CARD (COMPACTO)          */}
        {/* ===================================================== */}
        <div
          className="bg-[#160F28] border border-[#2D1B4E] rounded-xl sm:rounded-2xl relative p-4 sm:p-5"
          style={{
            display: 'block',
            width: '100%',
            boxSizing: 'border-box',
            marginBottom: '14px',
            height: 'auto',
            maxHeight: 'none'
          }}
        >
          {/* Botão Fechar */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-white bg-[#0F0C1D] hover:bg-purple-950/60 rounded-lg border border-[#2D1B4E] transition-all cursor-pointer shadow-sm"
            aria-label="Fechar detalhes da vaga"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Badges de Topo Compactos (12px / text-xs) */}
          <div className="flex flex-wrap items-center gap-1.5 pr-10 mb-2.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-bold bg-purple-950/90 text-purple-200 border border-purple-500/40">
              <Sparkles className="w-3 h-3 text-purple-300" />
              <span>✨ {adherencePercent}% de Compatibilidade IA</span>
            </span>

            <span className="px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-bold bg-[#110E1B] text-purple-300 border border-purple-500/30">
              {vaga.tipoVaga}
            </span>

            {vaga.origemIA && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-medium bg-[#110E1B] text-zinc-300 border border-[#2D1B4E]">
                {vaga.origemIA}
              </span>
            )}

            <span className="px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
              📍 Curitiba &amp; RMC
            </span>
          </div>

          {/* TÍTULO PRINCIPAL (H1: 18px a 20px / text-lg a text-xl) */}
          <h1
            id="job-details-title"
            className="text-lg sm:text-xl font-bold text-white tracking-tight"
            style={{
              display: 'block',
              fontSize: '20px',
              marginBottom: '10px',
              lineHeight: 1.4,
              width: '100%',
              wordBreak: 'normal',
              whiteSpace: 'normal'
            }}
          >
            {vaga.titulo}
          </h1>

          {/* Empresa, CNPJ e Bairro (12px a 13px / text-xs a text-sm) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-zinc-300 mb-3.5">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <Building2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>{vaga.empresaNome}</span>
              {vaga.empresaValidadaCnpj ? (
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  CNPJ Verificado
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] text-purple-300 font-medium bg-purple-950/50 px-2 py-0.5 rounded border border-purple-500/20">
                  Empresa Parceira
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-zinc-300">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>{vaga.bairro}, {vaga.cidade}</span>
              <span className="text-purple-300 font-bold bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30 text-[11px]">
                A {distanceKm.toFixed(1)} km ({student?.endereco?.bairro || 'CIC'})
              </span>
            </div>
          </div>

          {/* Salário & Carga Horária Compactos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 sm:p-3.5 bg-[#0F0C1D] border border-purple-500/20 rounded-xl">
            <div>
              <span className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider block mb-0.5">
                Bolsa / Salário Registrado
              </span>
              <div className="text-lg sm:text-xl font-black text-emerald-400">
                {formattedSalary}
              </div>
              <span className="text-[11px] text-zinc-400 mt-0.5 block">
                Direitos trabalhistas e FGTS assegurados
              </span>
            </div>

            <div>
              <span className="text-zinc-400 text-[11px] uppercase font-bold tracking-wider block mb-0.5">
                Carga Horária &amp; Horário
              </span>
              <div className="text-xs sm:text-sm font-bold text-zinc-100 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <span>{cargaSemanal} ({vaga.horario})</span>
              </div>
              <span className="text-[11px] text-zinc-400 mt-0.5 block">
                Compatível com turno escolar e transporte URBS
              </span>
            </div>
          </div>

          {/* Abas de Navegação Compactas */}
          <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-[#2D1B4E] pt-3 w-full">
            {([
              { id: 'TODAS', label: 'Visão Completa', icon: Layers },
              { id: 'LOCALIZACAO', label: '1. Mapa & Transporte', icon: Compass },
              { id: 'EMPRESA', label: '2. Sobre a Empresa', icon: Building2 },
              { id: 'ATIVIDADES', label: '3. Atividades & Rotinas', icon: Briefcase },
              { id: 'REQUISITOS', label: '4. Requisitos', icon: Target },
              { id: 'BENEFICIOS', label: '5. Benefícios', icon: HeartHandshake }
            ] as const).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-900/40 ring-1 ring-purple-400'
                      : 'bg-[#110E1B] text-zinc-400 hover:text-white hover:bg-[#1A122E] border border-purple-500/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <JobDetailsSections
          activeTab={activeTab}
          vaga={vaga}
          distanceKm={distanceKm}
          adherencePercent={adherencePercent}
          formattedSalary={formattedSalary}
          cargaSemanal={cargaSemanal}
          company={company}
          locationData={locationData}
          student={student}
          userBadgeIds={userBadgeIds}
          matchingBadgesCount={matchingBadgesCount}
          badges={badges}
          recommendedCourses={recommendedCourses}
        />

        {/* ===================================================== */}
        {/* BLOCO DE RODAPÉ / AÇÕES (COMPACTO)                    */}
        {/* ===================================================== */}
        <div
          className="bg-[#160F28] border border-[#2D1B4E] rounded-xl sm:rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 sm:p-4"
          style={{
            display: 'flex',
            width: '100%',
            boxSizing: 'border-box',
            marginBottom: '0',
            height: 'auto',
            maxHeight: 'none'
          }}
        >
          <div className="text-xs text-zinc-300 flex items-center gap-1.5 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
            <span>
              <strong>{vaga.candidatosInscritos} candidaturas registradas</strong> via SkillHub
            </span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-5 py-2 rounded-xl bg-[#0F0C1D] border border-[#2D1B4E] hover:border-purple-500/50 text-zinc-300 hover:text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Voltar ao Painel
            </button>

            {vaga.jaCandidatou ? (
              <span className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-purple-950/80 text-purple-300 border border-purple-500/40 text-xs font-bold shadow-sm">
                <Check className="w-3.5 h-3.5 text-purple-400" />
                <span>Candidatura Enviada</span>
              </span>
            ) : (
              <button
                onClick={() => {
                  onClose();
                  onApply(vaga);
                }}
                className="w-1/2 sm:w-auto px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold text-xs shadow-md shadow-purple-950/50 flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>Quero me Candidatar</span>
                <ArrowRight className="w-3.5 h-3.5 text-purple-200" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

