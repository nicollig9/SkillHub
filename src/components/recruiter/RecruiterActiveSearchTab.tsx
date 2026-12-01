'use client';

import React from 'react';
import {
  Award,
  Bus,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  MapPin,
  Search,
  Send,
  UserPlus,
} from 'lucide-react';
import { ActiveSearchCandidate } from '@/data/recruiterMockData';

interface RecruiterActiveSearchTabProps {
  filteredCandidates: ActiveSearchCandidate[];
  filtroTexto: string;
  setFiltroTexto: (v: string) => void;
  filtroBairro: string;
  setFiltroBairro: (v: string) => void;
  filtroModalidade: string;
  setFiltroModalidade: (v: string) => void;
  filtroBadge: string;
  setFiltroBadge: (v: string) => void;
  filtroTurno: string;
  setFiltroTurno: (v: string) => void;
  filtroScoreMin: string;
  setFiltroScoreMin: (v: string) => void;
  onSelectCandidateDetail: (cand: ActiveSearchCandidate) => void;
  onSelectCandidateForInvite: (cand: ActiveSearchCandidate) => void;
}

export function RecruiterActiveSearchTab({
  filteredCandidates,
  filtroTexto,
  setFiltroTexto,
  filtroBairro,
  setFiltroBairro,
  filtroModalidade,
  setFiltroModalidade,
  filtroBadge,
  setFiltroBadge,
  filtroTurno,
  setFiltroTurno,
  filtroScoreMin,
  setFiltroScoreMin,
  onSelectCandidateDetail,
  onSelectCandidateForInvite,
}: RecruiterActiveSearchTabProps) {
  const setSelectedCandidateDetail = onSelectCandidateDetail;
  const setSelectedCandidateForInvite = onSelectCandidateForInvite;
  return (
        <div className="space-y-5 animate-fadeIn">
          
          {/* Barra de Filtros Inteligentes */}
          <div className="bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 dark:border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Banco de Talentos — Busca Ativa por Bairro &amp; Badges
                </h3>
              </div>
              <span className="text-xs text-slate-500 dark:text-zinc-400">
                Mostrando <strong className="text-purple-600 dark:text-purple-400">{filteredCandidates.length}</strong> jovens qualificados com badges validadas
              </span>
            </div>

            {/* Inputs de Filtro */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* Busca por texto */}
              <div className="lg:col-span-1">
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  Buscar por Nome / Palavra:
                </label>
                <input
                  type="text"
                  value={filtroTexto}
                  onChange={(e) => setFiltroTexto(e.target.value)}
                  placeholder="Ex: Lucas, Excel, SJP..."
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl p-2.5 focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* Filtro Bairro */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  Bairro ou Cidade da RMC:
                </label>
                <select
                  value={filtroBairro}
                  onChange={(e) => setFiltroBairro(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl p-2.5 focus:outline-none focus:border-purple-500"
                >
                  <option value="TODOS">Todos os Bairros &amp; RMC</option>
                  <option value="CIC">CIC</option>
                  <option value="Portão">Portão</option>
                  <option value="Pinheirinho">Pinheirinho</option>
                  <option value="Boqueirão">Boqueirão</option>
                  <option value="Cajuru">Cajuru</option>
                  <option value="São José dos Pinhais">São José dos Pinhais</option>
                  <option value="Colombo">Colombo</option>
                  <option value="Araucária">Araucária</option>
                  <option value="Pinhais">Pinhais</option>
                  <option value="Fazenda Rio Grande">Fazenda Rio Grande</option>
                </select>
              </div>

              {/* Filtro Badge */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  Badge Específica:
                </label>
                <select
                  value={filtroBadge}
                  onChange={(e) => setFiltroBadge(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl p-2.5 focus:outline-none focus:border-purple-500"
                >
                  <option value="TODOS">Todas as Badges</option>
                  <option value="Excel">Excel &amp; Ferramentas Digitais</option>
                  <option value="Atendimento">Atendimento ao Cliente</option>
                  <option value="Comunicação">Comunicação Corporativa</option>
                  <option value="Logística">Logística Básica</option>
                  <option value="Segurança">Segurança no Trabalho</option>
                  <option value="Rotinas">Rotinas Administrativas</option>
                  <option value="Tempo">Gestão do Tempo</option>
                </select>
              </div>

              {/* Filtro Turno */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  Turno Escolar:
                </label>
                <select
                  value={filtroTurno}
                  onChange={(e) => setFiltroTurno(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl p-2.5 focus:outline-none focus:border-purple-500"
                >
                  <option value="TODOS">Todos os Turnos</option>
                  <option value="Manhã">Manhã (Estuda de manhã)</option>
                  <option value="Noite">Noite (Livre durante o dia)</option>
                  <option value="Concluído">Ensino Médio Concluído</option>
                </select>
              </div>

              {/* Filtro Score Mínimo */}
              <div>
                <label className="text-[11px] font-bold text-slate-600 dark:text-zinc-400 block mb-1">
                  Score de Match Mínimo:
                </label>
                <select
                  value={filtroScoreMin}
                  onChange={(e) => setFiltroScoreMin(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl p-2.5 focus:outline-none focus:border-purple-500"
                >
                  <option value="0">Todos os Scores</option>
                  <option value="90">90% ou superior</option>
                  <option value="95">95% ou superior (Top Talentos)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Grid de Candidatos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCandidates.map((cand) => (
              <div
                key={cand.id}
                className="bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-3xl p-5 shadow-sm space-y-4 hover:border-purple-400 dark:hover:border-purple-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
                        {cand.iniciais}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {cand.nomeCompleto}
                          </h4>
                          <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                            • {cand.idade} anos
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-zinc-400 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                          <span>{cand.bairro} ({cand.cidade})</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-block text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                        {cand.scoreMatch}% Match
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">
                        {cand.assiduidade}% assiduidade
                      </span>
                    </div>
                  </div>

                  {/* Informação de Transporte e Escolaridade */}
                  <div className="mt-3 p-2.5 bg-slate-50 dark:bg-white/[0.03] rounded-xl border border-slate-200 dark:border-white/5 text-[11px] text-slate-600 dark:text-zinc-300 space-y-1">
                    <div className="flex items-center gap-1.5 font-medium">
                      <GraduationCap className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      <span className="truncate">{cand.escolaridade} • Turno {cand.turnoEscola}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <Bus className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{cand.rotaOnibus} ({cand.tempoDeslocamento})</span>
                    </div>
                  </div>

                  {/* Badges Validadas */}
                  <div className="mt-3 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Badges de Competência Conquistadas:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cand.badges.map((b, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 text-[11px] bg-purple-50 dark:bg-purple-950/50 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/30 px-2 py-0.5 rounded-lg"
                        >
                          <Award className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                          <span>{b.title}</span>
                          <strong className="text-[10px] text-purple-700 dark:text-purple-300 font-mono">({b.score}%)</strong>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer do Card com Ações */}
                <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCandidateDetail(cand)}
                    className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Ver Currículo &amp; Badges</span>
                  </button>

                  {cand.conviteEnviado ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/30 px-3 py-1.5 rounded-xl font-bold">
                      <Check className="w-3.5 h-3.5" /> Convidado!
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedCandidateForInvite(cand)}
                      className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Convidar para Processo</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
  );
}
