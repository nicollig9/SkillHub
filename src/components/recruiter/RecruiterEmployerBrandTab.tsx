'use client';

import React from 'react';
import {
  BookmarkCheck,
  Building2,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CompanyPreset } from '@/data/recruiterMockData';

interface RecruiterEmployerBrandTabProps {
  companyData: CompanyPreset;
  marcaDescricao: string;
  setMarcaDescricao: (v: string) => void;
  marcaBeneficiosTexto: string;
  setMarcaBeneficiosTexto: (v: string) => void;
  marcaTaxaEfetivacao: number;
  setMarcaTaxaEfetivacao: (v: number) => void;
  marcaJovensFormados: number;
  setMarcaJovensFormados: (v: number) => void;
  onSaveBrand: () => void;
}

export function RecruiterEmployerBrandTab({
  companyData,
  marcaDescricao,
  setMarcaDescricao,
  marcaBeneficiosTexto,
  setMarcaBeneficiosTexto,
  marcaTaxaEfetivacao,
  setMarcaTaxaEfetivacao,
  marcaJovensFormados,
  setMarcaJovensFormados,
  onSaveBrand,
}: RecruiterEmployerBrandTabProps) {
  return (
        <div className="bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 animate-fadeIn transition-colors">
          
          <div className="border-b border-slate-100 dark:border-white/10 pb-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <span>Perfil da Marca Empregadora (Employer Branding)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
              Personalize a página institucional de {companyData.nomeFantasia} vista pelos mais de 1.200 jovens cadastrados na SkillHub.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LADO ESQUERDO: Card Institucional da Marca (5 Colunas) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4 text-center">
                
                {/* Logo da Empresa */}
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-purple-700 to-indigo-700 text-white font-black text-2xl flex items-center justify-center shadow-md">
                  {companyData.nomeFantasia.slice(0, 2).toUpperCase()}
                </div>

                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {companyData.nomeFantasia}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    {companyData.razaoSocial}
                  </p>
                  <p className="text-[11px] text-purple-600 dark:text-purple-400 font-medium mt-0.5">
                    📍 {companyData.bairro} • {companyData.cidade}
                  </p>
                </div>

                {/* Selo Oficial */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/10 to-purple-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Empresa Amiga da Juventude Curitibana 2026</span>
                </div>

                {/* Métricas de Impacto */}
                <div className="grid grid-cols-2 gap-2 text-left pt-2">
                  <div className="bg-white dark:bg-[#120a22] p-3 rounded-2xl border border-slate-200 dark:border-white/10">
                    <span className="text-[10px] text-slate-400 block font-semibold">Taxa de Efetivação</span>
                    <strong className="text-base font-bold text-emerald-600 dark:text-emerald-400">{marcaTaxaEfetivacao}%</strong>
                  </div>
                  <div className="bg-white dark:bg-[#120a22] p-3 rounded-2xl border border-slate-200 dark:border-white/10">
                    <span className="text-[10px] text-slate-400 block font-semibold">Jovens Formados</span>
                    <strong className="text-base font-bold text-purple-600 dark:text-purple-400">+{marcaJovensFormados}</strong>
                  </div>
                </div>

                {/* Depoimento Real de Ex-Jovem Aprendiz */}
                <div className="text-left bg-white dark:bg-[#120a22] p-4 rounded-2xl border border-slate-200 dark:border-white/10 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      MC
                    </div>
                    <div>
                      <strong className="text-xs font-bold text-slate-900 dark:text-white block">Mariana Costa, 21 anos</strong>
                      <span className="text-[10px] text-slate-500 dark:text-zinc-400">Analista Jr. • Ex-Aprendiz na {companyData.nomeFantasia}</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-zinc-300 leading-relaxed italic">
                    &quot;Comecei aos 17 anos no programa de aprendizagem. Com as trilhas da SkillHub e o apoio dos mentores da empresa, conquistei minha vaga efetiva logo após o término do contrato!&quot;
                  </p>
                </div>
              </div>
            </div>

            {/* LADO DIREITO: Edição da Marca Empregadora (7 Colunas) */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                  Cultura de Mentoria &amp; Propósito Jovem
                </label>
                <textarea
                  rows={4}
                  value={marcaDescricao}
                  onChange={(e) => setMarcaDescricao(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl p-3.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors leading-relaxed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                  Benefícios Oferecidos aos Estagiários e Aprendizes
                </label>
                <textarea
                  rows={3}
                  value={marcaBeneficiosTexto}
                  onChange={(e) => setMarcaBeneficiosTexto(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-2xl p-3.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 transition-colors leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Taxa Média de Efetivação (%)
                  </label>
                  <input
                    type="number"
                    value={marcaTaxaEfetivacao}
                    onChange={(e) => setMarcaTaxaEfetivacao(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Jovens Formados nos Últimos 3 Anos
                  </label>
                  <input
                    type="number"
                    value={marcaJovensFormados}
                    onChange={(e) => setMarcaJovensFormados(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={onSaveBrand}
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <BookmarkCheck className="w-4 h-4" />
                  <span>Salvar Alterações da Marca</span>
                </button>
              </div>
            </div>

          </div>
        </div>
  );
}
