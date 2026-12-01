'use client';

import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Bus,
  Calendar,
  CheckCircle,
  CheckCircle2,
  Edit3,
  MapPin,
  MessageSquare,
  Trash2,
} from 'lucide-react';
import { KanbanCandidate, KanbanStage } from '@/data/recruiterMockData';

export interface CompanyVacancyCardSummary {
  id: string;
  titulo: string;
  bairro: string;
  visualizacoes: number;
  inscritos: number;
  status: string;
}

interface RecruiterKanbanTabProps {
  companyFantasyName: string;
  vagaFiltroKanban: string;
  setVagaFiltroKanban: (v: string) => void;
  companyVacancies: CompanyVacancyCardSummary[];
  filteredKanbanItems: KanbanCandidate[];
  onMoveKanban: (id: string, nextStatus: KanbanStage) => void;
  onRejectCandidate: (id: string) => void;
  onEditCandidate: (item: KanbanCandidate) => void;
}

export function RecruiterKanbanTab({
  companyFantasyName,
  vagaFiltroKanban,
  setVagaFiltroKanban,
  companyVacancies,
  filteredKanbanItems,
  onMoveKanban,
  onRejectCandidate,
  onEditCandidate,
}: RecruiterKanbanTabProps) {
  const companyData = { nomeFantasia: companyFantasyName };
  const handleMoveKanban = onMoveKanban;
  const handleRejectCandidate = onRejectCandidate;

  return (
        <div className="space-y-5 animate-fadeIn">
          
          {/* Header e Seletor de Vagas da Empresa */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-3xl p-5 shadow-sm">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Gestão Visual de Candidaturas (Funil ATS)</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                Acompanhe o fluxo de seleção dos jovens para as vagas de {companyData.nomeFantasia}.
              </p>
            </div>

            {/* Seletor de Vaga para Filtrar */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-500 dark:text-zinc-400 whitespace-nowrap">Filtrar por Vaga:</span>
              <select
                value={vagaFiltroKanban}
                onChange={(e) => setVagaFiltroKanban(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl p-2 focus:outline-none focus:border-purple-500"
              >
                <option value="TODAS">Todas as Vagas Ativas</option>
                {companyVacancies.map((v) => (
                  <option key={v.id} value={v.titulo}>{v.titulo}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Cards Rápidos das Vagas da Empresa */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {companyVacancies.map((v) => (
              <div
                key={v.id}
                onClick={() => setVagaFiltroKanban(vagaFiltroKanban === v.titulo ? 'TODAS' : v.titulo)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  vagaFiltroKanban === v.titulo
                    ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 shadow-xs'
                    : 'bg-white dark:bg-[#120a22] border-slate-200 dark:border-white/10 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 mb-1">
                  <span className="text-purple-600 dark:text-purple-400 uppercase tracking-wider">{v.bairro}</span>
                  <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.2 rounded-full">{v.status}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{v.titulo}</h4>
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400 mt-2 pt-2 border-t border-slate-100 dark:border-white/5">
                  <span>{v.visualizacoes} views</span>
                  <strong className="text-slate-800 dark:text-white">{v.inscritos} candidatos</strong>
                </div>
              </div>
            ))}
          </div>

          {/* Funil Kanban ATS em 4 Colunas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* COLUNA 1: TRIAGEM (MATCH IA) */}
            <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-3xl p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    1. Triagem (Match IA)
                  </h4>
                </div>
                <span className="text-[10px] bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-zinc-300 px-2 py-0.5 rounded-full font-bold">
                  {filteredKanbanItems.filter((i) => i.status === 'TRIAGEM').length}
                </span>
              </div>

              <div className="space-y-3">
                {filteredKanbanItems
                  .filter((item) => item.status === 'TRIAGEM')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-2xl p-3.5 shadow-sm space-y-2.5 hover:border-purple-300 transition-all"
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <strong className="text-xs font-bold text-slate-900 dark:text-white block">
                            {item.nomeCompleto || item.nomeMascarado}
                          </strong>
                          <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold block truncate">
                            {item.vagaTitulo}
                          </span>
                        </div>
                        <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 px-1.5 py-0.5 rounded-md font-bold shrink-0">
                          {item.compatibilidade}% match
                        </span>
                      </div>

                      <div className="text-[10px] text-slate-500 dark:text-zinc-400 space-y-0.5">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-purple-500" />
                          <span>{item.bairro} ({item.cidade || 'Curitiba'})</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bus className="w-3 h-3 text-emerald-500" />
                          <span className="truncate">{item.rotaOnibus}</span>
                        </div>
                      </div>

                      {item.anotacoes && (
                        <p className="text-[10px] text-slate-600 dark:text-zinc-300 bg-slate-50 dark:bg-white/5 p-2 rounded-lg italic">
                          &quot;{item.anotacoes}&quot;
                        </p>
                      )}

                      {/* Ações */}
                      <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex justify-between items-center text-xs">
                        <button
                          type="button"
                          onClick={() => handleRejectCandidate(item.id)}
                          className="text-[10px] text-rose-500 hover:underline cursor-pointer"
                        >
                          Reprovar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveKanban(item.id, 'ENTREVISTA')}
                          className="text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>Entrevista ➔</span>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* COLUNA 2: ENTREVISTA RH */}
            <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-3xl p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    2. Entrevista RH
                  </h4>
                </div>
                <span className="text-[10px] bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-zinc-300 px-2 py-0.5 rounded-full font-bold">
                  {filteredKanbanItems.filter((i) => i.status === 'ENTREVISTA').length}
                </span>
              </div>

              <div className="space-y-3">
                {filteredKanbanItems
                  .filter((item) => item.status === 'ENTREVISTA')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-[#120a22] border border-amber-300/40 dark:border-amber-500/20 rounded-2xl p-3.5 shadow-sm space-y-2.5 transition-all"
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <strong className="text-xs font-bold text-slate-900 dark:text-white block">
                            {item.nomeCompleto || item.nomeMascarado}
                          </strong>
                          <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold block truncate">
                            {item.vagaTitulo}
                          </span>
                        </div>
                        <span className="text-[10px] bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30 px-1.5 py-0.5 rounded-md font-bold shrink-0">
                          Entrevista
                        </span>
                      </div>

                      {/* Data / Hora da Entrevista */}
                      <div className="bg-amber-50 dark:bg-amber-950/30 p-2 rounded-lg border border-amber-200 dark:border-amber-500/20 text-[10px] text-amber-900 dark:text-amber-200 space-y-0.5">
                        <div className="flex items-center gap-1 font-bold">
                          <Calendar className="w-3 h-3 text-amber-600 shrink-0" />
                          <span>{item.dataEntrevista || '25/11/2026'} às {item.horarioEntrevista || '14:00'}</span>
                        </div>
                      </div>

                      {item.anotacoes && (
                        <p className="text-[10px] text-slate-600 dark:text-zinc-300 bg-slate-50 dark:bg-white/5 p-2 rounded-lg italic">
                          &quot;{item.anotacoes}&quot;
                        </p>
                      )}

                      <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex justify-between items-center text-xs">
                        <button
                          type="button"
                          onClick={() => onEditCandidate(item)}
                          className="text-[10px] text-slate-500 hover:text-purple-600 flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Anotação</span>
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleMoveKanban(item.id, 'TRIAGEM')}
                            className="text-[10px] text-slate-400 hover:underline cursor-pointer"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveKanban(item.id, 'TESTE_GESTOR')}
                            className="text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
                          >
                            Teste ➔
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* COLUNA 3: TESTE PRÁTICO / GESTOR */}
            <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-3xl p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    3. Teste / Gestor
                  </h4>
                </div>
                <span className="text-[10px] bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-zinc-300 px-2 py-0.5 rounded-full font-bold">
                  {filteredKanbanItems.filter((i) => i.status === 'TESTE_GESTOR').length}
                </span>
              </div>

              <div className="space-y-3">
                {filteredKanbanItems
                  .filter((item) => item.status === 'TESTE_GESTOR')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-[#120a22] border border-purple-300/40 dark:border-purple-500/20 rounded-2xl p-3.5 shadow-sm space-y-2.5 transition-all"
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <strong className="text-xs font-bold text-slate-900 dark:text-white block">
                            {item.nomeCompleto || item.nomeMascarado}
                          </strong>
                          <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold block truncate">
                            {item.vagaTitulo}
                          </span>
                        </div>
                        <span className="text-[10px] bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-500/30 px-1.5 py-0.5 rounded-md font-bold shrink-0">
                          Avaliação
                        </span>
                      </div>

                      {item.anotacoes && (
                        <p className="text-[10px] text-slate-600 dark:text-zinc-300 bg-slate-50 dark:bg-white/5 p-2 rounded-lg italic">
                          &quot;{item.anotacoes}&quot;
                        </p>
                      )}

                      <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex justify-between items-center text-xs">
                        <button
                          type="button"
                          onClick={() => handleMoveKanban(item.id, 'ENTREVISTA')}
                          className="text-[10px] text-slate-400 hover:underline cursor-pointer"
                        >
                          ← Voltar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveKanban(item.id, 'CONTRATADO')}
                          className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>Aprovar ➔</span>
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* COLUNA 4: PROPOSTA / CONTRATADO */}
            <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-3xl p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    4. Contratado!
                  </h4>
                </div>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                  {filteredKanbanItems.filter((i) => i.status === 'CONTRATADO').length}
                </span>
              </div>

              <div className="space-y-3">
                {filteredKanbanItems
                  .filter((item) => item.status === 'CONTRATADO')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-white dark:bg-[#120a22] border border-emerald-300/80 dark:border-emerald-500/40 rounded-2xl p-3.5 shadow-sm space-y-2.5 transition-all"
                    >
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <strong className="text-xs font-bold text-slate-900 dark:text-white block">
                            {item.nomeCompleto || item.nomeMascarado}
                          </strong>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold block truncate">
                            {item.vagaTitulo}
                          </span>
                        </div>
                        <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 font-bold px-2 py-0.5 rounded-full shrink-0">
                          🎉 Efetivado
                        </span>
                      </div>

                      <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 rounded-lg border border-emerald-200 dark:border-emerald-500/20 text-[10px] text-emerald-800 dark:text-emerald-200">
                        <span>Contrato emitido e vinculado à Cota da {companyData.nomeFantasia}.</span>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex justify-end text-xs">
                        <span className="text-[10px] text-slate-400">Processo Concluído com Sucesso</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

          </div>
        </div>
  );
}
