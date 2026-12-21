'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import LoginPage from '@/components/LoginPage';
import { useApp } from '@/context/AppContext';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import {
  FileText,
  Printer,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Award,
  BookOpen,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Calendar,
  Share2,
  Check,
  Edit3,
  Plus,
  User
} from 'lucide-react';

const FORM_LABEL_CLASS = 'block text-xs font-bold text-slate-700 dark:text-zinc-200 mb-1.5';
const FORM_INPUT_CLASS =
  'w-full bg-slate-50 dark:bg-[#171126] border border-slate-300 dark:border-purple-500/30 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 font-medium focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition';

export default function CurriculoPage() {
  const { student, currentUser, badges, isAuthenticated } = useApp();

  // Form states initialized with student data
  const [nome, setNome] = useState(student?.nome || 'Lucas Silva Oliveira');
  const [email, setEmail] = useState(student?.email || 'lucas.silva.curitiba@email.com');
  const [telefone, setTelefone] = useState(student?.telefoneMasked || '(41) 98765-4321');
  const [cidadeBairro, setCidadeBairro] = useState(
    `${student?.endereco?.bairro || 'CIC'}, ${student?.endereco?.cidade || 'Curitiba'} - ${student?.endereco?.estado || 'PR'}`
  );
  const [idade, setIdade] = useState(student?.idade ? `${student.idade} anos` : '17 anos');
  const [objetivo, setObjetivo] = useState(
    'Busco oportunidade como Jovem Aprendiz ou Estagiário nas áreas Administrativa, Atendimento ao Cliente ou Tecnologia. Comprometido com aprendizado contínuo, pontualidade e resolução proativa de problemas.'
  );
  const [escolaridade, setEscolaridade] = useState(
    `${student?.escolaridade || 'Ensino Médio'} • ${student?.turnoEscola || 'Turno Manhã'} (Em andamento)`
  );
  const [instituicao, setInstituicao] = useState('Colégio Estadual do Paraná (CEP)');
  const [competencias, setCompetencias] = useState([
    'Comunicação Não-Violenta e Empatia',
    'Microsoft Excel & Google Planilhas',
    'Organização de Rotinas e Documentos',
    'Informática Básica e Segurança da Informação',
    'Pontualidade e Trabalho em Equipe',
    'Gestão do Tempo e Foco'
  ]);
  const [novaCompetencia, setNovaCompetencia] = useState('');
  const [copied, setCopied] = useState(false);

  // Badges conquistados pelo estudante
  const earnedBadges = student?.badgesEarned?.map((eb) => {
    const badgeInfo = badges.find((b) => b.id === eb.badgeId);
    return {
      ...eb,
      info: badgeInfo
    };
  }) || [];

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleAddCompetencia = () => {
    if (novaCompetencia.trim() && !competencias.includes(novaCompetencia.trim())) {
      setCompetencias([...competencias, novaCompetencia.trim()]);
      setNovaCompetencia('');
    }
  };

  const handleRemoveCompetencia = (index: number) => {
    setCompetencias(competencias.filter((_, i) => i !== index));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <Header />
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <LoginPage />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] py-6 sm:py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      {/* Controles e Cabeçalho - Ocultos na Impressão via CSS */}
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8 print:hidden">
        {/* Barra superior de navegação */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/vagas"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-zinc-300 hover:text-purple-700 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>Voltar ao Mapa de Vagas</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#171126] hover:bg-slate-100 dark:hover:bg-[#201738] text-slate-700 dark:text-zinc-200 border border-slate-300 dark:border-purple-500/30 text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />}
              <span>{copied ? 'Link Copiado!' : 'Compartilhar'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-purple-700 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-950/30 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4 text-purple-100" />
              <span>Imprimir / Salvar em PDF</span>
            </button>
          </div>
        </div>

        {/* Hero Banner do Gerador */}
        <div className="w-full bg-white dark:bg-[#110E1B] border border-slate-200 dark:border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-sm dark:shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-purple-50 dark:bg-[#171126] border border-purple-200 dark:border-purple-500/30 px-3 py-1 rounded-full text-xs font-semibold text-purple-800 dark:text-zinc-200">
                  <FileText className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  <span>Currículo Oficial SkillHub</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-[#171126] border border-amber-200 dark:border-amber-500/30 px-3 py-1 rounded-full text-xs font-semibold text-amber-800 dark:text-amber-200">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                  <span>Padrão Aceito pelos RHs de Curitiba &amp; RMC</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Gerador de Currículo Inteligente
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                Personalize seus dados abaixo. Seus selos e cursos concluídos na plataforma SkillHub são integrados automaticamente para valorizar seu perfil junto aos recrutadores.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-[#171126] border border-slate-200 dark:border-[#2D1B4E] rounded-2xl px-5 py-4 shrink-0 flex flex-row md:flex-col items-center justify-between md:justify-center gap-2 text-center min-w-[180px]">
              <div className="text-2xl sm:text-3xl font-black text-purple-700 dark:text-purple-300">
                {earnedBadges.length}
              </div>
              <div className="text-xs font-semibold text-slate-600 dark:text-zinc-400">
                {earnedBadges.length === 1 ? 'Selo Integrado' : 'Selos Integrados'}
              </div>
            </div>
          </div>
        </div>

        {/* Painel de Edição Rápida */}
        <div className="bg-white dark:bg-[#110E1B] border border-slate-200 dark:border-purple-500/25 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-slate-200 dark:border-[#2D1B4E]/60">
            <div className="flex items-center gap-2.5">
              <ProfileAvatar
                avatarUrl={currentUser?.avatarUrl || student?.avatarUrl}
                name={nome}
                size="xs"
                shape="circle"
              />
              <Edit3 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Personalização Rápida dos Seus Dados
              </h2>
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              As alterações atualizam a folha A4 em tempo real
            </span>
          </div>

          {/* Subseção 1: Contato e Localização */}
          <div className="space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
              <User className="w-3.5 h-3.5" />
              <span>Contato &amp; Identificação</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={FORM_LABEL_CLASS}>Nome Completo</label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
              <div>
                <label className={FORM_LABEL_CLASS}>E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
              <div>
                <label className={FORM_LABEL_CLASS}>Telefone / WhatsApp</label>
                <input
                  type="text"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className={FORM_LABEL_CLASS}>Bairro, Cidade - UF</label>
                <input
                  type="text"
                  value={cidadeBairro}
                  onChange={(e) => setCidadeBairro(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
              <div>
                <label className={FORM_LABEL_CLASS}>Idade</label>
                <input
                  type="text"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Subseção 2: Formação e Objetivo */}
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#2D1B4E]/60">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Formação &amp; Objetivo Profissional</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={FORM_LABEL_CLASS}>Instituição de Ensino</label>
                <input
                  type="text"
                  value={instituicao}
                  onChange={(e) => setInstituicao(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
              <div>
                <label className={FORM_LABEL_CLASS}>Escolaridade &amp; Turno</label>
                <input
                  type="text"
                  value={escolaridade}
                  onChange={(e) => setEscolaridade(e.target.value)}
                  className={FORM_INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className={FORM_LABEL_CLASS}>Objetivo Profissional</label>
              <textarea
                rows={3}
                value={objetivo}
                onChange={(e) => setObjetivo(e.target.value)}
                className={`${FORM_INPUT_CLASS} resize-y leading-relaxed`}
              />
            </div>
          </div>

          {/* Subseção 3: Competências e Habilidades */}
          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#2D1B4E]/60">
            <label className={FORM_LABEL_CLASS}>
              Competências e Habilidades (Clique no × para remover ou adicione novas)
            </label>
            <div className="flex flex-wrap gap-2">
              {competencias.map((comp, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-purple-100 dark:bg-purple-950/70 border border-purple-300 dark:border-purple-500/40 text-purple-900 dark:text-purple-100 px-3 py-1.5 rounded-lg text-xs font-semibold"
                >
                  <span>{comp}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveCompetencia(idx)}
                    aria-label={`Remover ${comp}`}
                    className="text-purple-600 dark:text-purple-300 hover:text-rose-600 dark:hover:text-rose-400 font-bold ml-1 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <input
                type="text"
                placeholder="Ex: Atendimento ao Cliente, Organização, Excel..."
                value={novaCompetencia}
                onChange={(e) => setNovaCompetencia(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddCompetencia()}
                className={FORM_INPUT_CLASS}
              />
              <button
                type="button"
                onClick={handleAddCompetencia}
                className="px-4 py-2.5 bg-purple-700 hover:bg-purple-600 text-white rounded-xl text-xs font-bold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Adicionar</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* PRÉVIA DO CURRÍCULO (PADRÃO A4 IMPRESSO / ATS FRIENDLY) */}
      {/* ===================================================== */}
      <div className="max-w-4xl mx-auto mt-8">
        <div className="flex items-center justify-center gap-1.5 mb-3 print:hidden text-xs font-medium text-slate-600 dark:text-zinc-400">
          <FileText className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          <span>Prévia da folha A4 formatada para leitura humana e sistemas ATS de RH:</span>
        </div>

        <div
          id="curriculo-a4"
          className="bg-white text-zinc-900 rounded-2xl print:rounded-none shadow-2xl p-8 sm:p-12 border border-zinc-200 print:border-none print:shadow-none print:p-0 space-y-6 text-sm"
        >
          {/* Cabeçalho do Currículo */}
          <div className="border-b-2 border-purple-600 pb-5">
            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
              {nome}
            </h1>
            <p className="text-sm font-semibold text-purple-700 mt-1">
              Candidato a Jovem Aprendiz / Estágio / Primeiro Emprego
            </p>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-3 text-xs text-zinc-600">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                {cidadeBairro}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-zinc-400" />
                {telefone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-zinc-400" />
                {email}
              </span>
              <span>•</span>
              <span>{idade}</span>
            </div>
          </div>

          {/* 1. Objetivo Profissional */}
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold text-purple-900 uppercase tracking-widest border-b border-zinc-200 pb-1">
              1. Objetivo Profissional
            </h2>
            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed text-justify">
              {objetivo}
            </p>
          </div>

          {/* 2. Formação Acadêmica */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-purple-900 uppercase tracking-widest border-b border-zinc-200 pb-1">
              2. Formação Acadêmica
            </h2>
            <div className="flex justify-between items-baseline">
              <div>
                <p className="font-bold text-zinc-900 text-xs sm:text-sm">{escolaridade}</p>
                <p className="text-xs text-zinc-600">{instituicao} • Curitiba, PR</p>
              </div>
              <span className="text-[11px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                Previsão de Conclusão: 2026
              </span>
            </div>
          </div>

          {/* 3. Cursos e Certificações SkillHub */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-1">
              <h2 className="text-xs font-bold text-purple-900 uppercase tracking-widest">
                3. Cursos Concluídos &amp; Selos de Competência (SkillHub Curitiba)
              </h2>
              <span className="text-[10px] text-zinc-500 font-medium">
                Autenticidade via Código Verificador
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {earnedBadges.length > 0 ? (
                earnedBadges.map((badge, i) => (
                  <div
                    key={i}
                    className="border border-zinc-200 rounded-lg p-2.5 bg-zinc-50/60 flex items-start gap-2.5"
                  >
                    <div className="w-7 h-7 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-zinc-900 leading-tight">
                        {badge.info?.title || badge.badgeId}
                      </p>
                      <p className="text-[11px] text-zinc-600">
                        Carga Horária: {badge.info?.workloadHours || 12}h • Nota: {badge.score}%
                      </p>
                      <p className="text-[10px] text-purple-700 font-mono">
                        Cód: {badge.code || 'SKILL-PR-2026'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="border border-zinc-200 rounded-lg p-2.5 bg-zinc-50/60 flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-zinc-900">
                      Rotinas Administrativas e Processos de Escritório
                    </p>
                    <p className="text-[11px] text-zinc-600">Carga Horária: 12h • Nota: 100%</p>
                    <p className="text-[10px] text-purple-700 font-mono">Cód: SKILL-ADM-8821</p>
                  </div>
                </div>
              )}

              {/* Segundo curso padrão se tiver apenas 1 */}
              {earnedBadges.length <= 1 && (
                <div className="border border-zinc-200 rounded-lg p-2.5 bg-zinc-50/60 flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-zinc-900">
                      Microsoft Excel &amp; Planilhas para Escritório
                    </p>
                    <p className="text-[11px] text-zinc-600">Carga Horária: 16h • Nota: 95%</p>
                    <p className="text-[10px] text-purple-700 font-mono">Cód: SKILL-XLS-9410</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4. Competências e Habilidades */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-purple-900 uppercase tracking-widest border-b border-zinc-200 pb-1">
              4. Competências &amp; Ferramentas
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {competencias.map((comp, idx) => (
                <span
                  key={idx}
                  className="bg-zinc-100 text-zinc-800 border border-zinc-300 text-xs px-2.5 py-1 rounded font-medium"
                >
                  ✓ {comp}
                </span>
              ))}
            </div>
          </div>

          {/* 5. Informações Complementares */}
          <div className="space-y-1.5 pt-1">
            <h2 className="text-xs font-bold text-purple-900 uppercase tracking-widest border-b border-zinc-200 pb-1">
              5. Informações Complementares
            </h2>
            <ul className="text-xs text-zinc-700 space-y-1 list-disc list-inside">
              <li>Disponibilidade para início imediato no contraturno escolar (tarde ou manhã).</li>
              <li>Fácil acesso ao transporte público (linhas RMC e URBS / Terminais CIC, Pinheirinho e Portão).</li>
              <li>Participação ativa em projetos escolares de inovação e cidadania.</li>
            </ul>
          </div>

          {/* Rodapé de autenticação */}
          <div className="pt-4 border-t border-zinc-200 text-center text-[10px] text-zinc-400">
            Currículo gerado e validado pela plataforma SkillHub (Curitiba &amp; RMC) • Empregabilidade Jovem
          </div>
        </div>
      </div>
    </div>
  );
}
