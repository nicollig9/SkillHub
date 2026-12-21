'use client';

import React from 'react';
import { Award, Building2, Bus, CheckCircle2, Edit3, Mail, Send, ShieldCheck, UserPlus } from 'lucide-react';
import { ActiveSearchCandidate, CompanyPreset, KanbanCandidate, REAL_COMPANIES_RMC } from '@/data/recruiterMockData';

interface InviteModalProps {
  candidate: ActiveSearchCandidate | null;
  companyName: string;
  inviteVagaSelect: string;
  setInviteVagaSelect: (v: string) => void;
  inviteDate: string;
  setInviteDate: (v: string) => void;
  inviteTime: string;
  setInviteTime: (v: string) => void;
  inviteMensagem: string;
  setInviteMensagem: (v: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export function RecruiterInviteCandidateModal({
  candidate,
  companyName,
  inviteVagaSelect,
  setInviteVagaSelect,
  inviteDate,
  setInviteDate,
  inviteTime,
  setInviteTime,
  inviteMensagem,
  setInviteMensagem,
  onClose,
  onConfirm,
}: InviteModalProps) {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-white dark:bg-[#120a22] border border-slate-200 dark:border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Convidar para Processo Seletivo
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold text-sm cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        <div className="p-3 bg-purple-50 dark:bg-purple-950/40 rounded-2xl border border-purple-200 dark:border-purple-500/20 text-xs text-slate-700 dark:text-zinc-300">
          Você está convidando <strong>{candidate.nomeCompleto}</strong> ({candidate.idade} anos, Bairro{' '}
          {candidate.bairro}) para o processo seletivo da <strong>{companyName}</strong>.
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
              Vaga de Interesse da Sua Empresa:
            </label>
            <select
              value={inviteVagaSelect}
              onChange={(e) => setInviteVagaSelect(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            >
              <option value="Jovem Aprendiz em Logística Industrial — SJP">
                Jovem Aprendiz em Logística Industrial — SJP
              </option>
              <option value="Jovem Aprendiz Administrativo — CIC">
                Jovem Aprendiz Administrativo — CIC
              </option>
              <option value="Estagiário de RH & Gente — Curitiba">
                Estagiário de RH &amp; Gente — Curitiba
              </option>
              <option value="Estagiário de Engenharia & Qualidade — SJP">
                Estagiário de Engenharia &amp; Qualidade — SJP
              </option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                Data da Entrevista
              </label>
              <input
                type="date"
                value={inviteDate}
                onChange={(e) => setInviteDate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                Horário da Entrevista
              </label>
              <input
                type="time"
                value={inviteTime}
                onChange={(e) => setInviteTime(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
              Mensagem Personalizada de Boas-Vindas:
            </label>
            <textarea
              rows={3}
              value={inviteMensagem}
              onChange={(e) => setInviteMensagem(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-zinc-400 text-xs font-bold cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer shadow-sm flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Confirmar e Enviar Convite</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface KanbanNotesModalProps {
  candidate: KanbanCandidate | null;
  kanbanNoteInput: string;
  setKanbanNoteInput: (v: string) => void;
  kanbanDateInput: string;
  setKanbanDateInput: (v: string) => void;
  kanbanTimeInput: string;
  setKanbanTimeInput: (v: string) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function RecruiterKanbanNotesModal({
  candidate,
  kanbanNoteInput,
  setKanbanNoteInput,
  kanbanDateInput,
  setKanbanDateInput,
  kanbanTimeInput,
  setKanbanTimeInput,
  onClose,
  onSubmit,
}: KanbanNotesModalProps) {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-white dark:bg-[#120a22] border border-slate-200 dark:border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Anotações Internas &amp; Agendamento
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold text-sm cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-zinc-400">
          Candidato:{' '}
          <strong className="text-slate-900 dark:text-white">
            {candidate.nomeCompleto || candidate.nomeMascarado}
          </strong>{' '}
          • Vaga: <strong>{candidate.vagaTitulo}</strong>
        </p>

        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
              Anotações da Entrevista / Parecer RH:
            </label>
            <textarea
              rows={4}
              value={kanbanNoteInput}
              onChange={(e) => setKanbanNoteInput(e.target.value)}
              placeholder="Ex: Boa comunicação, pontual, domínio das fórmulas do Excel. Recomendado para teste com o gestor..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                Data da Entrevista
              </label>
              <input
                type="text"
                value={kanbanDateInput}
                onChange={(e) => setKanbanDateInput(e.target.value)}
                placeholder="DD/MM/AAAA"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                Horário
              </label>
              <input
                type="text"
                value={kanbanTimeInput}
                onChange={(e) => setKanbanTimeInput(e.target.value)}
                placeholder="HH:MM"
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-zinc-400 text-xs font-bold cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer shadow-sm"
            >
              Salvar Informações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


interface CompanyEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  editCnpj: string;
  setEditCnpj: (v: string) => void;
  editRazao: string;
  setEditRazao: (v: string) => void;
  editFantasia: string;
  setEditFantasia: (v: string) => void;
  editBairro: string;
  setEditBairro: (v: string) => void;
  editCidade: string;
  setEditCidade: (v: string) => void;
  editPorte: CompanyPreset['porte'];
  setEditPorte: (v: CompanyPreset['porte']) => void;
  editRamo: string;
  setEditRamo: (v: string) => void;
  editResp: string;
  setEditResp: (v: string) => void;
  editEmail: string;
  setEditEmail: (v: string) => void;
  editCotaAprendiz: string;
  setEditCotaAprendiz: (v: string) => void;
  editCotaPCD: string;
  setEditCotaPCD: (v: string) => void;
  onSelectPreset: (comp: CompanyPreset) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function RecruiterCompanyEditModal({
  isOpen,
  onClose,
  editCnpj,
  setEditCnpj,
  editRazao,
  setEditRazao,
  editFantasia,
  setEditFantasia,
  editBairro,
  setEditBairro,
  editCidade,
  setEditCidade,
  editPorte,
  setEditPorte,
  editRamo,
  setEditRamo,
  editResp,
  setEditResp,
  editEmail,
  setEditEmail,
  editCotaAprendiz,
  setEditCotaAprendiz,
  editCotaPCD,
  setEditCotaPCD,
  onSelectPreset,
  onSubmit,
}: CompanyEditModalProps) {
  if (!isOpen) return null;
  const setShowEditCompanyModal = (v: boolean) => { if (!v) onClose(); };
  const handleApplyPreset = onSelectPreset;
  const handleSaveCompanyData = onSubmit;

  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-white dark:bg-[#120a22] border border-slate-200 dark:border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Gerenciar Dados da Empresa &amp; Homologação CNPJ
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowEditCompanyModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {/* Seletor de Empresas Parceiras Reais de Curitiba & RMC */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-700 dark:text-zinc-300 block">
                Alternar Rapidamente entre Empresas Parceiras da RMC:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {REAL_COMPANIES_RMC.map((comp) => (
                  <button
                    key={comp.cnpj}
                    type="button"
                    onClick={() => handleApplyPreset(comp)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                      editCnpj === comp.cnpj
                        ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 font-bold'
                        : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 hover:border-purple-300'
                    }`}
                  >
                    <strong className="text-slate-900 dark:text-white block truncate">{comp.nomeFantasia}</strong>
                    <span className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono block">{comp.cnpj} • {comp.cidade}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Formulário de Edição Completa */}
            <form onSubmit={handleSaveCompanyData} className="space-y-3.5 pt-2 border-t border-slate-100 dark:border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Número do CNPJ *
                  </label>
                  <input
                    type="text"
                    value={editCnpj}
                    onChange={(e) => setEditCnpj(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Nome Fantasia *
                  </label>
                  <input
                    type="text"
                    value={editFantasia}
                    onChange={(e) => setEditFantasia(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Razão Social Oficial *
                  </label>
                  <input
                    type="text"
                    value={editRazao}
                    onChange={(e) => setEditRazao(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Cidade / Região da Sede *
                  </label>
                  <input
                    type="text"
                    value={editCidade}
                    onChange={(e) => setEditCidade(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Bairro / Unidade Operacional *
                  </label>
                  <input
                    type="text"
                    value={editBairro}
                    onChange={(e) => setEditBairro(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Responsável de RH / Atração *
                  </label>
                  <input
                    type="text"
                    value={editResp}
                    onChange={(e) => setEditResp(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    E-mail Corporativo de Contato *
                  </label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    Status da Cota Lei 10.097/00
                  </label>
                  <input
                    type="text"
                    value={editCotaAprendiz}
                    onChange={(e) => setEditCotaAprendiz(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowEditCompanyModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-zinc-400 text-xs font-bold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer shadow-sm"
                >
                  Salvar Dados Cadastrais
                </button>
              </div>
            </form>

          </div>
        </div>
  );
}

interface CandidateDetailModalProps {
  candidate: ActiveSearchCandidate | null;
  onClose: () => void;
  onInvite: (cand: ActiveSearchCandidate) => void;
}

export function RecruiterCandidateDetailModal({
  candidate,
  onClose,
  onInvite,
}: CandidateDetailModalProps) {
  if (!candidate) return null;
  const selectedCandidateDetail = candidate;
  const setSelectedCandidateDetail = (v: ActiveSearchCandidate | null) => { if (!v) onClose(); };
  const setSelectedCandidateForInvite = (cand: ActiveSearchCandidate | null) => { if (cand) onInvite(cand); };

  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-white dark:bg-[#120a22] border border-slate-200 dark:border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-black text-sm flex items-center justify-center shadow-xs">
                  {selectedCandidateDetail.iniciais}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {selectedCandidateDetail.nomeCompleto}
                  </h3>
                  <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                    {selectedCandidateDetail.escolaridade}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidateDetail(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold text-sm cursor-pointer p-1"
              >
                ✕
              </button>
            </div>

            {/* Informações Resumidas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 dark:bg-white/[0.03] p-3 rounded-2xl border border-slate-100 dark:border-white/5">
              <div>
                <span className="text-slate-400 block text-[10px]">Idade:</span>
                <strong className="text-slate-800 dark:text-white">{selectedCandidateDetail.idade} anos</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Local:</span>
                <strong className="text-slate-800 dark:text-white">{selectedCandidateDetail.bairro} ({selectedCandidateDetail.cidade})</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Disponibilidade:</span>
                <strong className="text-emerald-600 dark:text-emerald-400">{selectedCandidateDetail.disponibilidade}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Assiduidade:</span>
                <strong className="text-purple-600 dark:text-purple-400">{selectedCandidateDetail.assiduidade}%</strong>
              </div>
            </div>

            {/* Bio e Apresentação */}
            <div>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block mb-1">
                Apresentação Profissional:
              </span>
              <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed bg-slate-50 dark:bg-white/[0.02] p-3 rounded-xl border border-slate-100 dark:border-white/5">
                {selectedCandidateDetail.bio}
              </p>
            </div>

            {/* Badges e Certificados Validados */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                Badges Oficiais &amp; Certificados Digitais Validados:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedCandidateDetail.badges.map((b, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-purple-200/60 dark:border-purple-500/30 bg-purple-50/50 dark:bg-purple-950/30 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900 dark:text-white">
                        <Award className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        <span>{b.title}</span>
                      </div>
                      <span className="text-xs font-bold text-purple-700 dark:text-purple-300 font-mono">
                        {b.score}%
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono block">
                      Código de Autenticidade: {b.code}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rota de Ônibus */}
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <Bus className="w-4 h-4 text-emerald-600 shrink-0" />
              <span><strong>Logística URBS/Comec:</strong> {selectedCandidateDetail.rotaOnibus} ({selectedCandidateDetail.tempoDeslocamento})</span>
            </div>

            {/* Rodapé do Modal com Ação de Convite */}
            <div className="pt-3 flex justify-end gap-2 border-t border-slate-100 dark:border-white/10">
              <button
                type="button"
                onClick={() => setSelectedCandidateDetail(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-zinc-400 text-xs font-bold cursor-pointer"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetCand = selectedCandidateDetail;
                  setSelectedCandidateDetail(null);
                  setSelectedCandidateForInvite(targetCand);
                }}
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Convidar para Processo Seletivo</span>
              </button>
            </div>

          </div>
        </div>
  );
}
