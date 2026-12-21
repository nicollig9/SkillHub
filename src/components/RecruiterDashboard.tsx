'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { BAIRROS_CURITIBA } from '@/data/mockData';
import {
  buildDefaultTriagemCandidateForVacancy,
  buildKanbanCandidateFromInvite,
  filterActiveCandidates,
  filterKanbanCandidates,
} from '@/domain/recruitmentMatching';
import { RecruiterPublishVacancyTab } from '@/components/recruiter/RecruiterPublishVacancyTab';
import { RecruiterEmployerBrandTab } from '@/components/recruiter/RecruiterEmployerBrandTab';
import {
  RecruiterCandidateDetailModal,
  RecruiterCompanyEditModal,
  RecruiterInviteCandidateModal,
  RecruiterKanbanNotesModal,
} from '@/components/recruiter/RecruiterModals';
import { RecruiterActiveSearchTab } from '@/components/recruiter/RecruiterActiveSearchTab';
import { RecruiterKanbanTab } from '@/components/recruiter/RecruiterKanbanTab';
import { buildRecruiterKanbanCsv, getRecruiterCsvFilename } from '@/application/recruiterExport';
import { JobVacancy, Badge } from '@/types';
import { 
  Building2, 
  PlusCircle, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Award, 
  MapPin, 
  UserCheck, 
  Clock, 
  DollarSign, 
  Filter, 
  ArrowRight,
  ArrowLeft,
  Sparkles, 
  Lock, 
  Mail, 
  Phone,
  Bus,
  Users,
  Briefcase,
  Calendar,
  Check,
  Send,
  Sliders,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Download,
  FileSpreadsheet,
  Edit3,
  Trash2,
  X,
  MessageSquare,
  CheckCircle,
  TrendingUp,
  UserPlus,
  Building,
  BookmarkCheck,
  Star,
  FileText
} from 'lucide-react';

import {
  ActiveSearchCandidate,
  CompanyPreset,
  KanbanCandidate,
  KanbanStage,
  REAL_COMPANIES_RMC,
  REALISTIC_CANDIDATES_RMC,
} from '@/data/recruiterMockData';
export type { KanbanStage, KanbanCandidate, ActiveSearchCandidate };

export default function RecruiterDashboard() {
  const { student, vagas, badges, applications, addNewVacancy, currentUser, showToast, isDemoMode } = useApp();

  // Abas do Gestor (apenas 4, com ícone limpo lucide-react sem emoji duplicado)
  const [activeTab, setActiveTab] = useState<'PUBLICAR_VAGA' | 'BUSCA_ATIVA' | 'KANBAN' | 'MARCA_EMPREGADORA'>('PUBLICAR_VAGA');

  // =========================================================================
  // 1. DADOS REAIS DA EMPRESA (DEFAULT: RENAULT DO BRASIL S.A.)
  // =========================================================================
  const [companyData, setCompanyData] = useState<CompanyPreset>(REAL_COMPANIES_RMC[0]);
  const [showEditCompanyModal, setShowEditCompanyModal] = useState(false);

  // Sincroniza dados reais da empresa autenticada no Supabase (quando fora do modo demo)
  useEffect(() => {
    const emp = currentUser?.empresaData;
    if (!emp || isDemoMode) return;
    setCompanyData((prev) => ({
      ...prev,
      cnpj: emp.cnpj || prev.cnpj,
      razaoSocial: emp.razaoSocial || prev.razaoSocial,
      nomeFantasia: emp.nomeFantasia || emp.razaoSocial || prev.nomeFantasia,
      bairro: currentUser?.bairro || prev.bairro,
      emailCorporativo: currentUser?.email || prev.emailCorporativo,
      responsavelRH: emp.responsavelRh || prev.responsavelRH,
    }));
  }, [currentUser, isDemoMode]);

  // Formulário de Edição do Modal
  const [editCnpj, setEditCnpj] = useState(companyData.cnpj);
  const [editRazao, setEditRazao] = useState(companyData.razaoSocial);
  const [editFantasia, setEditFantasia] = useState(companyData.nomeFantasia);
  const [editBairro, setEditBairro] = useState(companyData.bairro);
  const [editCidade, setEditCidade] = useState(companyData.cidade);
  const [editPorte, setEditPorte] = useState(companyData.porte);
  const [editRamo, setEditRamo] = useState(companyData.ramo);
  const [editResp, setEditResp] = useState(companyData.responsavelRH);
  const [editEmail, setEditEmail] = useState(companyData.emailCorporativo);
  const [editCotaAprendiz, setEditCotaAprendiz] = useState(companyData.cotaAprendizagem);
  const [editCotaPCD, setEditCotaPCD] = useState(companyData.cotaPCD);

  // =========================================================================
  // 2. ASSISTENTE DE PUBLICAÇÃO DE VAGAS EM 3 PASSOS
  // =========================================================================
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [vagaCargo, setVagaCargo] = useState('Jovem Aprendiz em Logística Industrial');
  const [vagaTipo, setVagaTipo] = useState<'Jovem Aprendiz' | 'Estagiário' | 'Primeiro Emprego'>('Jovem Aprendiz');
  const [vagaFormato, setVagaFormato] = useState<'Presencial' | 'Híbrido' | 'Remoto'>('Presencial');
  const [vagaBairro, setVagaBairro] = useState('São José dos Pinhais');
  const [vagaTurno, setVagaTurno] = useState('Manhã (08:00 às 14:00)');
  const [vagaHoras, setVagaHoras] = useState('6');
  const [vagaDescricao, setVagaDescricao] = useState(
    'Apoio nas rotinas de conferência de inventário, organização de documentos de expedição e uso do sistema de gestão integrada no Polo Automotivo de São José dos Pinhais. O aprendiz contará com mentoria técnica dedicada e formação teórica semanal.'
  );

  const [vagaBadges, setVagaBadges] = useState<string[]>([
    'Excel & Ferramentas Digitais',
    'Logística Básica & Estoque',
    'Segurança no Trabalho & 5S'
  ]);
  const [vagaEscolaridade, setVagaEscolaridade] = useState('Ensino Médio Cursando (ou Concluído)');
  const [vagaFaixaEtaria, setVagaFaixaEtaria] = useState('14 a 24 anos (Lei da Aprendizagem)');

  const [vagaSalario, setVagaSalario] = useState('1280');
  const [vagaBeneficios, setVagaBeneficios] = useState<string[]>([
    'Vale-Transporte (URBS / Comec Integral)',
    'Refeitório no Local',
    'Seguro de Vida em Grupo',
    'Plano Odontológico',
    'Trilha de Capacitação Contínua SkillHub'
  ]);

  const [publishFeedback, setPublishFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // =========================================================================
  // 3. BUSCA ATIVA DE CANDIDATOS (BANCO DE TALENTOS)
  // =========================================================================
  const [activeCandidates, setActiveCandidates] = useState<ActiveSearchCandidate[]>(REALISTIC_CANDIDATES_RMC);
  const [filtroTexto, setFiltroTexto] = useState('');
  const [filtroBairro, setFiltroBairro] = useState('TODOS');
  const [filtroBadge, setFiltroBadge] = useState('TODOS');
  const [filtroTurno, setFiltroTurno] = useState('TODOS');
  const [filtroScoreMin, setFiltroScoreMin] = useState('0');
  const [filtroModalidade, setFiltroModalidade] = useState('TODOS');

  // Modais de Visualização e Convite
  const [selectedCandidateDetail, setSelectedCandidateDetail] = useState<ActiveSearchCandidate | null>(null);
  const [selectedCandidateForInvite, setSelectedCandidateForInvite] = useState<ActiveSearchCandidate | null>(null);
  const [inviteVagaSelect, setInviteVagaSelect] = useState('Jovem Aprendiz em Logística Industrial — SJP');
  const [inviteDate, setInviteDate] = useState('2026-11-25');
  const [inviteTime, setInviteTime] = useState('14:30');
  const [inviteMensagem, setInviteMensagem] = useState(
    'Olá! Ficamos muito impressionados com as suas Badges conquistadas na SkillHub e seu perfil alinhado com nossa cultura. Gostaria de convidá-lo(a) para a etapa de entrevistas com nossa equipe de Gente & Gestão!'
  );

  // =========================================================================
  // 4. KANBAN ATS (4 COLUNAS: TRIAGEM, ENTREVISTA, TESTE, CONTRATADO)
  // =========================================================================
  const [vagaFiltroKanban, setVagaFiltroKanban] = useState<string>('TODAS');
  const [kanbanItems, setKanbanItems] = useState<KanbanCandidate[]>([
    {
      id: 'kb-1',
      nomeMascarado: 'Lucas S. O.',
      nomeCompleto: 'Lucas Silva Oliveira',
      idade: 17,
      bairro: 'CIC',
      cidade: 'Curitiba',
      escolaridade: 'Ensino Médio (2º Ano)',
      rotaOnibus: 'Expresso Pinheirinho/CIC (15 min)',
      compatibilidade: 97,
      vagaTitulo: 'Jovem Aprendiz Administrativo',
      status: 'TRIAGEM',
      badgesPrincipais: ['Excel & Ferramentas Digitais', 'Atendimento ao Cliente'],
      anotacoes: 'Excelente pontuação no quiz de Excel (96%). Perfil comunicativo e focado.'
    },
    {
      id: 'kb-2',
      nomeMascarado: 'Beatriz M. R.',
      nomeCompleto: 'Beatriz Mendes Rocha',
      idade: 18,
      bairro: 'Portão',
      cidade: 'Curitiba',
      escolaridade: 'Técnico em Administração (IFPR)',
      rotaOnibus: 'Ligeirão Portão / CIC (12 min)',
      compatibilidade: 98,
      vagaTitulo: 'Estagiário de RH & Gente',
      status: 'ENTREVISTA',
      badgesPrincipais: ['Rotinas Administrativas', 'Excel Avançado'],
      dataEntrevista: '22/11/2026',
      horarioEntrevista: '10:00',
      anotacoes: 'Entrevista marcada com a coordenadora de RH. Boa articulação verbal.'
    },
    {
      id: 'kb-3',
      nomeMascarado: 'Larissa P. N.',
      nomeCompleto: 'Larissa Prado Nogueira',
      idade: 18,
      bairro: 'São José dos Pinhais',
      cidade: 'São José dos Pinhais (RMC)',
      escolaridade: 'Técnico em Logística (SENAI SJP)',
      rotaOnibus: 'Linha Direta SJP / Aeroporto (10 min)',
      compatibilidade: 99,
      vagaTitulo: 'Jovem Aprendiz em Logística Industrial',
      status: 'TESTE_GESTOR',
      badgesPrincipais: ['Logística Básica', 'Excel & Ferramentas Digitais', '5S'],
      anotacoes: 'Aprovada com nota 9.5 no teste prático de inventário no Excel. Encaminhada ao Gestor de Logística.'
    },
    {
      id: 'kb-4',
      nomeMascarado: 'Gabriel T. L.',
      nomeCompleto: 'Gabriel Torres Lima',
      idade: 18,
      bairro: 'Araucária',
      cidade: 'Araucária (RMC)',
      escolaridade: 'Ensino Médio Completo',
      rotaOnibus: 'Linha Direta Araucária / CIC (20 min)',
      compatibilidade: 94,
      vagaTitulo: 'Jovem Aprendiz em Logística Industrial',
      status: 'CONTRATADO',
      badgesPrincipais: ['Segurança no Trabalho', 'Logística Básica'],
      anotacoes: 'Contrato assinado em 14/11/2026. Integração agendada para 01/12/2026.'
    },
    {
      id: 'kb-5',
      nomeMascarado: 'Juliana F. B.',
      nomeCompleto: 'Juliana Fernandes Barbosa',
      idade: 17,
      bairro: 'Boqueirão',
      cidade: 'Curitiba',
      escolaridade: 'Ensino Médio (2º Ano)',
      rotaOnibus: 'Circular Sul (18 min)',
      compatibilidade: 96,
      vagaTitulo: 'Jovem Aprendiz Administrativo',
      status: 'ENTREVISTA',
      badgesPrincipais: ['Atendimento ao Cliente', 'Comunicação Assertiva'],
      dataEntrevista: '24/11/2026',
      horarioEntrevista: '14:30',
      anotacoes: 'Agendada entrevista presencial no escritório regional.'
    }
  ]);

  // Modal para Adicionar Anotação / Agendar Entrevista no Kanban
  const [editingKanbanCandidate, setEditingKanbanCandidate] = useState<KanbanCandidate | null>(null);
  const [kanbanNoteInput, setKanbanNoteInput] = useState('');
  const [kanbanDateInput, setKanbanDateInput] = useState('');
  const [kanbanTimeInput, setKanbanTimeInput] = useState('');

  // =========================================================================
  // 5. PERFIL DA MARCA EMPREGADORA (EMPLOYER BRANDING)
  // =========================================================================
  const [marcaDescricao, setMarcaDescricao] = useState(
    'No Complexo Industrial Ayrton Senna da Renault do Brasil, acreditamos que investir nos jovens de Curitiba e Região Metropolitana é moldar o futuro da mobilidade sustentável e da tecnologia. Nosso programa oferece mentoria individualizada com engenheiros e líderes de projeto, incentivo aos estudos e rota real de efetivação.'
  );
  const [marcaBeneficiosTexto, setMarcaBeneficiosTexto] = useState(
    'Bolsa competitiva alinhada às melhores práticas da indústria automobilística, Vale-Transporte integral URBS/Comec com frotas dedicadas para unidades fabris, alimentação nos restaurantes internos da fábrica, seguro de vida em grupo, recesso escolar garantido em períodos de provas e acesso integral à plataforma SkillHub.'
  );
  const [marcaTaxaEfetivacao, setMarcaTaxaEfetivacao] = useState(78);
  const [marcaJovensFormados, setMarcaJovensFormados] = useState(184);

  // Lista de Vagas Ativas da Empresa para o Seletor
  const companyVacancies = useMemo(() => {
    return [
      { id: 'vaga-01', titulo: 'Jovem Aprendiz em Logística Industrial', bairro: 'São José dos Pinhais (RMC)', visualizacoes: 412, inscritos: 18, status: 'Ativa' },
      { id: 'vaga-02', titulo: 'Jovem Aprendiz Administrativo', bairro: 'CIC / Curitiba', visualizacoes: 350, inscritos: 14, status: 'Ativa' },
      { id: 'vaga-03', titulo: 'Estagiário de RH & Gente', bairro: 'São José dos Pinhais (RMC)', visualizacoes: 290, inscritos: 9, status: 'Ativa' },
      { id: 'vaga-04', titulo: 'Estagiário de Engenharia & Qualidade', bairro: 'Complexo Ayrton Senna', visualizacoes: 520, inscritos: 22, status: 'Ativa' }
    ];
  }, []);

  // Handlers do Modal de Edição da Empresa
  const handleOpenEditCompanyModal = () => {
    setEditCnpj(companyData.cnpj);
    setEditRazao(companyData.razaoSocial);
    setEditFantasia(companyData.nomeFantasia);
    setEditBairro(companyData.bairro);
    setEditCidade(companyData.cidade);
    setEditPorte(companyData.porte);
    setEditRamo(companyData.ramo);
    setEditResp(companyData.responsavelRH);
    setEditEmail(companyData.emailCorporativo);
    setEditCotaAprendiz(companyData.cotaAprendizagem);
    setEditCotaPCD(companyData.cotaPCD);
    setShowEditCompanyModal(true);
  };

  const handleApplyPreset = (preset: CompanyPreset) => {
    setEditCnpj(preset.cnpj);
    setEditRazao(preset.razaoSocial);
    setEditFantasia(preset.nomeFantasia);
    setEditBairro(preset.bairro);
    setEditCidade(preset.cidade);
    setEditPorte(preset.porte);
    setEditRamo(preset.ramo);
    setEditResp(preset.responsavelRH);
    setEditEmail(preset.emailCorporativo);
    setEditCotaAprendiz(preset.cotaAprendizagem);
    setEditCotaPCD(preset.cotaPCD);
  };

  const handleSaveCompanyData = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: CompanyPreset = {
      cnpj: editCnpj,
      razaoSocial: editRazao,
      nomeFantasia: editFantasia,
      bairro: editBairro,
      cidade: editCidade,
      porte: editPorte,
      ramo: editRamo,
      responsavelRH: editResp,
      emailCorporativo: editEmail,
      cotaAprendizagem: editCotaAprendiz,
      cotaPCD: editCotaPCD
    };
    setCompanyData(updated);
    setShowEditCompanyModal(false);
    showToast('Cadastro Atualizado!', `Dados da empresa ${editFantasia} homologados com sucesso!`, 'success');
  };

  // Toggle de Badges no Passo 2
  const handleToggleBadge = (badgeName: string) => {
    setVagaBadges((prev) =>
      prev.includes(badgeName) ? prev.filter((b) => b !== badgeName) : [...prev, badgeName]
    );
  };

  // Toggle de Benefícios no Passo 3
  const handleToggleBeneficio = (ben: string) => {
    setVagaBeneficios((prev) =>
      prev.includes(ben) ? prev.filter((b) => b !== ben) : [...prev, ben]
    );
  };

  // Publicar Nova Vaga no AppContext
  const handlePublishVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    setPublishFeedback(null);

    if (!vagaCargo.trim() || !vagaDescricao.trim()) {
      setPublishFeedback({
        type: 'error',
        message: 'Por favor, preencha o título do cargo e a descrição das atividades antes de publicar.'
      });
      return;
    }

    const result = addNewVacancy({
      idEmpresa: currentUser?.empresaData?.idEmpresa || 101,
      empresaNome: companyData.nomeFantasia || companyData.razaoSocial,
      empresaCnpjMasked: companyData.cnpj,
      titulo: vagaCargo,
      tipoVaga: vagaTipo,
      descricao: vagaDescricao,
      bairro: vagaBairro,
      cidade: companyData.cidade.includes('Curitiba') ? 'Curitiba' : companyData.cidade,
      remuneracao: Number(vagaSalario) || 1280,
      beneficios: vagaBeneficios,
      cargaHorariaDiaria: Number(vagaHoras) || 6,
      horario: vagaTurno,
      status: 'ATIVA',
      badgesRequeridas: vagaBadges
    });

    if (result.success) {
      setPublishFeedback({
        type: 'success',
        message: `Vaga de "${vagaCargo}" homologada e publicada com sucesso! Ela já está visível para os jovens no Mapa de Vagas da RMC.`
      });
      showToast('Vaga Publicada com Sucesso!', `A oportunidade foi adicionada ao Mapa da RMC e ao painel da ${companyData.nomeFantasia}.`, 'success');

      // Adiciona um candidato exemplo na Triagem do Kanban (regra no domínio)
      setKanbanItems((prev) => [
        buildDefaultTriagemCandidateForVacancy({
          vagaCargo,
          vagaBairro,
          companyCidade: companyData.cidade,
          vagaEscolaridade,
          vagaBadges,
        }),
        ...prev,
      ]);

      setStep(1);
    } else {
      setPublishFeedback({
        type: 'error',
        message: result.message || 'Inconsistência identificada nas diretrizes da Lei da Aprendizagem ou Estágio.'
      });
    }
  };

  // Enviar Convite de Entrevista na Busca Ativa
  const handleSendInterviewInvite = () => {
    if (!selectedCandidateForInvite) return;

    setActiveCandidates((prev) =>
      prev.map((c) =>
        c.id === selectedCandidateForInvite.id ? { ...c, conviteEnviado: true } : c
      )
    );

    // Adiciona o candidato diretamente ao Kanban na coluna de Entrevista (regra no domínio)
    const newKanban: KanbanCandidate = buildKanbanCandidateFromInvite({
      candidate: selectedCandidateForInvite,
      vagaTitulo: inviteVagaSelect,
      inviteDate,
      inviteTime,
      companyName: companyData.nomeFantasia,
      inviteMessage: inviteMensagem,
    });

    setKanbanItems((prev) => [newKanban, ...prev]);

    showToast(
      'Convite de Processo Seletivo Enviado!',
      `Convite enviado para ${selectedCandidateForInvite.nomeCompleto} com notificação no painel do aluno.`,
      'success'
    );
    setSelectedCandidateForInvite(null);
  };

  // Movimentar Candidato no Funil Kanban
  const handleMoveKanban = (id: string, nextStatus: KanbanStage) => {
    setKanbanItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    const stageNames: Record<KanbanStage, string> = {
      TRIAGEM: 'Triagem (Match IA)',
      ENTREVISTA: 'Entrevista RH',
      TESTE_GESTOR: 'Teste Prático / Gestor',
      CONTRATADO: 'Proposta / Contratado'
    };
    showToast('Etapa Atualizada', `Candidato avançou para "${stageNames[nextStatus]}"!`, 'info');
  };

  // Reprovar Candidato no Kanban com Feedback Ético
  const handleRejectCandidate = (id: string) => {
    setKanbanItems((prev) => prev.filter((item) => item.id !== id));
    showToast('Candidato Encaminhado', 'Candidato arquivado com feedback de incentivo para continuar estudando na SkillHub.', 'info');
  };

  // Salvar Anotação e Entrevista no Kanban
  const handleSaveKanbanDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingKanbanCandidate) return;

    setKanbanItems((prev) =>
      prev.map((item) =>
        item.id === editingKanbanCandidate.id
          ? {
              ...item,
              anotacoes: kanbanNoteInput,
              dataEntrevista: kanbanDateInput || item.dataEntrevista,
              horarioEntrevista: kanbanTimeInput || item.horarioEntrevista
            }
          : item
      )
    );
    showToast('Anotações Salvas', 'Informações internas registradas no histórico do candidato!', 'success');
    setEditingKanbanCandidate(null);
  };

  // Exportar Relatório RH em CSV Real
  const handleExportCSV = () => {
    const csvContent = buildRecruiterKanbanCsv(companyData.nomeFantasia, kanbanItems);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', getRecruiterCsvFilename(companyData.nomeFantasia));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Relatório Gerado!', 'Planilha CSV exportada com sucesso contendo todos os dados do processo.', 'success');
  };

  // Filtragem Dinâmica da Busca Ativa (centralizada no domínio)
  const filteredCandidates = useMemo(() => {
    return filterActiveCandidates(activeCandidates, {
      texto: filtroTexto,
      bairro: filtroBairro,
      modalidade: filtroModalidade,
      badge: filtroBadge,
      turno: filtroTurno,
      scoreMin: Number(filtroScoreMin),
    });
  }, [activeCandidates, filtroTexto, filtroBairro, filtroModalidade, filtroBadge, filtroTurno, filtroScoreMin]);

  // Filtragem dos Cards do Kanban pela Vaga Selecionada (centralizada no domínio)
  const filteredKanbanItems = useMemo(() => {
    return filterKanbanCandidates(kanbanItems, vagaFiltroKanban);
  }, [kanbanItems, vagaFiltroKanban]);

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-16 transition-colors duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER EXECUTIVO & DADOS REAIS DA EMPRESA                              */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white border border-purple-500/20 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-purple-900/60 border border-purple-400/30 text-purple-200 text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
                <Building2 className="w-3.5 h-3.5 text-purple-300" />
                <span>Painel Corporativo • Perfil do Recrutador RH</span>
              </span>
              
              <span className="inline-flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-400/30 text-emerald-300 text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>CNPJ Verificado na Receita Federal • Cota Lei 10.097 Regular</span>
              </span>
            </div>

            <div className="pt-1">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight flex items-center gap-3">
                <span>{companyData.nomeFantasia}</span>
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/90 font-medium max-w-3xl mt-1 leading-relaxed">
                {companyData.razaoSocial} • Conectando jovens de Curitiba e RMC às melhores oportunidades de aprendizagem e estágio por proximidade e comprovação de badges.
              </p>
            </div>

            {/* Badges de Dados Reais da Empresa */}
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-purple-400" />
                <span>Sede / Unidade: <strong className="text-white font-bold">{companyData.cidade}</strong></span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-amber-400" />
                <span>Porte: <strong className="text-white font-bold">{companyData.porte}</strong></span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>CNPJ: <strong className="text-white font-mono">{companyData.cnpj}</strong></span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>RH: <strong className="text-white font-medium">{companyData.responsavelRH}</strong></span>
              </span>
            </div>
          </div>

          {/* Botões Executivos: Gerenciar Dados e Exportar CSV */}
          <div className="shrink-0 flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleOpenEditCompanyModal}
              className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02]"
              title="Editar Razão Social, CNPJ, Cidade e Cota Legal"
            >
              <Sliders className="w-4 h-4 text-amber-300" />
              <span>Gerenciar Dados &amp; CNPJ</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:scale-[1.02]"
              title="Baixar planilha CSV com os dados dos candidatos"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Relatório RH (CSV)</span>
            </button>
          </div>
        </div>

        {/* Indicadores de RH (KPIs) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10 relative z-10">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <div className="flex items-center justify-between text-[11px] text-purple-200 font-medium">
              <span>Jovens Aptos na RMC</span>
              <Users className="w-3.5 h-3.5 text-purple-300" />
            </div>
            <span className="text-xl sm:text-2xl font-black text-white mt-1 block">+1.240</span>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <div className="flex items-center justify-between text-[11px] text-purple-200 font-medium">
              <span>Cota Lei 10.097/00</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="text-xl sm:text-2xl font-black text-emerald-400 mt-1 block">7.4% (Conforme)</span>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <div className="flex items-center justify-between text-[11px] text-purple-200 font-medium">
              <span>Taxa de Efetivação</span>
              <TrendingUp className="w-3.5 h-3.5 text-amber-300" />
            </div>
            <span className="text-xl sm:text-2xl font-black text-amber-300 mt-1 block">{marcaTaxaEfetivacao}%</span>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-3.5 border border-white/10">
            <div className="flex items-center justify-between text-[11px] text-purple-200 font-medium">
              <span>Assiduidade Escolar</span>
              <Award className="w-3.5 h-3.5 text-blue-300" />
            </div>
            <span className="text-xl sm:text-2xl font-black text-white mt-1 block">98.4%</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. BARRA DE ABAS DO GESTOR (SEM ÍCONES DUPLICADOS!)                       */}
      {/* ========================================================================= */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-[#120a22] border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm">
        
        {/* Aba 1: Publicar Nova Vaga */}
        <button
          type="button"
          onClick={() => setActiveTab('PUBLICAR_VAGA')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'PUBLICAR_VAGA'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
              : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Publicar Nova Vaga</span>
        </button>

        {/* Aba 2: Busca Ativa */}
        <button
          type="button"
          onClick={() => setActiveTab('BUSCA_ATIVA')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'BUSCA_ATIVA'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
              : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Busca Ativa (Banco de Talentos)</span>
          <span className="ml-1 text-[10px] bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full font-bold">
            {activeCandidates.length}
          </span>
        </button>

        {/* Aba 3: Minhas Vagas & Candidaturas (Kanban) */}
        <button
          type="button"
          onClick={() => setActiveTab('KANBAN')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'KANBAN'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
              : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Minhas Vagas &amp; Candidaturas (Kanban)</span>
          <span className="ml-1 text-[10px] bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full font-bold">
            {kanbanItems.length}
          </span>
        </button>

        {/* Aba 4: Perfil da Marca Empregadora */}
        <button
          type="button"
          onClick={() => setActiveTab('MARCA_EMPREGADORA')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'MARCA_EMPREGADORA'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/25'
              : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Marca Empregadora</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* ABA 1: FORMULÁRIO DE PUBLICAÇÃO DE VAGA EM 3 PASSOS                       */}
      {/* ========================================================================= */}
      {activeTab === 'PUBLICAR_VAGA' && (
        <RecruiterPublishVacancyTab
          companyData={companyData}
          step={step}
          setStep={setStep}
          publishFeedback={publishFeedback}
          vagaCargo={vagaCargo}
          setVagaCargo={setVagaCargo}
          vagaTipo={vagaTipo}
          setVagaTipo={setVagaTipo}
          vagaFormato={vagaFormato}
          setVagaFormato={setVagaFormato}
          vagaBairro={vagaBairro}
          setVagaBairro={setVagaBairro}
          vagaTurno={vagaTurno}
          setVagaTurno={setVagaTurno}
          vagaHoras={vagaHoras}
          setVagaHoras={setVagaHoras}
          vagaDescricao={vagaDescricao}
          setVagaDescricao={setVagaDescricao}
          vagaBadges={vagaBadges}
          vagaEscolaridade={vagaEscolaridade}
          setVagaEscolaridade={setVagaEscolaridade}
          vagaFaixaEtaria={vagaFaixaEtaria}
          setVagaFaixaEtaria={setVagaFaixaEtaria}
          vagaSalario={vagaSalario}
          setVagaSalario={setVagaSalario}
          vagaBeneficios={vagaBeneficios}
          badges={badges}
          onToggleBadge={handleToggleBadge}
          onToggleBeneficio={handleToggleBeneficio}
          onSubmit={handlePublishVacancy}
        />
      )}

      {/* ========================================================================= */}
      {/* ABA 2: BUSCA ATIVA DE TALENTOS (POR BAIRRO, BADGES & ESCOLARIDADE)        */}
      {/* ========================================================================= */}
      {activeTab === 'BUSCA_ATIVA' && (
        <RecruiterActiveSearchTab
          filteredCandidates={filteredCandidates}
          filtroTexto={filtroTexto}
          setFiltroTexto={setFiltroTexto}
          filtroBairro={filtroBairro}
          setFiltroBairro={setFiltroBairro}
          filtroModalidade={filtroModalidade}
          setFiltroModalidade={setFiltroModalidade}
          filtroBadge={filtroBadge}
          setFiltroBadge={setFiltroBadge}
          filtroTurno={filtroTurno}
          setFiltroTurno={setFiltroTurno}
          filtroScoreMin={filtroScoreMin}
          setFiltroScoreMin={setFiltroScoreMin}
          onSelectCandidateDetail={setSelectedCandidateDetail}
          onSelectCandidateForInvite={setSelectedCandidateForInvite}
        />
      )}

      {/* ========================================================================= */}
      {/* ABA 3: MINHAS VAGAS & CANDIDATURAS (KANBAN ATS EM 4 FASES)                */}
      {/* ========================================================================= */}
      {activeTab === 'KANBAN' && (
        <RecruiterKanbanTab
          companyFantasyName={companyData.nomeFantasia}
          vagaFiltroKanban={vagaFiltroKanban}
          setVagaFiltroKanban={setVagaFiltroKanban}
          companyVacancies={companyVacancies}
          filteredKanbanItems={filteredKanbanItems}
          onMoveKanban={handleMoveKanban}
          onRejectCandidate={handleRejectCandidate}
          onEditCandidate={(item) => {
            setEditingKanbanCandidate(item);
            setKanbanNoteInput(item.anotacoes || '');
            setKanbanDateInput(item.dataEntrevista || '');
            setKanbanTimeInput(item.horarioEntrevista || '');
          }}
        />
      )}

      {/* ========================================================================= */}
      {activeTab === 'MARCA_EMPREGADORA' && (
        <RecruiterEmployerBrandTab
          companyData={companyData}
          marcaDescricao={marcaDescricao}
          setMarcaDescricao={setMarcaDescricao}
          marcaBeneficiosTexto={marcaBeneficiosTexto}
          setMarcaBeneficiosTexto={setMarcaBeneficiosTexto}
          marcaTaxaEfetivacao={marcaTaxaEfetivacao}
          setMarcaTaxaEfetivacao={setMarcaTaxaEfetivacao}
          marcaJovensFormados={marcaJovensFormados}
          setMarcaJovensFormados={setMarcaJovensFormados}
          onSaveBrand={() =>
            showToast(
              'Página da Marca Atualizada!',
              `O perfil institucional da ${companyData.nomeFantasia} foi atualizado para todos os jovens.`,
              'success'
            )
          }
        />
      )}

      <RecruiterCompanyEditModal
        isOpen={showEditCompanyModal}
        onClose={() => setShowEditCompanyModal(false)}
        editCnpj={editCnpj}
        setEditCnpj={setEditCnpj}
        editRazao={editRazao}
        setEditRazao={setEditRazao}
        editFantasia={editFantasia}
        setEditFantasia={setEditFantasia}
        editBairro={editBairro}
        setEditBairro={setEditBairro}
        editCidade={editCidade}
        setEditCidade={setEditCidade}
        editPorte={editPorte}
        setEditPorte={setEditPorte}
        editRamo={editRamo}
        setEditRamo={setEditRamo}
        editResp={editResp}
        setEditResp={setEditResp}
        editEmail={editEmail}
        setEditEmail={setEditEmail}
        editCotaAprendiz={editCotaAprendiz}
        setEditCotaAprendiz={setEditCotaAprendiz}
        editCotaPCD={editCotaPCD}
        setEditCotaPCD={setEditCotaPCD}
        onSelectPreset={handleApplyPreset}
        onSubmit={handleSaveCompanyData}
      />

      <RecruiterCandidateDetailModal
        candidate={selectedCandidateDetail}
        onClose={() => setSelectedCandidateDetail(null)}
        onInvite={(cand) => setSelectedCandidateForInvite(cand)}
      />

      {/* ========================================================================= */}
            {/* MODAIS DO RECRUTADOR (EXTRAÍDOS PARA src/components/recruiter/RecruiterModals.tsx) */}
      <RecruiterInviteCandidateModal
        candidate={selectedCandidateForInvite}
        companyName={companyData.nomeFantasia}
        inviteVagaSelect={inviteVagaSelect}
        setInviteVagaSelect={setInviteVagaSelect}
        inviteDate={inviteDate}
        setInviteDate={setInviteDate}
        inviteTime={inviteTime}
        setInviteTime={setInviteTime}
        inviteMensagem={inviteMensagem}
        setInviteMensagem={setInviteMensagem}
        onClose={() => setSelectedCandidateForInvite(null)}
        onConfirm={handleSendInterviewInvite}
      />

      <RecruiterKanbanNotesModal
        candidate={editingKanbanCandidate}
        kanbanNoteInput={kanbanNoteInput}
        setKanbanNoteInput={setKanbanNoteInput}
        kanbanDateInput={kanbanDateInput}
        setKanbanDateInput={setKanbanDateInput}
        kanbanTimeInput={kanbanTimeInput}
        setKanbanTimeInput={setKanbanTimeInput}
        onClose={() => setEditingKanbanCandidate(null)}
        onSubmit={handleSaveKanbanDetails}
      />

    </div>
  );
}
