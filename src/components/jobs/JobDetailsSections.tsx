'use client';

import React from 'react';
import { Badge, JobVacancy, Student } from '@/types';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  Check,
  CheckCheck,
  CheckCircle2,
  Clock,
  Compass,
  DollarSign,
  FileText,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Navigation,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
  Users2,
  Utensils,
} from 'lucide-react';
import {
  JobDetailsTab,
  getCompanyProfile,
  getCuritibaMapLocationData,
  getRecommendedCourses,
} from '@/components/jobs/jobDetailsHelpers';

export interface JobDetailsSectionsProps {
  activeTab: JobDetailsTab;
  vaga: JobVacancy;
  distanceKm: number;
  adherencePercent: number;
  formattedSalary: string;
  cargaSemanal: string;
  company: ReturnType<typeof getCompanyProfile>;
  locationData: ReturnType<typeof getCuritibaMapLocationData>;
  student: Student;
  userBadgeIds: string[];
  matchingBadgesCount: number;
  badges: Badge[];
  recommendedCourses: ReturnType<typeof getRecommendedCourses>;
}

export default function JobDetailsSections({
  activeTab,
  vaga,
  distanceKm,
  adherencePercent,
  formattedSalary,
  cargaSemanal,
  company,
  locationData,
  student,
  userBadgeIds,
  matchingBadgesCount,
  badges,
  recommendedCourses,
}: JobDetailsSectionsProps) {
  return (
    <>
        {/* ===================================================== */}
        {/* BLOCO 1: 📍 LOCALIZAÇÃO, MAPA & TRANSPORTE RMC       */}
        {/* Organizado em Grid de 2 colunas nos displays maiores  */}
        {/* ===================================================== */}
        {(activeTab === 'TODAS' || activeTab === 'LOCALIZACAO') && (
          <div
            className="bg-[#140E24] border border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5"
            style={{
              display: 'block',
              width: '100%',
              boxSizing: 'border-box',
              marginBottom: '14px',
              height: 'auto',
              maxHeight: 'none'
            }}
          >
            {/* Título de Seção (H2: 18px a 20px) */}
            <h2
              className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5 border-b border-[#2D1B4E] pb-2.5"
              style={{
                display: 'block',
                fontSize: '18px',
                marginBottom: '10px',
                lineHeight: 1.4
              }}
            >
              <Compass className="w-4 h-4 text-purple-400 inline-block align-middle mr-1.5" />
              1. Localização, Mobilidade Urbana &amp; Mapa de Curitiba
            </h2>

            {/* Parágrafo do corpo (14px a 15px) */}
            <p
              className="text-sm text-zinc-300"
              style={{
                display: 'block',
                fontSize: '14px',
                marginBottom: '12px',
                lineHeight: 1.6
              }}
            >
              {locationData.descricao}
            </p>

            {/* Grid de Métricas de Trajeto (3 colunas compactas) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3.5">
              <div className="bg-[#0F0C1D] border border-purple-500/20 rounded-xl p-3">
                <span className="text-[11px] uppercase font-bold text-zinc-400 flex items-center gap-1 mb-0.5">
                  <Route className="w-3 h-3 text-purple-400" />
                  Distância
                </span>
                <p className="text-base font-black text-white" style={{ display: 'block', marginBottom: '2px', lineHeight: 1.3 }}>
                  {distanceKm.toFixed(1)} km
                </p>
                <span className="text-[11px] text-zinc-400 block">
                  Partindo de {student?.endereco?.bairro || 'CIC'}
                </span>
              </div>

              <div className="bg-[#0F0C1D] border border-purple-500/20 rounded-xl p-3">
                <span className="text-[11px] uppercase font-bold text-zinc-400 flex items-center gap-1 mb-0.5">
                  <Clock className="w-3 h-3 text-purple-400" />
                  Tempo de Trajeto
                </span>
                <p className="text-base font-black text-white" style={{ display: 'block', marginBottom: '2px', lineHeight: 1.3 }}>
                  ~{locationData.tempoEstimadoMinutos} min
                </p>
                <span className="text-[11px] text-zinc-400 block">
                  Via rede integrada URBS
                </span>
              </div>

              <div className="bg-[#0F0C1D] border border-purple-500/20 rounded-xl p-3">
                <span className="text-[11px] uppercase font-bold text-zinc-400 flex items-center gap-1 mb-0.5">
                  <Bus className="w-3 h-3 text-purple-400" />
                  Bilhetagem
                </span>
                <p className="text-xs font-bold text-white pt-0.5" style={{ display: 'block', marginBottom: '2px', lineHeight: 1.3 }}>
                  {locationData.tipoTarifa}
                </p>
                <span className="text-[11px] text-emerald-400 font-semibold block">
                  100% Coberto por Vale-Transporte
                </span>
              </div>
            </div>

            {/* Grid de 2 colunas para Linhas/Terminais e Pontos de Referência */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-[#2D1B4E]">
              {/* Coluna 1: Terminais & Linhas */}
              <div className="bg-[#0F0C1D] border border-[#2D1B4E] rounded-xl p-3 space-y-2">
                <span className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
                  Terminais &amp; Linhas de Ônibus:
                </span>
                <div className="space-y-1 text-xs text-zinc-300">
                  <span className="text-[11px] font-semibold text-zinc-400 block">Terminais:</span>
                  <p className="text-zinc-200" style={{ display: 'block', marginBottom: '4px', lineHeight: 1.4, fontSize: '13px' }}>
                    {locationData.terminaisProximos.join(' • ')}
                  </p>

                  <span className="text-[11px] font-semibold text-zinc-400 block pt-1">Linhas Principais:</span>
                  <ul className="space-y-1">
                    {locationData.linhasOnibus.slice(0, 3).map((l, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-[12px] text-zinc-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Coluna 2: Pontos de Referência */}
              <div className="bg-[#0F0C1D] border border-[#2D1B4E] rounded-xl p-3 space-y-2">
                <span className="text-xs font-bold text-purple-300 uppercase tracking-wider block">
                  Pontos de Referência no Bairro:
                </span>
                <ul className="space-y-1.5 text-[12px] text-zinc-300">
                  {locationData.pontosInteresse.slice(0, 4).map((p, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 bg-[#140E24] border border-purple-500/10 rounded-lg p-1.5">
                      <CheckCheck className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* BLOCO 2: 🏢 SOBRE A EMPRESA CONTRATANTE               */}
        {/* ===================================================== */}
        {(activeTab === 'TODAS' || activeTab === 'EMPRESA') && (
          <div
            className="bg-[#140E24] border border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5"
            style={{
              display: 'block',
              width: '100%',
              boxSizing: 'border-box',
              marginBottom: '14px',
              height: 'auto',
              maxHeight: 'none'
            }}
          >
            <h2
              className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5 border-b border-[#2D1B4E] pb-2.5"
              style={{
                display: 'block',
                fontSize: '18px',
                marginBottom: '10px',
                lineHeight: 1.4
              }}
            >
              <Building2 className="w-4 h-4 text-purple-400 inline-block align-middle mr-1.5" />
              2. Perfil Institucional da Empresa &amp; Polo de Trabalho
            </h2>

            <p
              className="text-sm text-zinc-300"
              style={{
                display: 'block',
                fontSize: '14px',
                marginBottom: '12px',
                lineHeight: 1.6
              }}
            >
              {company.descricao}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3 pt-1">
              <div className="bg-[#0F0C1D] border border-purple-500/20 rounded-xl p-3">
                <span className="text-[11px] uppercase font-bold text-zinc-400 flex items-center gap-1 mb-0.5">
                  <Users2 className="w-3 h-3 text-purple-400" />
                  Porte
                </span>
                <p className="font-semibold text-zinc-100 text-xs sm:text-sm" style={{ display: 'block', marginBottom: '0', lineHeight: 1.4 }}>
                  {company.porte}
                </p>
              </div>

              <div className="bg-[#0F0C1D] border border-purple-500/20 rounded-xl p-3">
                <span className="text-[11px] uppercase font-bold text-zinc-400 flex items-center gap-1 mb-0.5">
                  <Briefcase className="w-3 h-3 text-purple-400" />
                  Setor
                </span>
                <p className="font-semibold text-zinc-100 text-xs sm:text-sm" style={{ display: 'block', marginBottom: '0', lineHeight: 1.4 }}>
                  {company.setor}
                </p>
              </div>

              <div className="bg-[#0F0C1D] border border-purple-500/20 rounded-xl p-3">
                <span className="text-[11px] uppercase font-bold text-zinc-400 flex items-center gap-1 mb-0.5">
                  <MapPin className="w-3 h-3 text-rose-400" />
                  Polo
                </span>
                <p className="font-semibold text-zinc-100 text-xs sm:text-sm" style={{ display: 'block', marginBottom: '0', lineHeight: 1.4 }}>
                  {company.polo}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Conformidade Legal:</strong> Vaga registrada conforme Lei 10.097/00 (Jovem Aprendiz) e Lei 11.788/08 (Estágio).
              </span>
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* BLOCO 3: 📋 ATIVIDADES & ROTINAS PRÁTICAS             */}
        {/* ===================================================== */}
        {(activeTab === 'TODAS' || activeTab === 'ATIVIDADES') && (
          <div
            className="bg-[#140E24] border border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5"
            style={{
              display: 'block',
              width: '100%',
              boxSizing: 'border-box',
              marginBottom: '14px',
              height: 'auto',
              maxHeight: 'none'
            }}
          >
            <h2
              className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5 border-b border-[#2D1B4E] pb-2.5"
              style={{
                display: 'block',
                fontSize: '18px',
                marginBottom: '10px',
                lineHeight: 1.4
              }}
            >
              <Briefcase className="w-4 h-4 text-purple-400 inline-block align-middle mr-1.5" />
              3. Atividades &amp; Responsabilidades Práticas
            </h2>

            <p
              className="text-sm text-zinc-300"
              style={{
                display: 'block',
                fontSize: '14px',
                marginBottom: '12px',
                lineHeight: 1.6
              }}
            >
              {vaga.descricao}
            </p>

            <div className="pt-1 space-y-2">
              <span className="text-xs font-bold text-purple-300 uppercase tracking-wider block mb-2">
                Rotinas Desenvolvidas no Dia a Dia:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-start gap-2 bg-[#0F0C1D] border border-purple-500/20 rounded-lg p-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-zinc-200" style={{ lineHeight: 1.5 }}>
                    <strong className="text-white">Atendimento:</strong> Apoio corporativo, triagem de solicitações e e-mails.
                  </span>
                </div>

                <div className="flex items-start gap-2 bg-[#0F0C1D] border border-purple-500/20 rounded-lg p-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-zinc-200" style={{ lineHeight: 1.5 }}>
                    <strong className="text-white">Arquivos Digitais:</strong> Organização em Google Drive e Microsoft OneDrive.
                  </span>
                </div>

                <div className="flex items-start gap-2 bg-[#0F0C1D] border border-purple-500/20 rounded-lg p-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-zinc-200" style={{ lineHeight: 1.5 }}>
                    <strong className="text-white">Sistemas ERP:</strong> Alimentação de cadastros com tutoria contínua.
                  </span>
                </div>

                <div className="flex items-start gap-2 bg-[#0F0C1D] border border-purple-500/20 rounded-lg p-2.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-zinc-200" style={{ lineHeight: 1.5 }}>
                    <strong className="text-white">Ética &amp; LGPD:</strong> Zelo por sigilo de informações corporativas.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* BLOCO 4: 🎯 REQUISITOS, COMPETÊNCIAS & CURSOS         */}
        {/* ===================================================== */}
        {(activeTab === 'TODAS' || activeTab === 'REQUISITOS') && (
          <div
            className="bg-[#140E24] border border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5"
            style={{
              display: 'block',
              width: '100%',
              boxSizing: 'border-box',
              marginBottom: '14px',
              height: 'auto',
              maxHeight: 'none'
            }}
          >
            <div className="flex items-center justify-between border-b border-[#2D1B4E] pb-2.5 mb-3">
              <h2
                className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5"
                style={{
                  display: 'block',
                  fontSize: '18px',
                  marginBottom: '0',
                  lineHeight: 1.4
                }}
              >
                <Target className="w-4 h-4 text-purple-400 inline-block align-middle mr-1.5" />
                4. Requisitos, Selos de Competência &amp; Cursos SkillHub
              </h2>
              <span className="text-[11px] font-bold text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30">
                {matchingBadgesCount}/{vaga.badgesRequeridas.length} compatíveis
              </span>
            </div>

            <p
              className="text-sm text-zinc-300"
              style={{
                display: 'block',
                fontSize: '14px',
                marginBottom: '10px',
                lineHeight: 1.5
              }}
            >
              Critérios de elegibilidade e perfil comportamental valorizados pelo time de seleção:
            </p>

            <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-200 mb-4">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span style={{ lineHeight: 1.5 }}>
                  <strong className="text-white">Escolaridade:</strong> Ensino Médio, Técnico ou Superior com matrícula ativa.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 shrink-0" />
                <span style={{ lineHeight: 1.5 }}>
                  <strong className="text-white">Postura:</strong> Pontualidade, comunicação respeitosa e vontade de aprender.
                </span>
              </li>
            </ul>

            {/* Badges Requeridas */}
            <div className="pt-2.5 border-t border-[#2D1B4E] mb-3.5">
              <span className="text-[11px] font-bold text-zinc-400 block mb-2 uppercase tracking-wider">
                Microcertificações e Selos Requeridos:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {vaga.badgesRequeridas.map((bId) => {
                  const hasBadge = userBadgeIds.some(
                    (ub) => bId.includes(ub.replace('badge-', '')) || ub.includes(bId.replace('badge-', ''))
                  );
                  const badgeObj = badges.find(
                    (b) => b.id.includes(bId.replace('badge-', '')) || bId.includes(b.id.replace('badge-', ''))
                  );
                  const label = badgeObj ? badgeObj.title : bId.replace('badge-', '').replaceAll('-', ' ');

                  return (
                    <div
                      key={bId}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition-all ${
                        hasBadge
                          ? 'bg-purple-950/80 border-purple-500/50 text-purple-200'
                          : 'bg-[#0F0C1D] border-[#2D1B4E] text-zinc-400'
                      }`}
                    >
                      {hasBadge ? (
                        <Check className="w-3.5 h-3.5 text-purple-400" />
                      ) : (
                        <span className="w-3 h-3 rounded-full border border-zinc-600" />
                      )}
                      <span>{label}</span>
                      {hasBadge && (
                        <span className="text-[10px] bg-purple-900/80 text-purple-200 px-1 py-0.2 rounded font-semibold">
                          Validado
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cursos Recomendados */}
            <div className="pt-2.5 border-t border-[#2D1B4E]">
              <span className="text-xs font-bold text-purple-300 block mb-2 uppercase tracking-wider flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                Cursos Recomendados do Catálogo:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {recommendedCourses.map((c) => (
                  <div
                    key={c.id}
                    className="bg-[#0F0C1D] border border-purple-500/20 rounded-lg p-3 flex flex-col justify-between space-y-1.5"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                        {c.category}
                      </span>
                      <h4 className="text-xs font-bold text-white mt-0.5 leading-snug">
                        {c.title}
                      </h4>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-purple-300 pt-1.5 border-t border-[#2D1B4E]">
                      <span>{c.hours}</span>
                      <span className="text-emerald-400 font-bold">Gratuito</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* BLOCO 5: 🎁 PACOTE DE BENEFÍCIOS                      */}
        {/* ===================================================== */}
        {(activeTab === 'TODAS' || activeTab === 'BENEFICIOS') && (
          <div
            className="bg-[#140E24] border border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5"
            style={{
              display: 'block',
              width: '100%',
              boxSizing: 'border-box',
              marginBottom: '14px',
              height: 'auto',
              maxHeight: 'none'
            }}
          >
            <h2
              className="text-base sm:text-lg font-bold text-white flex items-center gap-1.5 border-b border-[#2D1B4E] pb-2.5"
              style={{
                display: 'block',
                fontSize: '18px',
                marginBottom: '10px',
                lineHeight: 1.4
              }}
            >
              <HeartHandshake className="w-4 h-4 text-purple-400 inline-block align-middle mr-1.5" />
              5. Pacote de Benefícios &amp; Apoio ao Estudante
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
              <div className="flex items-start gap-2.5 p-3 bg-[#0F0C1D] border border-purple-500/20 rounded-xl text-zinc-200">
                <Bus className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold text-xs sm:text-sm">Vale-Transporte Integral</strong>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Recarga mensal URBS/Metrocard garantida por lei.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-[#0F0C1D] border border-purple-500/20 rounded-xl text-zinc-200">
                <Utensils className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold text-xs sm:text-sm">Vale-Alimentação / Refeição</strong>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Refeitório estruturado ou cartão alimentação.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-[#0F0C1D] border border-purple-500/20 rounded-xl text-zinc-200">
                <HeartPulse className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold text-xs sm:text-sm">Seguro de Vida Coletivo</strong>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Apólice com cobertura 24h para o estudante.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 bg-[#0F0C1D] border border-purple-500/20 rounded-xl text-zinc-200">
                <BookOpen className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold text-xs sm:text-sm">Tutoria &amp; Mentoria</strong>
                  <p className="text-[11px] text-zinc-400 mt-0.5">Acompanhamento contínuo de gestores experientes.</p>
                </div>
              </div>
            </div>

            {vaga.beneficios && vaga.beneficios.length > 0 && (
              <div className="pt-2.5 border-t border-[#2D1B4E] space-y-1.5">
                <span className="text-[11px] font-bold text-zinc-400 block uppercase tracking-wider">
                  Diferenciais oferecidos por esta filial:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {vaga.beneficios.map((b, i) => (
                    <span
                      key={i}
                      className="bg-purple-950/60 text-purple-200 border border-purple-500/30 text-[11px] px-2.5 py-0.5 rounded-md font-medium"
                    >
                      ✓ {b}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
    </>
  );
}
