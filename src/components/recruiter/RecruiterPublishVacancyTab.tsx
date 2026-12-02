'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  DollarSign,
  GraduationCap,
  MapPin,
  PlusCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BAIRROS_CURITIBA } from '@/data/mockData';
import { CompanyPreset } from '@/data/recruiterMockData';
import { Badge } from '@/types';

interface RecruiterPublishVacancyTabProps {
  companyData: CompanyPreset;
  step: 1 | 2 | 3;
  setStep: (s: 1 | 2 | 3) => void;
  publishFeedback: { type: 'success' | 'error'; message: string } | null;
  vagaCargo: string;
  setVagaCargo: (v: string) => void;
  vagaTipo: 'Jovem Aprendiz' | 'Estagiário' | 'Primeiro Emprego';
  setVagaTipo: (v: 'Jovem Aprendiz' | 'Estagiário' | 'Primeiro Emprego') => void;
  vagaFormato: 'Presencial' | 'Híbrido' | 'Remoto';
  setVagaFormato: (v: 'Presencial' | 'Híbrido' | 'Remoto') => void;
  vagaBairro: string;
  setVagaBairro: (v: string) => void;
  vagaTurno: string;
  setVagaTurno: (v: string) => void;
  vagaHoras: string;
  setVagaHoras: (v: string) => void;
  vagaDescricao: string;
  setVagaDescricao: (v: string) => void;
  vagaBadges: string[];
  vagaEscolaridade: string;
  setVagaEscolaridade: (v: string) => void;
  vagaFaixaEtaria: string;
  setVagaFaixaEtaria: (v: string) => void;
  vagaSalario: string;
  setVagaSalario: (v: string) => void;
  vagaBeneficios: string[];
  badges: Badge[];
  onToggleBadge: (badgeName: string) => void;
  onToggleBeneficio: (ben: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function RecruiterPublishVacancyTab({
  companyData,
  step,
  setStep,
  publishFeedback,
  vagaCargo,
  setVagaCargo,
  vagaTipo,
  setVagaTipo,
  vagaFormato,
  setVagaFormato,
  vagaBairro,
  setVagaBairro,
  vagaTurno,
  setVagaTurno,
  vagaHoras,
  setVagaHoras,
  vagaDescricao,
  setVagaDescricao,
  vagaBadges,
  vagaEscolaridade,
  setVagaEscolaridade,
  vagaFaixaEtaria,
  setVagaFaixaEtaria,
  vagaSalario,
  setVagaSalario,
  vagaBeneficios,
  badges,
  onToggleBadge,
  onToggleBeneficio,
  onSubmit,
}: RecruiterPublishVacancyTabProps) {
  const handlePublishVacancy = onSubmit;
  const handleToggleBadge = onToggleBadge;
  const handleToggleBeneficio = onToggleBeneficio;

  return (
        <div className="bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 animate-fadeIn transition-colors">
          
          {/* Header e Barra de Progresso dos 3 Passos */}
          <div className="border-b border-slate-100 dark:border-white/10 pb-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <span>Publicar Nova Vaga no Mapa da RMC</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
                  Cadastre sua oportunidade em 3 passos com vinculação automática de Badges oficiais e Validador de Lei.
                </p>
              </div>

              {/* Steps Progress */}
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-white/5 p-1 rounded-2xl">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    step === 1 ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-600 dark:text-zinc-400'
                  }`}
                >
                  1. Dados da Vaga
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    step === 2 ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-600 dark:text-zinc-400'
                  }`}
                >
                  2. Pré-requisitos &amp; Badges
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    step === 3 ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-600 dark:text-zinc-400'
                  }`}
                >
                  3. Bolsa &amp; Conformidade
                </button>
              </div>
            </div>
          </div>

          {publishFeedback && (
            <div
              className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                publishFeedback.type === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
              }`}
            >
              <div className="font-bold text-sm mb-1 flex items-center gap-2">
                {publishFeedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                )}
                <span>{publishFeedback.type === 'success' ? 'Vaga Homologada com Sucesso!' : 'Atenção na Publicação'}</span>
              </div>
              <p>{publishFeedback.message}</p>
            </div>
          )}

          <form onSubmit={handlePublishVacancy} className="space-y-6">
            
            {/* PASSO 1: DADOS DA VAGA */}
            {step === 1 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Título */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Título do Cargo / Função *
                    </label>
                    <input
                      type="text"
                      value={vagaCargo}
                      onChange={(e) => setVagaCargo(e.target.value)}
                      placeholder="Ex: Jovem Aprendiz Administrativo, Estagiário de RH..."
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                      required
                    />
                    {/* Sugestões Rápidas */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {[
                        'Jovem Aprendiz em Logística Industrial',
                        'Jovem Aprendiz Administrativo',
                        'Estagiário de RH & Gente',
                        'Estagiário de TI & Suporte Tech',
                        'Jovem Aprendiz Atendimento & SAC'
                      ].map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => setVagaCargo(sug)}
                          className="text-[10px] bg-slate-100 dark:bg-white/5 hover:bg-purple-100 dark:hover:bg-purple-900/40 text-slate-600 dark:text-zinc-300 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
                        >
                          + {sug}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Modalidade */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Tipo de Contratação *
                    </label>
                    <select
                      value={vagaTipo}
                      onChange={(e) => setVagaTipo(e.target.value as 'Jovem Aprendiz' | 'Estagiário' | 'Primeiro Emprego')}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="Jovem Aprendiz">Jovem Aprendiz (Lei 10.097/00 — 14 a 24 anos)</option>
                      <option value="Estagiário">Estágio (Lei 11.788/08 — Ensino Médio/Técnico/Superior)</option>
                      <option value="Primeiro Emprego">Primeiro Emprego CLT / Efetivo</option>
                    </select>
                  </div>

                  {/* Formato de Trabalho */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Formato de Atuação *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Presencial', 'Híbrido', 'Remoto'] as const).map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setVagaFormato(fmt)}
                          className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                            vagaFormato === fmt
                              ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-purple-700 dark:text-purple-300'
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-zinc-400'
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Localização (Bairro / Cidade da RMC) */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Bairro ou Cidade da Vaga (Curitiba &amp; RMC) *
                    </label>
                    <select
                      value={vagaBairro}
                      onChange={(e) => setVagaBairro(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="São José dos Pinhais">São José dos Pinhais (RMC - Polo Automotivo)</option>
                      <option value="CIC">CIC (Cidade Industrial de Curitiba)</option>
                      <option value="Portão">Portão (Curitiba)</option>
                      <option value="Pinheirinho">Pinheirinho (Curitiba)</option>
                      <option value="Boqueirão">Boqueirão (Curitiba)</option>
                      <option value="Batel">Batel (Curitiba)</option>
                      <option value="Centro">Centro (Curitiba)</option>
                      <option value="Araucária">Araucária (RMC)</option>
                      <option value="Colombo">Colombo (RMC)</option>
                      <option value="Pinhais">Pinhais (RMC)</option>
                      <option value="Fazenda Rio Grande">Fazenda Rio Grande (RMC)</option>
                      <option value="Campo Largo">Campo Largo (RMC)</option>
                    </select>
                  </div>

                  {/* Turno e Carga */}
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Horário / Turno de Trabalho *
                    </label>
                    <input
                      type="text"
                      value={vagaTurno}
                      onChange={(e) => setVagaTurno(e.target.value)}
                      placeholder="Ex: 08:00 às 14:00 (Segunda a Sexta)"
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Carga Horária Diária *
                    </label>
                    <select
                      value={vagaHoras}
                      onChange={(e) => setVagaHoras(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="4">4 Horas / dia (20h semanais — Lei 10.097)</option>
                      <option value="6">6 Horas / dia (30h semanais — Padrão Aprendiz e Estágio)</option>
                    </select>
                  </div>
                </div>

                {/* Descrição */}
                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                    Descrição Detalhada das Atividades &amp; Rotinas *
                  </label>
                  <textarea
                    rows={3}
                    value={vagaDescricao}
                    onChange={(e) => setVagaDescricao(e.target.value)}
                    placeholder="Descreva as responsabilidades da vaga com clareza e de forma estimulante para o jovem..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div className="flex justify-end pt-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Próximo: Pré-requisitos &amp; Badges</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASSO 2: PRÉ-REQUISITOS & SELEÇÃO MULTI-TAG DE BADGES */}
            {step === 2 && (
              <div className="space-y-5 animate-fadeIn">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                      Badges Oficiais SkillHub Requeridas ou Desejáveis:
                    </label>
                    <span className="text-[11px] text-purple-600 dark:text-purple-400 font-bold">
                      {vagaBadges.length} badges selecionadas
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-zinc-400 mb-3">
                    Os candidatos que comprovaram conclusão dos módulos e nota superior a 70% nos quizzes oficiais terão prioridade no ranking da vaga.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {[
                      'Excel & Ferramentas Digitais',
                      'Atendimento ao Cliente, Experiência & Fidelização',
                      'Comunicação Corporativa & Assertividade',
                      'Gestão do Tempo, Foco & Conciliação',
                      'Ética Profissional & Responsabilidade',
                      'Rotinas Administrativas & Documentação',
                      'Logística Básica & Controle de Estoque',
                      'Segurança no Trabalho & Metodologia 5S'
                    ].map((badgeTitle) => {
                      const isChecked = vagaBadges.includes(badgeTitle);
                      return (
                        <button
                          type="button"
                          key={badgeTitle}
                          onClick={() => handleToggleBadge(badgeTitle)}
                          className={`p-3 rounded-2xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${
                            isChecked
                              ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-purple-900 dark:text-purple-100 font-bold shadow-xs'
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-zinc-300 hover:border-purple-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Award className={`w-4 h-4 shrink-0 ${isChecked ? 'text-purple-600 dark:text-purple-400' : 'text-slate-400'}`} />
                            <span className="line-clamp-2 text-[11px]">{badgeTitle}</span>
                          </div>
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ml-1.5 ${
                            isChecked ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                          }`}>
                            {isChecked ? '✓' : '+'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-white/10">
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Escolaridade Mínima
                    </label>
                    <select
                      value={vagaEscolaridade}
                      onChange={(e) => setVagaEscolaridade(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="Ensino Médio Cursando (ou Concluído)">Ensino Médio Cursando ou Concluído</option>
                      <option value="Ensino Médio Cursando (Obrigatório Cota Lei 10.097)">Ensino Médio Cursando (Obrigatório Lei 10.097)</option>
                      <option value="Técnico em Andamento (Administração / TI / Logística)">Técnico em Andamento (ADM / TI / Logística)</option>
                      <option value="Superior Cursando (Estágio Lei 11.788)">Superior Cursando (Estágio Lei 11.788)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Faixa Etária Indicativa
                    </label>
                    <select
                      value={vagaFaixaEtaria}
                      onChange={(e) => setVagaFaixaEtaria(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="14 a 24 anos (Lei da Aprendizagem)">14 a 24 anos (Lei da Aprendizagem 10.097/00)</option>
                      <option value="16 a 24 anos (Recomendado)">16 a 24 anos (Recomendado para turnos vespertinos)</option>
                      <option value="16+ anos (Estágio Lei 11.788)">16+ anos (Estágio Lei 11.788/08)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Próximo: Bolsa, Benefícios &amp; Lei</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PASSO 3: BOLSA, BENEFÍCIOS & VALIDADOR AUTOMÁTICO DE LEI */}
            {step === 3 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Bolsa Auxílio / Salário Mensal (R$) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-xs text-slate-500 font-bold">R$</span>
                      <input
                        type="number"
                        value={vagaSalario}
                        onChange={(e) => setVagaSalario(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-3 pl-9 text-xs text-slate-900 dark:text-white font-bold focus:outline-none focus:border-purple-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1.5">
                      Empresa Contratante
                    </label>
                    <input
                      type="text"
                      disabled
                      value={`${companyData.nomeFantasia} (${companyData.cnpj})`}
                      className="w-full bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-600 dark:text-zinc-400 cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Seleção de Benefícios */}
                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-2">
                    Benefícios Oferecidos aos Jovens:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Vale-Transporte (URBS / Comec Integral)',
                      'Refeitório no Local / Vale-Refeição',
                      'Seguro de Vida em Grupo',
                      'Plano Odontológico',
                      'Auxílio Creche',
                      'Folga no Aniversário (Day Off)',
                      'Trilha de Capacitação Contínua SkillHub'
                    ].map((ben) => {
                      const isSel = vagaBeneficios.includes(ben);
                      return (
                        <button
                          key={ben}
                          type="button"
                          onClick={() => handleToggleBeneficio(ben)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            isSel
                              ? 'bg-purple-100 dark:bg-purple-950/80 border-purple-500 text-purple-800 dark:text-purple-200 font-bold shadow-2xs'
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-zinc-400'
                          }`}
                        >
                          {isSel ? '✓ ' : '+ '} {ben}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Validador Automático de Lei (Compliance) */}
                <div className="p-4 rounded-2xl border bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-300/80 dark:border-emerald-500/30 space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                      Validador Automático de Conformidade Legal SkillHub
                    </span>
                  </div>

                  {vagaTipo === 'Estagiário' ? (
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed space-y-1">
                      <p>
                        🟢 <strong>Em Conformidade com a Lei nº 11.788/2008 (Lei do Estágio):</strong> Carga horária definida de {vagaHoras}h/dia (máximo legal permitido de 30h semanais). O estudante terá direito a recesso remunerado proporcional de 30 dias a cada ano e cobertura obrigatória por seguro contra acidentes pessoais.
                      </p>
                    </div>
                  ) : vagaTipo === 'Jovem Aprendiz' ? (
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed space-y-1">
                      <p>
                        🟢 <strong>Em Conformidade com a Lei nº 10.097/2000 (Lei da Aprendizagem):</strong> Carga horária de {vagaHoras}h/dia compatível com a frequência escolar. Recolhimento especial de FGTS fixado em 2%, anotação formal em Carteira de Trabalho (CTPS Digital) e validação da cota compulsória de 5% a 15% para a {companyData.nomeFantasia}.
                      </p>
                    </div>
                  ) : (
                    <div className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                      <p>
                        🟢 <strong>Em Conformidade com a Consolidação das Leis do Trabalho (CLT):</strong> Remuneração compatível com a faixa salarial regional do Paraná e garantia integral de direitos trabalhistas para primeiro emprego.
                      </p>
                    </div>
                  )}
                </div>

                {/* Resumo da Vaga */}
                <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                  <span className="font-bold text-slate-900 dark:text-white block">Resumo da Vaga Pré-Publicação:</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-600 dark:text-zinc-400">
                    <div>Cargo: <strong className="text-slate-900 dark:text-white block">{vagaCargo}</strong></div>
                    <div>Local: <strong className="text-slate-900 dark:text-white block">{vagaBairro}</strong></div>
                    <div>Bolsa: <strong className="text-emerald-600 dark:text-emerald-400 block">R$ {vagaSalario}</strong></div>
                    <div>Carga: <strong className="text-slate-900 dark:text-white block">{vagaHoras}h/dia ({vagaFormato})</strong></div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Voltar</span>
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/30 flex items-center gap-2 cursor-pointer transform hover:scale-[1.02]"
                  >
                    <Check className="w-4 h-4" />
                    <span>Publicar Vaga no Mapa da RMC</span>
                  </button>
                </div>
              </div>
            )}

          </form>
        </div>
  );
}
