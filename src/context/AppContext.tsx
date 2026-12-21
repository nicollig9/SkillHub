'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { UserRole, CandidateProfileType, NormalizedUserType, UserAccount, Student, JobVacancy, Badge, Application, GuardrailLog, UserCourseItem } from '@/types';
import { INITIAL_STUDENT, INITIAL_VAGAS, INITIAL_BADGES, INITIAL_APPLICATIONS, INITIAL_GUARDRAILS_LOGS } from '@/data/mockData';
import { COURSES } from '@/data/coursesData';
import { toCandidateProfileType } from '@/lib/userType';

export interface ServerProfilePayload {
  tipo: NormalizedUserType;
  role: UserRole;
  profileType?: CandidateProfileType;
  user?: {
    id?: string;
    email?: string;
    user_metadata?: Record<string, any>;
  } | null;
  aluno?: {
    id_aluno: number;
    nome: string;
    email: string;
    cpf?: string | null;
    telefone?: string | null;
    data_nascimento?: string | null;
    tempo_estudo_minutos?: number | null;
    id_endereco?: number | null;
  } | null;
  estagiario?: {
    id_estagiario: number;
    id_aluno: number;
    instituicao_ensino?: string | null;
    curso?: string | null;
    semestre?: string | null;
    area_interesse?: string | null;
    situacao?: string | null;
  } | null;
  empresa?: {
    id_empresa: number;
    razao_social: string;
    cnpj?: string | null;
    email: string;
    validado_cnpj?: boolean | null;
    id_endereco?: number | null;
  } | null;
}

export type AppView = 
  | 'INICIO'
  | 'LOGIN'
  | 'DASHBOARD'
  | 'CURSOS_DISPONIVEIS'
  | 'MEUS_CURSOS'
  | 'TRILHAS_DISPONIVEIS'
  | 'MINHAS_TRILHAS'
  | 'MINHAS_AVALIACOES'
  | 'CURSOS'
  | 'TRILHAS'
  | 'CURSO_DETALHE'
  | 'MAPA_PROXIMIDADE'
  | 'HOLERITE'
  | 'BADGES_PERFIL'
  | 'RECRUTADOR_RH'
  | 'GUARDRAILS_DER';

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  timestamp: string;
}

export interface QuizExecutionRecord {
  id_execucao: number;
  id_aluno: number;
  auth_user_id: string | null;
  id_badge: number | null;
  course_id: string;
  nota: number;
  acertos: number;
  total_questoes: number;
  aprovado: boolean;
  respostas: { id_quiz: number; selected_index: number; correct_index: number; is_correct: boolean }[];
  codigo_validacao: string | null;
  created_at: string;
  badge_titulo?: string | null;
  badge_categoria?: string | null;
  carga_horaria_minutos?: number | null;
}

export interface ServerQuizSubmitPayload {
  execucao: QuizExecutionRecord;
  badge?: {
    id_badge: number;
    course_id: string;
    titulo: string;
    categoria: string | null;
    carga_horaria_minutos: number;
  };
  badgeClaimed: boolean;
  codigoValidacao: string | null;
}

export interface UserSavedData {
  student: Student;
  completedModules: Record<string, string[]>;
  quizResults: Record<string, { score: number; passed: boolean; answers: number[]; date: string }>;
  badges: Badge[];
  applications: Application[];
  selectedCourseId: string;
  activeModuleIndex: number;
  candidateProfileType: CandidateProfileType;
  currentUser: UserAccount | null;
  cursosInscritos?: UserCourseItem[];
  badgesConquistadas?: { badgeId: string; title: string; date: string; score: number; code: string }[];
  horasEstudadas?: number;
  progressoGeral?: number;
  candidaturasEnviadas?: Application[];
  lastView?: AppView;
  savedAt: string;
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  isAuthenticated: boolean;
  currentUser: UserAccount | null;
  candidateProfileType: CandidateProfileType;
  setCandidateProfileType: (type: CandidateProfileType) => void;
  hydrateFromServerProfile: (payload: ServerProfilePayload, options?: { silent?: boolean }) => void;
  loginUser: (email: string, role: UserRole, profileType?: CandidateProfileType, name?: string, isDemo?: boolean) => void;
  registerCandidate: (data: { 
    nome: string; 
    username?: string;
    email: string; 
    profileType: CandidateProfileType; 
    bairro: string; 
    cpf: string;
    dataNascimento?: string;
    idade?: number;
    responsavelLegal?: { nome: string; parentesco: string; cpf: string; telefone: string; termoAceito: boolean };
    matriculaEscolar?: { instituicao: string; cursoOuSerie: string; turno: string; comprovanteValido: boolean };
  }) => void;
  registerCompany: (data: { 
    razaoSocial: string; 
    nomeFantasia: string; 
    cnpj: string; 
    bairro: string; 
    ramo: string; 
    responsavel: string; 
    email: string; 
    telefone: string;
    cnae?: string;
    porte?: string;
    cotaAprendizagemCumprida?: boolean;
    termoNaoCobrancaAceito?: boolean;
    declaracaoCotaLei10097?: boolean;
    termoCompromissoEstagioLei11788?: boolean;
    semCobrancaTaxas?: boolean;
    termoSigiloLGPD?: boolean;
  }) => void;
  logout: () => void;
  selectedCourseId: string;
  setSelectedCourseId: (id: string) => void;
  activeModuleIndex: number;
  setActiveModuleIndex: (index: number) => void;
  student: Student;
  vagas: JobVacancy[];
  vagasSource: 'loading' | 'supabase' | 'demo' | 'error';
  vagasError: string | null;
  refreshVagas: () => Promise<void>;
  refreshCandidaturas: () => Promise<void>;
  badges: Badge[];
  applications: Application[];
  guardrailLogs: GuardrailLog[];
  completedModules: Record<string, string[]>; // courseId -> moduleIds[]
  quizResults: Record<string, { score: number; passed: boolean; answers: number[]; date: string; codeVerificador?: string }>;
  quizExecutions: QuizExecutionRecord[];
  isLoadingQuizHistory: boolean;
  refreshQuizHistory: () => Promise<void>;
  applyServerQuizSubmission: (payload: ServerQuizSubmitPayload) => boolean;
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  showToast: (title: string, message: string, type?: ToastNotification['type']) => void;
  openCourse: (courseId: string, moduleIndex?: number) => void;
  markModuleComplete: (courseId: string, moduleId: string) => void;
  submitCourseQuiz: (courseId: string, scorePercentage: number, userAnswers: number[]) => boolean;
  completeCourseAndClaimBadge: (courseId: string) => boolean;
  applyToJob: (
    vagaId: number, 
    details?: {
      curriculoTipo?: 'PDF_ANEXADO' | 'DOCUMENTO' | 'CURRICULO_SKILLHUB';
      curriculoNomeArquivo?: string;
      cartaApresentacao?: string;
      respostasTriagem?: { pergunta: string; resposta: string }[];
    }
  ) => Promise<{ success: boolean; message: string; protocolo?: string }>;
  addNewVacancy: (vaga: Omit<JobVacancy, 'id' | 'dataCriacao' | 'candidatosInscritos' | 'empresaValidadaCnpj'>) => { success: boolean; message: string; blockedReason?: string };
  testAntiHarassment: (text: string) => { safe: boolean; flaggedTerms: string[]; sanitized: string };
  testCnpjValidation: (cnpj: string) => { valid: boolean; companyName?: string; status?: string };
  filterVagasByBairro: (bairro: string) => JobVacancy[];
  filterVagasByProfile: (profile?: CandidateProfileType, bairro?: string) => JobVacancy[];
  resetSimulator: () => void;
  getKnownAccounts: () => { email: string; nome: string; username?: string; profileType: CandidateProfileType; date: string }[];
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  isDemoMode: boolean;
  cursosInscritos: UserCourseItem[];
  badgesConquistadas: { badgeId: string; title: string; date: string; score: number; code: string }[];
  horasEstudadas: number;
  progressoGeral: number;
  candidaturasEnviadas: Application[];
}

const STORAGE_PREFIX = 'skillhub_user_';
const ACCOUNTS_INDEX_KEY = 'skillhub_registered_accounts';
const SESSION_KEY = 'skillhub_session';

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('ALUNO');
  const [currentView, setCurrentView] = useState<AppView>('LOGIN');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [candidateProfileType, setCandidateProfileType] = useState<CandidateProfileType>('JOVEM_APRENDIZ');
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const isDemoMode = Boolean(currentUser?.isDemo || currentUser?.email === 'demo@skillhub.com.br' || currentUser?.email === 'rh.demo@empresa.com.br' || currentUser?.nome?.includes('Demonstração'));
  const [selectedCourseId, setSelectedCourseId] = useState<string>('curso-jovem-aprendiz-avancado');
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);

  const [student, setStudent] = useState<Student>(INITIAL_STUDENT);
  const [vagas, setVagas] = useState<JobVacancy[]>(INITIAL_VAGAS);
  const [vagasSource, setVagasSource] = useState<'loading' | 'supabase' | 'demo' | 'error'>('loading');
  const [vagasError, setVagasError] = useState<string | null>(null);
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [guardrailLogs, setGuardrailLogs] = useState<GuardrailLog[]>(INITIAL_GUARDRAILS_LOGS);
  
  const [completedModules, setCompletedModules] = useState<Record<string, string[]>>({});
  const [quizResults, setQuizResults] = useState<Record<string, { score: number; passed: boolean; answers: number[]; date: string; codeVerificador?: string }>>({});
  const [quizExecutions, setQuizExecutions] = useState<QuizExecutionRecord[]>([]);
  const [isLoadingQuizHistory, setIsLoadingQuizHistory] = useState<boolean>(false);

  // Tema Claro e Escuro
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const savedTheme = localStorage.getItem('skillhub_theme') as 'dark' | 'light' | null;
      const initialTheme = savedTheme === 'light' ? 'light' : 'dark';
      setTheme(initialTheme);
      document.documentElement.setAttribute('data-theme', initialTheme);
      if (initialTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
    } catch {
      // ignore
    }
  }, []);

  const persistSession = useCallback((user: UserAccount) => {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch {
      // The in-memory session remains usable if storage is unavailable.
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('skillhub_theme', next);
      } catch {
        // ignore
      }
      document.documentElement.setAttribute('data-theme', next);
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
      showToast('Tema Alterado', `Modo ${next === 'dark' ? 'Escuro' : 'Claro'} ativado!`, 'info');
      return next;
    });
  };

  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const showToast = (title: string, message: string, type: ToastNotification['type'] = 'info') => {
    const id = 'toast-' + Date.now() + Math.random();
    const newToast: ToastNotification = {
      id,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString('pt-BR')
    };
    setToasts((prev) => [newToast, ...prev].slice(0, 4));

    // Remove automaticamente após 4.2 segundos caso não tenha sido fechado
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Helper para salvar conta no índice de contas locais
  const recordAccountInIndex = (email: string, nome: string, profileType: CandidateProfileType, username?: string) => {
    if (typeof window === 'undefined' || !email) return;
    try {
      const raw = localStorage.getItem(ACCOUNTS_INDEX_KEY);
      let list: { email: string; nome: string; username?: string; profileType: CandidateProfileType; date: string }[] = raw ? JSON.parse(raw) : [];
      const cleanEmail = email.toLowerCase().trim();
      const cleanUser = username?.toLowerCase().trim();
      list = list.filter((a) => a.email.toLowerCase().trim() !== cleanEmail && (!cleanUser || a.username?.toLowerCase().trim() !== cleanUser));
      list.unshift({
        email: cleanEmail,
        nome,
        username: cleanUser,
        profileType,
        date: new Date().toLocaleDateString('pt-BR')
      });
      localStorage.setItem(ACCOUNTS_INDEX_KEY, JSON.stringify(list.slice(0, 10)));
    } catch (e) {
      console.error('Erro ao indexar conta:', e);
    }
  };

  const getKnownAccounts = () => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(ACCOUNTS_INDEX_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const refreshVagas = useCallback(async () => {
    try {
      setVagasSource('loading');
      setVagasError(null);
      const res = await fetch('/api/vagas', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Erro ao consultar public.vagas.');
      }

      if (data.source === 'supabase' && Array.isArray(data.vagas) && data.vagas.length > 0) {
        setVagas(data.vagas as JobVacancy[]);
        setVagasSource('supabase');
      } else {
        setVagas(INITIAL_VAGAS);
        setVagasSource('demo');
      }
    } catch (err: any) {
      setVagas(INITIAL_VAGAS);
      setVagasSource('error');
      setVagasError(err?.message || 'Não foi possível consultar public.vagas.');
    }
  }, []);

  const refreshCandidaturas = useCallback(async () => {
    try {
      const res = await fetch('/api/candidaturas', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data?.authenticated || !Array.isArray(data.candidaturas)) return;

      const serverApps: Application[] = data.candidaturas.map((c: any) => ({
        id: Number(c.id),
        protocolo: c.protocolo,
        idVaga: Number(c.vaga_id),
        vagaTitulo: c.vaga_titulo,
        empresaNome: c.empresa_nome,
        bairroVaga: 'Curitiba',
        idAluno: student.id || 0,
        alunoNome: student.nome || currentUser?.nome || 'Aluno',
        alunoBairro: student.endereco?.bairro || currentUser?.bairro || 'Curitiba',
        dataCandidatura: c.created_at ? new Date(c.created_at).toLocaleString('pt-BR') : '',
        status: c.status || 'EM_ANALISE',
        badgesCompatíveis: 0,
        totalBadgesRequeridas: 0,
        lgpdDadosLiberados: true,
        curriculoTipo: c.curriculo_tipo || 'CURRICULO_SKILLHUB',
        cartaApresentacao: c.carta_apresentacao || undefined,
      }));

      if (serverApps.length > 0) {
        setApplications((prev) => {
          const byProtocol = new Map<string, Application>();
          for (const item of serverApps) byProtocol.set(item.protocolo, item);
          for (const item of prev) {
            if (!byProtocol.has(item.protocolo)) byProtocol.set(item.protocolo, item);
          }
          return Array.from(byProtocol.values());
        });
        const appliedIds = new Set(serverApps.map((a) => a.idVaga));
        setVagas((prev) =>
          prev.map((v) => (appliedIds.has(v.id) ? { ...v, jaCandidatou: true } : v))
        );
      }
    } catch (err) {
      console.error('Erro ao sincronizar candidaturas do Supabase:', err);
    }
  }, [currentUser?.bairro, currentUser?.nome, student.endereco?.bairro, student.id, student.nome]);

  useEffect(() => {
    void refreshVagas();
  }, [refreshVagas]);

  const refreshQuizHistory = useCallback(async () => {
    try {
      setIsLoadingQuizHistory(true);
      const res = await fetch('/api/quizzes/history', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data?.authenticated) return;

      const executions = Array.isArray(data.executions) ? (data.executions as QuizExecutionRecord[]) : [];
      const latestByCourse = (data.latestByCourse || {}) as Record<string, QuizExecutionRecord>;
      const earnedBadges = Array.isArray(data.earnedBadges) ? data.earnedBadges : [];

      setQuizExecutions(executions);

      const hydratedQuizResults: Record<string, { score: number; passed: boolean; answers: number[]; date: string; codeVerificador?: string }> = {};
      const passedCourseIds: string[] = [];

      for (const [cId, exec] of Object.entries(latestByCourse)) {
        const answers = Array.isArray(exec.respostas)
          ? exec.respostas.map((r) => Number(r.selected_index ?? 0))
          : [];
        const dateStr = exec.created_at
          ? new Date(exec.created_at).toLocaleDateString('pt-BR')
          : new Date().toLocaleDateString('pt-BR');

        hydratedQuizResults[cId] = {
          score: Number(exec.nota),
          passed: Boolean(exec.aprovado),
          answers,
          date: dateStr,
          codeVerificador: exec.codigo_validacao || undefined,
        };
        if (exec.aprovado) {
          passedCourseIds.push(cId);
        }
      }

      setQuizResults(hydratedQuizResults);

      if (passedCourseIds.length > 0) {
        setCompletedModules((prev) => {
          const next = { ...prev };
          for (const cId of passedCourseIds) {
            const courseObj = COURSES.find((c) => c.id === cId);
            if (courseObj && (!next[cId] || next[cId].length < courseObj.modules.length)) {
              next[cId] = courseObj.modules.map((m) => m.id);
            }
          }
          return next;
        });
      }

      const mappedEarned = earnedBadges.map((b: any) => ({
        badgeId: b.course_id ? `badge-${b.course_id}` : `badge-${b.id_badge}`,
        date: b.data_conquista
          ? new Date(b.data_conquista).toLocaleDateString('pt-BR')
          : new Date().toLocaleDateString('pt-BR'),
        score: Number(b.nota_quiz),
        code: b.codigo_validacao || '',
      }));

      setStudent((prev) => ({
        ...prev,
        badgesEarned: mappedEarned,
      }));

      setBadges(
        INITIAL_BADGES.map((baseBadge) => {
          const matched = earnedBadges.find(
            (eb: any) =>
              eb.titulo?.toLowerCase() === baseBadge.title.toLowerCase() ||
              (eb.categoria && eb.categoria.toLowerCase() === baseBadge.category.toLowerCase())
          );
          if (matched) {
            return {
              ...baseBadge,
              dateEarned: matched.data_conquista
                ? new Date(matched.data_conquista).toLocaleDateString('pt-BR')
                : new Date().toLocaleDateString('pt-BR'),
              score: Number(matched.nota_quiz),
              codeVerificador: matched.codigo_validacao || undefined,
            };
          }
          return { ...baseBadge, dateEarned: undefined, score: undefined, codeVerificador: undefined };
        })
      );
    } catch (err) {
      console.error('Erro ao carregar histórico de quizzes do servidor:', err);
    } finally {
      setIsLoadingQuizHistory(false);
    }
  }, []);

  const hydrateFromServerProfile = useCallback((
    payload: ServerProfilePayload,
    options?: { silent?: boolean }
  ) => {
    const meta = (payload.user?.user_metadata || {}) as Record<string, any>;

    if (payload.tipo === 'empresa' && payload.empresa) {
      const emp = payload.empresa;
      const cleanEmail = (emp.email || payload.user?.email || '').toLowerCase().trim();
      const razaoSocial = emp.razao_social || meta.razao_social || meta.razaoSocial || 'Empresa Parceira';
      const nomeFantasia = meta.nome_fantasia || meta.nomeFantasia || razaoSocial;
      const responsavel = meta.responsavel || meta.nome || nomeFantasia;
      const bairro = meta.bairro || 'CIC';
      const rawCnpj = emp.cnpj || meta.cnpj || '';
      const digitsCnpj = rawCnpj.replace(/\D/g, '');
      const maskedCnpj = digitsCnpj.length === 14
        ? `${digitsCnpj.slice(0, 2)}.${digitsCnpj.slice(2, 5)}.${digitsCnpj.slice(5, 8)}/${digitsCnpj.slice(8, 12)}-${digitsCnpj.slice(12, 14)}`
        : (rawCnpj || '***.***.***/****-**');

      const empAccount: UserAccount = {
        id: String(emp.id_empresa),
        nome: responsavel,
        email: cleanEmail,
        role: 'RECRUTADOR',
        normalizedType: 'empresa',
        profileType: 'JOVEM_APRENDIZ',
        bairro,
        cidade: 'Curitiba',
        cpfOrCnpjMasked: maskedCnpj,
        avatarInitials: (nomeFantasia || 'EM').slice(0, 2).toUpperCase(),
        idade: 35,
        menorDeIdade: false,
        empresaData: {
          idEmpresa: emp.id_empresa,
          razaoSocial,
          nomeFantasia,
          cnpj: rawCnpj || maskedCnpj,
          validadoCnpj: Boolean(emp.validado_cnpj),
          ramoAtuacao: meta.ramo || 'Tecnologia / Serviços',
          cnae: meta.cnae || '78.10-8-00',
          responsavelRh: responsavel,
          telefone: meta.telefone || '',
          cotaAprendizagemCumprida: true,
          termoNaoCobrancaAceito: true
        }
      };

      setIsAuthenticated(true);
      setRole('RECRUTADOR');
      persistSession(empAccount);
      setCurrentUser(empAccount);
      setCurrentView('RECRUTADOR_RH');

      if (!options?.silent) {
        showToast('Portal Corporativo Conectado', `Bem-vindo(a), ${nomeFantasia}!`, 'success');
      }
      return;
    }

    if (!payload.aluno) return;

    const aluno = payload.aluno;
    const estagiario = payload.estagiario || null;
    const cleanEmail = (aluno.email || payload.user?.email || '').toLowerCase().trim();
    const resolvedProfileType: CandidateProfileType =
      payload.tipo === 'estagiario'
        ? 'ESTAGIARIO'
        : (payload.profileType || toCandidateProfileType(payload.tipo, meta.perfil ?? meta.objetivo));

    let savedData: UserSavedData | null = null;
    if (typeof window !== 'undefined' && cleanEmail) {
      try {
        const raw = localStorage.getItem(`${STORAGE_PREFIX}${cleanEmail}`);
        if (raw) {
          savedData = JSON.parse(raw) as UserSavedData;
        }
      } catch {
        savedData = null;
      }
    }

    const cleanCpfDigits = (aluno.cpf || '').replace(/\D/g, '');
    const maskedCpf = cleanCpfDigits.length === 11
      ? `***.${cleanCpfDigits.slice(3, 6)}.${cleanCpfDigits.slice(6, 9)}-**`
      : '***.***.***-**';

    const birthYear = aluno.data_nascimento ? new Date(aluno.data_nascimento).getFullYear() : NaN;
    const calculatedAge = !Number.isNaN(birthYear) ? Math.max(14, new Date().getFullYear() - birthYear) : (savedData?.student?.idade || 17);
    const isMinor = calculatedAge < 18;
    const bairro = meta.bairro || savedData?.student?.endereco?.bairro || 'Boqueirão';
    const nome: string = aluno.nome || String(meta.nome || '') || cleanEmail.split('@')[0];
    const initials = nome.split(' ').map((n: string) => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase() || 'AL';

    const hydratedStudent: Student = {
      ...(savedData?.student || INITIAL_STUDENT),
      id: aluno.id_aluno,
      nome,
      email: cleanEmail,
      profileType: resolvedProfileType,
      cpfRaw: aluno.cpf || savedData?.student?.cpfRaw || '',
      cpfMasked: maskedCpf,
      dataNascimento: aluno.data_nascimento || savedData?.student?.dataNascimento || '',
      idade: calculatedAge,
      telefoneRaw: aluno.telefone || savedData?.student?.telefoneRaw || '',
      escolaridade:
        estagiario?.curso
          ? `${estagiario.curso}${estagiario.semestre ? ` (${estagiario.semestre})` : ''}`
          : (savedData?.student?.escolaridade || (resolvedProfileType === 'ESTAGIARIO' ? 'Técnico / Superior' : 'Ensino Médio Regular')),
      badgesEarned: savedData?.student?.badgesEarned || [],
      bio:
        payload.tipo === 'estagiario'
          ? `Estagiário(a) no SkillHub${estagiario?.instituicao_ensino ? ` • ${estagiario.instituicao_ensino}` : ''}${estagiario?.area_interesse ? ` • Área: ${estagiario.area_interesse}` : ''}.`
          : (savedData?.student?.bio || `Estudante e candidato(a) no SkillHub em Curitiba/PR. Perfil: ${resolvedProfileType}.`),
      endereco: {
        ...(savedData?.student?.endereco || INITIAL_STUDENT.endereco),
        bairro
      }
    };

    const account: UserAccount = {
      id: String(aluno.id_aluno),
      nome,
      username: typeof meta.username === 'string' ? meta.username : savedData?.currentUser?.username,
      email: cleanEmail,
      role: 'ALUNO',
      normalizedType: payload.tipo,
      profileType: resolvedProfileType,
      bairro,
      cidade: 'Curitiba',
      cpfOrCnpjMasked: maskedCpf,
      avatarInitials: initials,
      idade: calculatedAge,
      menorDeIdade: isMinor,
      estagiarioData: estagiario
        ? {
            idEstagiario: estagiario.id_estagiario,
            idAluno: estagiario.id_aluno,
            instituicaoEnsino: estagiario.instituicao_ensino,
            curso: estagiario.curso,
            semestre: estagiario.semestre,
            areaInteresse: estagiario.area_interesse,
            situacao: estagiario.situacao
          }
        : undefined
    };

    setIsAuthenticated(true);
    setRole('ALUNO');
    setCandidateProfileType(resolvedProfileType);
    setCurrentUser(account);
    setStudent(hydratedStudent);
    setCompletedModules(savedData?.completedModules || {});
    setQuizResults(savedData?.quizResults || {});
    setBadges(savedData?.badges || INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
    setApplications(savedData?.applications || []);
    const appliedIds = new Set((savedData?.applications || []).map((a) => a.idVaga));
    setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: appliedIds.has(v.id) })));

    persistSession(account);
    recordAccountInIndex(cleanEmail, nome, resolvedProfileType, account.username);
    setCurrentView(savedData?.lastView && savedData.lastView !== 'LOGIN' ? savedData.lastView : 'DASHBOARD');
    void refreshQuizHistory();
    void refreshCandidaturas();

    if (!options?.silent) {
      const label = payload.tipo === 'estagiario' ? 'Estagiário' : 'Aluno';
      showToast(`Bem-vindo(a), ${nome}!`, `Perfil ${label} carregado do Supabase com sucesso.`, 'success');
    }
  }, [persistSession, refreshQuizHistory]);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      let cachedSession: UserAccount | null = null;
      try {
        const rawSession = localStorage.getItem(SESSION_KEY);
        if (rawSession) {
          cachedSession = JSON.parse(rawSession) as UserAccount;
        }
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }

      const isCachedDemo = Boolean(
        cachedSession?.isDemo ||
        cachedSession?.email === 'demo@skillhub.com.br' ||
        cachedSession?.email === 'rh.demo@empresa.com.br'
      );

      if (cachedSession?.email && cachedSession?.role) {
        setCurrentUser(cachedSession);
        setRole(cachedSession.role);
        setIsAuthenticated(true);

        if (cachedSession.role === 'ALUNO' && !isCachedDemo) {
          try {
            const rawUserData = localStorage.getItem(`${STORAGE_PREFIX}${cachedSession.email.toLowerCase().trim()}`);
            const savedData = rawUserData ? (JSON.parse(rawUserData) as UserSavedData) : null;
            if (savedData?.student) {
              setCandidateProfileType(savedData.candidateProfileType || cachedSession.profileType);
              setStudent(savedData.student);
              setCompletedModules(savedData.completedModules || {});
              setQuizResults(savedData.quizResults || {});
              setBadges(savedData.badges || INITIAL_BADGES);
              setApplications(savedData.applications || []);
              setCurrentView(savedData.lastView && savedData.lastView !== 'LOGIN' ? savedData.lastView : 'DASHBOARD');
            }
          } catch {
            // ignore
          }
        } else if (cachedSession.role === 'RECRUTADOR') {
          setCurrentView('RECRUTADOR_RH');
        } else {
          setCurrentView('DASHBOARD');
        }
      }

      if (isCachedDemo) return;

      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' });
        if (!active || !res.ok) return;
        const data = await res.json();
        if (data?.authenticated && (data.aluno || data.empresa)) {
          hydrateFromServerProfile(data as ServerProfilePayload, { silent: true });
        } else if (data?.authenticated === false && cachedSession && !isCachedDemo) {
          localStorage.removeItem(SESSION_KEY);
          setIsAuthenticated(false);
          setCurrentUser(null);
          setCurrentView('LOGIN');
        }
      } catch {
        // Mantém estado local se servidor estiver indisponível
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, [hydrateFromServerProfile]);

  // =========================================================================
  // GESTÃO DINÂMICA DE PROGRESSO REAL DO USUÁRIO (ZERA EM NOVOS CADASTROS)
  // =========================================================================

  // 1. Cursos Inscritos (Zero para nova conta, calculado dinamicamente conforme o jovem estuda)
  const cursosInscritos: UserCourseItem[] = useMemo(() => {
    if (isDemoMode) {
      return [
        {
          id: 'curso-jovem-aprendiz-avancado',
          courseId: 'curso-jovem-aprendiz-avancado',
          title: 'Legislação Trabalhista, Direitos & Deveres do Aprendiz',
          trackName: 'Trilha Entrada no Mercado',
          category: 'Direito & Cidadania',
          currentModule: 'Módulo 2: Jornada de Trabalho e Horas Teóricas',
          progress: 60,
          workload: '20h',
          hours: 20,
          status: 'em_andamento',
          moduleIndex: 1
        },
        {
          id: 'curso-soft-skills-comunicacao-interpessoal',
          courseId: 'curso-soft-skills-comunicacao-interpessoal',
          title: 'Microsoft Excel & Planilhas para Escritório',
          trackName: 'Trilha Rotinas Administrativas',
          category: 'Tecnologia & Escritório',
          currentModule: 'Módulo 3: Fórmulas PROCV, PROCH e Tabelas Dinâmicas',
          progress: 45,
          workload: '24h',
          hours: 24,
          status: 'em_andamento',
          moduleIndex: 2
        },
        {
          id: 'curso-preparacao-entrevistas-processos-seletivos',
          courseId: 'curso-preparacao-entrevistas-processos-seletivos',
          title: 'Comunicação Assertiva e Postura Corporativa',
          trackName: 'Trilha Soft Skills Essenciais',
          category: 'Desenvolvimento Pessoal',
          currentModule: 'Módulo 1: Escuta Ativa e Convivência em Equipe',
          progress: 30,
          workload: '16h',
          hours: 16,
          status: 'em_andamento',
          moduleIndex: 0
        }
      ];
    }

    // Para nova conta ou usuário real:
    const list: UserCourseItem[] = [];
    const courseIds = Array.from(new Set([
      ...Object.keys(completedModules),
      ...Object.keys(quizResults)
    ]));

    for (const cId of courseIds) {
      const course = COURSES.find((c) => c.id === cId);
      if (!course) continue;

      const completedInCourse = completedModules[cId] || [];
      const quizPassed = Boolean(quizResults[cId]?.passed);
      const totalMods = course.modules.length || 1;
      const progress = quizPassed ? 100 : Math.min(99, Math.round((completedInCourse.length / totalMods) * 100));
      const isCompleted = quizPassed || (progress >= 100 && completedInCourse.length === totalMods);

      list.push({
        id: course.id,
        courseId: course.id,
        title: course.title,
        trackName: course.trackName || 'Trilha de Qualificação',
        category: course.category || 'Geral',
        currentModule: completedInCourse.length < course.modules.length 
          ? course.modules[completedInCourse.length]?.title || `Módulo ${completedInCourse.length + 1}`
          : 'Curso Concluído',
        progress: isCompleted ? 100 : progress,
        workload: `${course.hours}h`,
        hours: course.hours,
        status: isCompleted ? 'concluido' : 'em_andamento',
        moduleIndex: Math.min(completedInCourse.length, course.modules.length - 1)
      });
    }

    return list;
  }, [isDemoMode, completedModules, quizResults]);

  // 2. Badges Conquistadas (Zero para nova conta)
  const badgesConquistadas = useMemo(() => {
    return student.badgesEarned.map((b) => {
      const courseMatch = COURSES.find((c) => b.badgeId === `badge-${c.id}`);
      const badgeObj = badges.find((item) => item.id.includes(b.badgeId.replace('badge-', '')) || b.badgeId.includes(item.id.replace('badge-', '')));
      return {
        badgeId: b.badgeId,
        title: courseMatch?.badgeName || badgeObj?.title || 'Badge Conquistada',
        date: b.date,
        score: b.score,
        code: b.code
      };
    });
  }, [student.badgesEarned, badges]);

  // 3. Horas Estudadas (0h para nova conta)
  const horasEstudadas = useMemo(() => {
    if (isDemoMode) return 42;
    return cursosInscritos.reduce((acc, curr) => {
      if (curr.status === 'concluido') return acc + curr.hours;
      return acc + Math.round((curr.hours * curr.progress) / 100);
    }, 0);
  }, [isDemoMode, cursosInscritos]);

  // 4. Progresso Geral (0% para nova conta)
  const progressoGeral = useMemo(() => {
    if (isDemoMode) return 45;
    if (cursosInscritos.length === 0) return 0;
    const total = cursosInscritos.reduce((acc, c) => acc + c.progress, 0);
    return Math.round(total / cursosInscritos.length);
  }, [isDemoMode, cursosInscritos]);

  // 5. Candidaturas Enviadas (Zero para nova conta)
  const candidaturasEnviadas = useMemo(() => {
    return applications;
  }, [applications]);

  // SINCRONIZAÇÃO AUTOMÁTICA DO PROGRESSO DO USUÁRIO NO LOCALSTORAGE
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isAuthenticated && currentUser && currentUser.email && currentUser.email !== 'demo@skillhub.com.br' && currentUser.role === 'ALUNO') {
      const cleanEmail = currentUser.email.toLowerCase().trim();
      const storageKey = `${STORAGE_PREFIX}${cleanEmail}`;
      const dataToSave: UserSavedData = {
        student,
        completedModules,
        quizResults,
        badges,
        applications,
        selectedCourseId,
        activeModuleIndex,
        candidateProfileType,
        currentUser: currentUser ? {
          ...currentUser,
          cursosInscritos,
          badgesConquistadas,
          horasEstudadas,
          progressoGeral,
          candidaturasEnviadas
        } : null,
        cursosInscritos,
        badgesConquistadas,
        horasEstudadas,
        progressoGeral,
        candidaturasEnviadas,
        lastView: currentView === 'LOGIN' ? 'DASHBOARD' : currentView,
        savedAt: new Date().toISOString()
      };
      try {
        localStorage.setItem(storageKey, JSON.stringify(dataToSave));
        recordAccountInIndex(cleanEmail, student.nome, candidateProfileType);
      } catch (err) {
        console.error('Erro ao persistir progresso do usuário:', err);
      }
    }
  }, [
    isAuthenticated,
    currentUser,
    student,
    completedModules,
    quizResults,
    badges,
    applications,
    selectedCourseId,
    activeModuleIndex,
    candidateProfileType,
    currentView
  ]);

  const openCourse = (courseId: string, moduleIndex?: number) => {
    setSelectedCourseId(courseId);
    if (moduleIndex !== undefined) {
      setActiveModuleIndex(moduleIndex);
    } else {
      // Retomar automaticamente de onde o aluno parou naquele curso
      const course = COURSES.find((c) => c.id === courseId);
      const doneList = completedModules[courseId] || [];
      if (course && doneList.length > 0 && doneList.length < course.modules.length) {
        setActiveModuleIndex(doneList.length);
      } else {
        setActiveModuleIndex(0);
      }
    }
    setCurrentView('CURSO_DETALHE');
  };

  const markModuleComplete = (courseId: string, moduleId: string) => {
    setCompletedModules((prev) => {
      const currentList = prev[courseId] || [];
      if (!currentList.includes(moduleId)) {
        showToast('Progresso Salvo', 'Módulo concluído e salvo no seu histórico!', 'success');
        return {
          ...prev,
          [courseId]: [...currentList, moduleId]
        };
      }
      return prev;
    });
  };

  const submitCourseQuiz = (courseId: string, scorePercentage: number, userAnswers: number[]): boolean => {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return false;

    const passed = scorePercentage >= 70;
    const now = new Date().toLocaleDateString('pt-BR');

    setQuizResults((prev) => ({
      ...prev,
      [courseId]: {
        score: scorePercentage,
        passed,
        answers: userAnswers,
        date: now
      }
    }));

    if (passed) {
      // Emitir Badge respeitando o Guardrail de 70%
      const badgeCode = `SKILL-PR-2026-${Math.floor(1000 + Math.random() * 9000)}Z`;
      
      setBadges((prev) =>
        prev.map((b) =>
          b.title.toLowerCase().includes(course.badgeName.toLowerCase()) || b.id.includes(course.badgeCategory.toLowerCase())
            ? { ...b, dateEarned: now, score: scorePercentage, codeVerificador: badgeCode }
            : b
        )
      );

      setStudent((prev) => {
        const alreadyHas = prev.badgesEarned.some((b) => b.badgeId.includes(course.badgeCategory.toLowerCase()));
        if (!alreadyHas) {
          return {
            ...prev,
            badgesEarned: [
              ...prev.badgesEarned,
              {
                badgeId: 'badge-' + course.badgeCategory.toLowerCase(),
                date: now,
                score: scorePercentage,
                code: badgeCode
              }
            ]
          };
        }
        return prev;
      });

      // Registrar no log de auditoria de Guardrails
      const newLog: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
        type: 'BADGE_INTEGRITY',
        status: 'ALLOWED',
        details: `Badge "${course.badgeName}" emitida com sucesso para o Aluno ${student.nome}. Nota: ${scorePercentage}% (Critério mínimo atendido: >= 70%).`,
        source: 'Serviço de Gamificação (Next.js Back-End)'
      };
      setGuardrailLogs((prev) => [newLog, ...prev]);

      showToast(
        '🎉 Parabéns! Badge Conquistada!',
        `Você atingiu ${scorePercentage}% e recebeu o selo oficial: ${course.badgeName}`,
        'success'
      );
      return true;
    } else {
      // Bloqueado pelo Guardrail
      const newLog: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
        type: 'BADGE_INTEGRITY',
        status: 'BLOCKED',
        details: `Emissão de Badge para o curso "${course.title}" BLOQUEADA. Nota obtida (${scorePercentage}%) foi inferior ao corte de 70%.`,
        source: 'Guardrail de Gamificação & Certificação'
      };
      setGuardrailLogs((prev) => [newLog, ...prev]);

      showToast(
        'Nota Insuficiente para Badge',
        `Você obteve ${scorePercentage}%. A nota mínima de corte é 70%. Revise os módulos e tente novamente!`,
        'warning'
      );
      return false;
    }
  };

  const applyServerQuizSubmission = useCallback((payload: ServerQuizSubmitPayload): boolean => {
    const { execucao, badge, badgeClaimed, codigoValidacao } = payload;
    const courseId = execucao.course_id;
    const course = COURSES.find((c) => c.id === courseId);
    const scorePercentage = Number(execucao.nota);
    const passed = Boolean(execucao.aprovado);
    const now = execucao.created_at
      ? new Date(execucao.created_at).toLocaleDateString('pt-BR')
      : new Date().toLocaleDateString('pt-BR');
    const answersArray = Array.isArray(execucao.respostas)
      ? execucao.respostas.map((r) => Number(r.selected_index ?? 0))
      : [];

    setQuizExecutions((prev) => [execucao, ...prev]);

    setQuizResults((prev) => {
      const previous = prev[courseId];
      if (previous?.passed && !passed) {
        return prev;
      }
      return {
        ...prev,
        [courseId]: {
          score: scorePercentage,
          passed,
          answers: answersArray,
          date: now,
          codeVerificador: codigoValidacao || previous?.codeVerificador,
        },
      };
    });

    if (passed) {
      if (course) {
        setCompletedModules((prev) => ({
          ...prev,
          [course.id]: course.modules.map((m) => m.id),
        }));
      }

      const badgeCode = codigoValidacao || `SKILL-PR-2026-${Math.floor(1000 + Math.random() * 9000)}Z`;
      const badgeTitle = badge?.titulo || course?.badgeName || 'Badge Oficial';
      const badgeCategory = badge?.categoria || course?.badgeCategory || '';

      setBadges((prev) =>
        prev.map((b) =>
          b.title.toLowerCase() === badgeTitle.toLowerCase() ||
          (badgeCategory && b.category.toLowerCase() === badgeCategory.toLowerCase())
            ? { ...b, dateEarned: now, score: scorePercentage, codeVerificador: badgeCode }
            : b
        )
      );

      setStudent((prev) => {
        const targetId = `badge-${courseId}`;
        const existingIdx = prev.badgesEarned.findIndex(
          (b) => b.badgeId === targetId || (badgeCode && b.code === badgeCode)
        );
        if (existingIdx >= 0) {
          const updated = [...prev.badgesEarned];
          updated[existingIdx] = {
            ...updated[existingIdx],
            date: now,
            score: Math.max(updated[existingIdx].score, scorePercentage),
            code: badgeCode,
          };
          return { ...prev, badgesEarned: updated };
        }
        return {
          ...prev,
          badgesEarned: [
            ...prev.badgesEarned,
            {
              badgeId: targetId,
              date: now,
              score: scorePercentage,
              code: badgeCode,
            },
          ],
        };
      });

      const newLog: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
        type: 'BADGE_INTEGRITY',
        status: 'ALLOWED',
        details: `Badge "${badgeTitle}" registrada no Supabase para o Aluno ${student.nome}. Nota: ${scorePercentage}% (Critério mínimo atendido: >= 70%).`,
        source: 'Serviço de Gamificação (Supabase PostgreSQL)'
      };
      setGuardrailLogs((prev) => [newLog, ...prev]);

      if (badgeClaimed) {
        showToast(
          '🎉 Parabéns! Badge Conquistada!',
          `Você atingiu ${scorePercentage}% e recebeu o selo oficial: ${badgeTitle}`,
          'success'
        );
      }
      return true;
    }

    const newLog: GuardrailLog = {
      id: 'glog-' + Date.now(),
      timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
      type: 'BADGE_INTEGRITY',
      status: 'BLOCKED',
      details: `Execução #${execucao.id_execucao} salva no Supabase sem emissão de Badge para "${course?.title || courseId}". Nota (${scorePercentage}%) inferior a 70%.`,
      source: 'Guardrail de Gamificação & Certificação'
    };
    setGuardrailLogs((prev) => [newLog, ...prev]);

    showToast(
      'Nota Insuficiente para Badge',
      `Você obteve ${scorePercentage}%. A nota mínima de corte é 70%. Revise os módulos e tente novamente!`,
      'warning'
    );
    return false;
  }, [student.nome]);

  const completeCourseAndClaimBadge = (courseId: string): boolean => {
    const course = COURSES.find((c) => c.id === courseId) || COURSES[0];
    if (!course) return false;

    const allModuleIds = course.modules.map((m) => m.id);
    const now = new Date().toLocaleDateString('pt-BR');
    const badgeCode = `SKILL-PR-2026-${Math.floor(1000 + Math.random() * 9000)}Z`;

    setCompletedModules((prev) => ({
      ...prev,
      [course.id]: allModuleIds
    }));

    setQuizResults((prev) => ({
      ...prev,
      [course.id]: {
        score: 100,
        passed: true,
        answers: course.quiz.map((q) => q.correct),
        date: now
      }
    }));

    setBadges((prev) =>
      prev.map((b) =>
        b.title.toLowerCase().includes(course.badgeName.toLowerCase()) || 
        b.id.includes(course.badgeCategory.toLowerCase()) ||
        b.title.toLowerCase().includes(course.title.toLowerCase())
          ? { ...b, dateEarned: now, score: 100, codeVerificador: badgeCode }
          : b
      )
    );

    setStudent((prev) => {
      const alreadyHas = prev.badgesEarned.some(
        (b) => b.badgeId === `badge-${course.badgeCategory.toLowerCase()}` || b.badgeId.includes(course.id)
      );
      if (!alreadyHas) {
        return {
          ...prev,
          badgesEarned: [
            ...prev.badgesEarned,
            {
              badgeId: `badge-${course.badgeCategory.toLowerCase()}`,
              date: now,
              score: 100,
              code: badgeCode
            }
          ]
        };
      }
      return prev;
    });

    const newLog: GuardrailLog = {
      id: 'glog-' + Date.now(),
      timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
      type: 'BADGE_INTEGRITY',
      status: 'ALLOWED',
      details: `Curso "${course.title}" concluído com 100%. Badge "${course.badgeName}" resgatada e validada.`,
      source: 'Módulo de Visualização de Curso & Gamificação'
    };
    setGuardrailLogs((prev) => [newLog, ...prev]);

    showToast(
      '🎉 Parabéns! Curso Concluído!',
      `Você concluiu "${course.title}" e resgatou sua Badge Oficial: "${course.badgeName}"!`,
      'success'
    );

    return true;
  };

  const applyToJob = async (
    vagaId: number,
    details?: {
      curriculoTipo?: 'PDF_ANEXADO' | 'DOCUMENTO' | 'CURRICULO_SKILLHUB';
      curriculoNomeArquivo?: string;
      cartaApresentacao?: string;
      respostasTriagem?: { pergunta: string; resposta: string }[];
    }
  ) => {
    const vaga = vagas.find((v) => v.id === vagaId);
    if (!vaga) return { success: false, message: 'Vaga não encontrada.' };

    const alreadyApplied = applications.some((a) => a.idVaga === vagaId && a.idAluno === student.id);
    if (alreadyApplied) {
      return { success: false, message: 'Você já se candidatou para esta vaga anteriormente.' };
    }

    // Calcular match de badges
    const userBadgeIds = student.badgesEarned.map((b) => b.badgeId);
    const badgesCompativeis = vaga.badgesRequeridas.filter((req) =>
      userBadgeIds.some((ub) => req.includes(ub.replace('badge-', '')) || ub.includes(req.replace('badge-', '')))
    ).length;

    let protocolCode = `#CAND-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    let persistedId = Date.now();

    if (!isDemoMode) {
      try {
        const res = await fetch('/api/candidaturas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            vaga_id: vaga.id,
            vaga_titulo: vaga.titulo,
            empresa_nome: vaga.empresaNome,
            protocolo: protocolCode,
            curriculo_tipo: details?.curriculoTipo || 'CURRICULO_SKILLHUB',
            carta_apresentacao: details?.cartaApresentacao || null,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast('Candidatura não enviada', data?.error || 'Faça login real para registrar sua candidatura no Supabase.', 'warning');
          return { success: false, message: data?.error || 'Não foi possível gravar a candidatura no Supabase.' };
        }
        if (data?.candidatura?.protocolo) protocolCode = data.candidatura.protocolo;
        if (data?.candidatura?.id) persistedId = Number(data.candidatura.id);
      } catch (err: any) {
        const msg = err?.message || 'Erro de rede ao gravar candidatura no Supabase.';
        showToast('Erro ao Enviar Candidatura', msg, 'error');
        return { success: false, message: msg };
      }
    }

    const newApp: Application = {
      id: persistedId,
      protocolo: protocolCode,
      idVaga: vaga.id,
      vagaTitulo: vaga.titulo,
      empresaNome: vaga.empresaNome,
      bairroVaga: vaga.bairro,
      idAluno: student.id,
      alunoNome: student.nome,
      alunoBairro: student.endereco.bairro,
      dataCandidatura: new Date().toLocaleString('pt-BR'),
      status: 'EM_ANALISE',
      badgesCompatíveis: badgesCompativeis,
      totalBadgesRequeridas: vaga.badgesRequeridas.length,
      lgpdDadosLiberados: true,
      curriculoTipo: details?.curriculoTipo || 'CURRICULO_SKILLHUB',
      curriculoNomeArquivo: details?.curriculoNomeArquivo,
      cartaApresentacao: details?.cartaApresentacao,
      respostasTriagem: details?.respostasTriagem
    };

    setApplications((prev) => [newApp, ...prev]);
    setVagas((prev) =>
      prev.map((v) => (v.id === vagaId ? { ...v, candidatosInscritos: v.candidatosInscritos + 1, jaCandidatou: true } : v))
    );

    // Registrar log de liberação consentida de dados (LGPD)
    const newLog: GuardrailLog = {
      id: 'glog-' + Date.now(),
      timestamp: new Date().toLocaleString('pt-BR'),
      type: 'LGPD_MASK',
      status: 'ALLOWED',
      details: `Consentimento LGPD [${protocolCode}]: Aluno #${student.id} candidatou-se à vaga #${vaga.id} (${vaga.empresaNome}). Dados e currículo liberados exclusivamente para o RH.`,
      source: isDemoMode ? 'Modo Demonstração (Local)' : 'Módulo de Candidaturas (Supabase public.candidaturas)'
    };
    setGuardrailLogs((prev) => [newLog, ...prev]);

    showToast(
      'Candidatura Protocolada!',
      `Protocolo ${protocolCode} emitido para ${vaga.titulo} na ${vaga.empresaNome}.`,
      'success'
    );

    return { success: true, message: 'Candidatura realizada com sucesso!', protocolo: protocolCode };
  };

  const addNewVacancy = (vagaData: Omit<JobVacancy, 'id' | 'dataCriacao' | 'candidatosInscritos' | 'empresaValidadaCnpj'>) => {
    const termosAbusivos = [
      'taxa', 'pagamento', 'pagar', 'comprar apostila', 'curso obrigatorio', 
      'modulo pago', 'investimento inicial', 'custo de matricula', 'taxa de inscricao'
    ];

    const textoCompleto = `${vagaData.titulo} ${vagaData.descricao}`.toLowerCase();
    const termoEncontrado = termosAbusivos.find((t) => textoCompleto.includes(t));

    if (termoEncontrado) {
      const blockedLog: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        type: 'ANTI_FRAUD_SCAN',
        status: 'BLOCKED',
        details: `Publicação de vaga BLOQUEADA: Detectada menção a cobrança/termo abusivo: "${termoEncontrado}". A plataforma proíbe qualquer cobrança de taxas a jovens aprendizes.`,
        source: 'Algoritmo de Varredura Anti-Fraude'
      };
      setGuardrailLogs((prev) => [blockedLog, ...prev]);

      showToast(
        '⚠️ Publicação Bloqueada pelo Guardrail Anti-Fraude',
        `A vaga contém o termo restrito "${termoEncontrado}". Vagas para jovens aprendizes não podem exigir pagamentos.`,
        'error'
      );

      return {
        success: false,
        message: `Vaga bloqueada: Termo indevido "${termoEncontrado}" detectado.`,
        blockedReason: `A legislação trabalhista e os Guardrails do SkillHub proíbem cobrança de taxas em vagas de aprendizagem.`
      };
    }

    const newVaga: JobVacancy = {
      ...vagaData,
      id: Date.now(),
      dataCriacao: new Date().toLocaleDateString('pt-BR'),
      candidatosInscritos: 0,
      empresaValidadaCnpj: true,
      jaCandidatou: false
    };

    setVagas((prev) => [newVaga, ...prev]);

    const approvedLog: GuardrailLog = {
      id: 'glog-' + Date.now(),
      timestamp: new Date().toLocaleString('pt-BR'),
      type: 'CNPJ_VALIDATION',
      status: 'ALLOWED',
      details: `Vaga "${vagaData.titulo}" publicada pela empresa ${vagaData.empresaNome} após aprovação nos filtros de conformidade e integridade.`,
      source: 'Módulo de Vagas (Web API .NET)'
    };
    setGuardrailLogs((prev) => [approvedLog, ...prev]);

    showToast('Vaga Publicada!', `A vaga foi cadastrada com sucesso e está visível para candidatos no mapa.`, 'success');
    return { success: true, message: 'Vaga publicada com sucesso!' };
  };

  const testAntiHarassment = (text: string) => {
    const offensiveWords = [
      'idiota', 'burro', 'incompetente', 'lixo', 'assédio', 'gostosa', 'safado', 'dinheiro fácil', 'senha'
    ];
    const words = text.toLowerCase().split(/\s+/);
    const flagged = offensiveWords.filter((w) => words.some((inputWord) => inputWord.includes(w)));
    
    let sanitized = text;
    flagged.forEach((f) => {
      const reg = new RegExp(f, 'gi');
      sanitized = sanitized.replace(reg, '***[CONTEÚDO BLOQUEADO]***');
    });

    if (flagged.length > 0) {
      const log: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        type: 'ANTI_HARASSMENT',
        status: 'BLOCKED',
        details: `Filtro de moderação bloqueou termos impróprios: ${flagged.join(', ')}. Texto higienizado automaticamente.`,
        source: 'Serviço de Moderação em Tempo Real'
      };
      setGuardrailLogs((prev) => [log, ...prev]);
    }

    return {
      safe: flagged.length === 0,
      flaggedTerms: flagged,
      sanitized
    };
  };

  const testCnpjValidation = (cnpj: string) => {
    const clean = cnpj.replace(/\D/g, '');
    if (clean.length !== 14) {
      return { valid: false, companyName: undefined, status: 'CNPJ com tamanho inválido (necessário 14 dígitos)' };
    }
    return {
      valid: true,
      companyName: 'Organização Curitiba Parceira LTDA',
      status: 'REGULAR / ATIVO NA RECEITA FEDERAL'
    };
  };

  const filterVagasByBairro = (bairro: string) => {
    if (!bairro || bairro === 'TODOS') return vagas;
    return vagas.filter((v) => v.bairro.toLowerCase() === bairro.toLowerCase());
  };

  const filterVagasByProfile = (profile?: CandidateProfileType, bairro?: string) => {
    const prof = profile || candidateProfileType;
    let list = [...vagas];

    if (prof === 'ESTAGIARIO') {
      list = list.filter((v) => v.tipoVaga === 'Estagiário');
    } else if (prof === 'JOVEM_APRENDIZ') {
      list = list.filter((v) => v.tipoVaga === 'Jovem Aprendiz');
    } else if (prof === 'PRIMEIRO_EMPREGO') {
      list = list.filter((v) => v.tipoVaga === 'Primeiro Emprego' || v.tipoVaga === 'Jovem Aprendiz');
    } else if (prof === 'ESTUDANTE') {
      list = list.filter((v) => v.tipoVaga === 'Estudante' || v.tipoVaga === 'Estagiário' || v.tipoVaga === 'Jovem Aprendiz');
    }

    if (bairro && bairro !== 'TODOS') {
      list = list.filter((v) => v.bairro.toLowerCase() === bairro.toLowerCase());
    }

    return list;
  };

  // LOGIN DO USUÁRIO COM RETOMADA DE ONDE PAROU
  const loginUser = (email: string, targetRole: UserRole, profileType: CandidateProfileType = 'JOVEM_APRENDIZ', name?: string, isDemo: boolean = false) => {
    setIsAuthenticated(true);
    setRole(targetRole);

    if (isDemo) {
      setCandidateProfileType(profileType);
      const isCompany = targetRole === 'RECRUTADOR';
      const demoAccount: UserAccount = {
        id: isCompany ? 'emp-demo' : 'usr-demo',
        nome: isCompany ? 'Empresa Parceira (Demonstração)' : `Visitante (Demonstração - ${profileType === 'ESTAGIARIO' ? 'Estagiário' : profileType === 'PRIMEIRO_EMPREGO' ? '1º Emprego' : 'Jovem Aprendiz'})`,
        email: isCompany ? 'rh.demo@empresa.com.br' : 'demo@skillhub.com.br',
        role: targetRole,
        profileType: profileType,
        bairro: isCompany ? 'Centro' : 'Boqueirão',
        cidade: 'Curitiba',
        cpfOrCnpjMasked: isCompany ? '12.345.678/0001-90' : '***.***.***-**',
        avatarInitials: isCompany ? 'RH' : 'DM',
        idade: isCompany ? 35 : 17,
        menorDeIdade: !isCompany,
        isDemo: true
      };
      persistSession(demoAccount);
      setCurrentUser(demoAccount);
      if (isCompany) {
        setCurrentView('RECRUTADOR_RH');
      } else {
        setCompletedModules({});
        setQuizResults({});
        setApplications([]);
        setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
        setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
        setStudent({
          ...INITIAL_STUDENT,
          id: 9999,
          nome: 'Visitante (Demonstração)',
          email: 'demo@skillhub.com.br',
          profileType: profileType,
          badgesEarned: [],
          bio: 'Navegação demonstrativa do SkillHub em Curitiba/PR.',
        });
        setCurrentView('DASHBOARD');
      }
      showToast('Modo Demonstração Ativado', `Você está navegando como ${isCompany ? 'Empresa / Recrutador RH' : 'Candidato'} com guias de funcionalidades ativados.`, 'info');
      return;
    }

    if (targetRole === 'RECRUTADOR') {
      const userName = name || 'Recrutador RH';
      const empAccount: UserAccount = {
        id: 'emp-' + Date.now(),
        nome: userName,
        email: email || 'rh@empresa.com.br',
        role: 'RECRUTADOR',
        profileType: 'JOVEM_APRENDIZ',
        bairro: 'Centro',
        cidade: 'Curitiba',
        cpfOrCnpjMasked: '12.345.678/0001-90',
        avatarInitials: userName.slice(0, 2).toUpperCase(),
        idade: 35,
        menorDeIdade: false
      };
      persistSession(empAccount);
      setCurrentUser(empAccount);
      setCurrentView('RECRUTADOR_RH');
      showToast('Bem-vindo(a) ao Portal RH', `Sessão iniciada como ${userName}`, 'success');
      return;
    }

    // CANDIDATO (ALUNO): VERIFICA SE JÁ EXISTE CONTA SALVA NO DISPOSITIVO
    let cleanEmail = (email || '').toLowerCase().trim();
    if (!cleanEmail.includes('@') && typeof window !== 'undefined') {
      try {
        const rawAccounts = localStorage.getItem(ACCOUNTS_INDEX_KEY);
        if (rawAccounts) {
          const accs = JSON.parse(rawAccounts) as { email: string; username?: string }[];
          const match = accs.find((a) => (a.username && a.username.toLowerCase() === cleanEmail) || a.email.split('@')[0].toLowerCase() === cleanEmail);
          if (match) {
            cleanEmail = match.email;
          }
        }
      } catch {}
    }
    const storageKey = `${STORAGE_PREFIX}${cleanEmail}`;
    let savedData: UserSavedData | null = null;

    if (typeof window !== 'undefined' && cleanEmail) {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          savedData = JSON.parse(raw);
        }
      } catch (e) {
        console.error('Erro ao ler dados salvos:', e);
      }
    }

    if (savedData && savedData.student) {
      // CONTA EXISTENTE: RESTAURA EXATAMENTE DE ONDE A PESSOA PAROU!
      setCandidateProfileType(savedData.candidateProfileType || profileType || 'JOVEM_APRENDIZ');
      
      const restoredUser: UserAccount = savedData.currentUser || {
        id: 'usr-' + Date.now(),
        nome: savedData.student.nome,
        email: savedData.student.email,
        role: 'ALUNO',
        profileType: savedData.candidateProfileType || profileType,
        bairro: savedData.student.endereco?.bairro || 'Boqueirão',
        cidade: 'Curitiba',
        cpfOrCnpjMasked: savedData.student.cpfMasked || '***.***.***-**',
        avatarInitials: savedData.student.nome.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase(),
        idade: savedData.student.idade || 17,
        menorDeIdade: (savedData.student.idade || 17) < 18
      };
      persistSession(restoredUser);
      setCurrentUser(restoredUser);
      setStudent(savedData.student);
      setCompletedModules(savedData.completedModules || {});
      setQuizResults(savedData.quizResults || {});
      setBadges(savedData.badges || INITIAL_BADGES);
      setApplications(savedData.applications || []);
      
      if (savedData.selectedCourseId) {
        setSelectedCourseId(savedData.selectedCourseId);
      }
      if (savedData.activeModuleIndex !== undefined) {
        setActiveModuleIndex(savedData.activeModuleIndex);
      }

      // Sincronizar vagas com status das candidaturas já feitas pelo usuário
      const appliedIds = new Set((savedData.applications || []).map((a) => a.idVaga));
      setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: appliedIds.has(v.id) })));

      const totalConcluidos = Object.values(savedData.completedModules || {}).reduce((acc, list) => acc + (list?.length || 0), 0);
      const totalSelos = (savedData.student.badgesEarned || []).length;
      const totalApps = (savedData.applications || []).length;

      const nextView = savedData.lastView && savedData.lastView !== 'LOGIN' ? savedData.lastView : 'DASHBOARD';
      setCurrentView(nextView);

      showToast(
        'Sessão e Progresso Restaurados! 🚀',
        `Olá de volta, ${savedData.student.nome}! Foram recuperados ${totalConcluidos} módulos concluídos, ${totalSelos} badges e ${totalApps} candidaturas.`,
        'success'
      );
    } else {
      // CONTA NOVA / PRIMEIRO LOGIN: COMEÇA DO ZERO ABSOLUTO
      const userName = name || (cleanEmail ? cleanEmail.split('@')[0] : 'Candidato(a)');
      const initials = userName.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();

      const newAccount: UserAccount = {
        id: 'usr-' + Date.now(),
        nome: userName,
        email: cleanEmail || 'candidato@email.com',
        role: 'ALUNO',
        profileType: profileType,
        bairro: 'Boqueirão',
        cidade: 'Curitiba',
        cpfOrCnpjMasked: '***.***.***-**',
        avatarInitials: initials,
        idade: 17,
        menorDeIdade: true
      };
      persistSession(newAccount);

      const newStudent: Student = {
        ...INITIAL_STUDENT,
        id: Date.now(),
        nome: userName,
        email: cleanEmail || 'candidato@email.com',
        profileType: profileType,
        badgesEarned: [],
        bio: `Estudante e candidato(a) no SkillHub em Curitiba/PR. Perfil: ${profileType}.`,
        endereco: {
          ...INITIAL_STUDENT.endereco,
          bairro: 'Boqueirão'
        }
      };

      setCandidateProfileType(profileType);
      setCurrentUser(newAccount);
      setCompletedModules({});
      setQuizResults({});
      setApplications([]);
      setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
      setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
      setStudent(newStudent);

      if (typeof window !== 'undefined' && cleanEmail) {
        try {
          const initialRecord: UserSavedData = {
            student: newStudent,
            completedModules: {},
            quizResults: {},
            badges: INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })),
            applications: [],
            selectedCourseId: 'curso-jovem-aprendiz-avancado',
            activeModuleIndex: 0,
            candidateProfileType: profileType,
            currentUser: newAccount,
            lastView: 'DASHBOARD',
            savedAt: new Date().toISOString()
          };
          localStorage.setItem(storageKey, JSON.stringify(initialRecord));
          recordAccountInIndex(cleanEmail, userName, profileType);
        } catch (e) {
          console.error(e);
        }
      }

      setCurrentView('DASHBOARD');
      showToast('Bem-vindo(a) ao SkillHub!', `Conta criada para ${userName}. Seu progresso será salvo automaticamente!`, 'success');
    }
  };

  const registerCandidate = (data: { 
    nome: string; 
    username?: string;
    email: string; 
    profileType: CandidateProfileType; 
    bairro: string; 
    cpf: string;
    dataNascimento?: string;
    idade?: number;
    responsavelLegal?: { nome: string; parentesco: string; cpf: string; telefone: string; termoAceito: boolean };
    matriculaEscolar?: { instituicao: string; cursoOuSerie: string; turno: string; comprovanteValido: boolean };
  }) => {
    setIsAuthenticated(true);
    setRole('ALUNO');
    setCandidateProfileType(data.profileType);

    const cleanEmail = data.email.toLowerCase().trim();
    const cleanUsername = (data.username || cleanEmail.split('@')[0]).toLowerCase().trim();
    const initials = data.nome.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
    const cleanCpf = data.cpf.replace(/\D/g, '');
    const maskedCpf = cleanCpf.length === 11 
      ? `***.${cleanCpf.slice(3, 6)}.${cleanCpf.slice(6, 9)}-**`
      : '***.482.919-**';

    const isMinor = (data.idade !== undefined && data.idade < 18) || (data.dataNascimento ? new Date().getFullYear() - new Date(data.dataNascimento).getFullYear() < 18 : true);

    const account: UserAccount = {
      id: 'cand-' + Date.now(),
      nome: data.nome,
      username: cleanUsername,
      email: cleanEmail,
      role: 'ALUNO',
      profileType: data.profileType,
      bairro: data.bairro || 'Boqueirão',
      cidade: 'Curitiba',
      cpfOrCnpjMasked: maskedCpf,
      avatarInitials: initials,
      idade: data.idade || 17,
      menorDeIdade: isMinor,
      responsavelLegal: data.responsavelLegal,
      matriculaEscolar: data.matriculaEscolar,
      cursosInscritos: [],
      badgesConquistadas: [],
      horasEstudadas: 0,
      progressoGeral: 0,
      candidaturasEnviadas: []
    };
    persistSession(account);

    const newStudent: Student = {
      ...INITIAL_STUDENT,
      id: Date.now(),
      nome: data.nome,
      email: cleanEmail,
      profileType: data.profileType,
      cpfMasked: maskedCpf,
      idade: data.idade || 17,
      badgesEarned: [],
      escolaridade: data.matriculaEscolar?.cursoOuSerie || 'Ensino Médio Regular',
      turnoEscola: data.matriculaEscolar?.turno || 'Manhã',
      bio: `Estudante e candidato(a) no SkillHub em Curitiba/PR. Perfil: ${data.profileType}.`,
      endereco: {
        ...INITIAL_STUDENT.endereco,
        bairro: data.bairro || 'Boqueirão'
      }
    };

    setCurrentUser(account);
    setCompletedModules({});
    setQuizResults({});
    setQuizExecutions([]);
    setApplications([]);
    setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
    setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
    setStudent(newStudent);

    // Salvar imediatamente no LocalStorage
    if (typeof window !== 'undefined' && cleanEmail) {
      try {
        const storageKey = `${STORAGE_PREFIX}${cleanEmail}`;
        const initialRecord: UserSavedData = {
          student: newStudent,
          completedModules: {},
          quizResults: {},
          badges: INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })),
          applications: [],
          selectedCourseId: 'curso-jovem-aprendiz-avancado',
          activeModuleIndex: 0,
          candidateProfileType: data.profileType,
          currentUser: account,
          cursosInscritos: [],
          badgesConquistadas: [],
          horasEstudadas: 0,
          progressoGeral: 0,
          candidaturasEnviadas: [],
          lastView: 'DASHBOARD',
          savedAt: new Date().toISOString()
        };
        localStorage.setItem(storageKey, JSON.stringify(initialRecord));
        recordAccountInIndex(cleanEmail, data.nome, data.profileType, cleanUsername);
      } catch (e) {
        console.error('Erro ao salvar registro de cadastro:', e);
      }
    }

    // Log de auditoria LGPD se menor
    if (isMinor) {
      const log: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        type: 'LGPD_MASK',
        status: 'PROTECTED',
        details: `Cadastro de menor de 18 anos protegido. Responsável Legal: ${data.responsavelLegal?.nome || 'Validado'}. Autorização registrada conforme LGPD e Lei do Menor.`,
        source: 'Módulo de Cadastro de Menores'
      };
      setGuardrailLogs((prev) => [log, ...prev]);
    }

    setCurrentView('DASHBOARD');
    showToast('Conta Criada com Sucesso!', `Bem-vindo(a) ao SkillHub, ${data.nome}!`, 'success');
  };

  const registerCompany = (data: { 
    razaoSocial: string; 
    nomeFantasia: string; 
    cnpj: string; 
    bairro: string; 
    ramo: string; 
    cnae?: string; 
    responsavel: string; 
    email: string; 
    telefone: string;
    cotaAprendizagemCumprida?: boolean;
    termoNaoCobrancaAceito?: boolean;
  }) => {
    setIsAuthenticated(true);
    setRole('RECRUTADOR');

    const cleanCnpj = data.cnpj.replace(/\D/g, '');
    const maskedCnpj = cleanCnpj.length === 14 
      ? `${cleanCnpj.slice(0, 2)}.${cleanCnpj.slice(2, 5)}.${cleanCnpj.slice(5, 8)}/${cleanCnpj.slice(8, 12)}-${cleanCnpj.slice(12, 14)}`
      : '12.345.678/0001-90';

    const account: UserAccount = {
      id: 'emp-' + Date.now(),
      nome: data.responsavel || data.nomeFantasia,
      email: data.email,
      role: 'RECRUTADOR',
      profileType: 'JOVEM_APRENDIZ',
      bairro: data.bairro,
      cidade: 'Curitiba',
      cpfOrCnpjMasked: maskedCnpj,
      avatarInitials: (data.nomeFantasia || 'EM').slice(0, 2).toUpperCase(),
      empresaData: {
        razaoSocial: data.razaoSocial,
        nomeFantasia: data.nomeFantasia,
        cnpj: data.cnpj,
        ramoAtuacao: data.ramo,
        cnae: data.cnae || '78.10-8-00',
        responsavelRh: data.responsavel,
        telefone: data.telefone,
        cotaAprendizagemCumprida: data.cotaAprendizagemCumprida !== false,
        termoNaoCobrancaAceito: data.termoNaoCobrancaAceito !== false
      }
    };

    persistSession(account);
    setCurrentUser(account);

    const log: GuardrailLog = {
      id: 'glog-' + Date.now(),
      timestamp: new Date().toLocaleString('pt-BR'),
      type: 'CNPJ_VALIDATION',
      status: 'ALLOWED',
      details: `Empresa "${data.razaoSocial}" (CNPJ: ${maskedCnpj}) homologada com sucesso. Termos da Lei 10.097 e LGPD de Menores assinados digitalmente.`,
      source: 'Módulo de Compliance e Cadastro Empresarial'
    };
    setGuardrailLogs((prev) => [log, ...prev]);

    setCurrentView('RECRUTADOR_RH');
    showToast('Empresa Homologada!', `Sua empresa ${data.nomeFantasia} já pode publicar vagas em Curitiba!`, 'success');
  };

  const logout = () => {
    fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    localStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
    setCurrentUser(null);
    setStudent({
      ...INITIAL_STUDENT,
      id: 0,
      nome: '',
      email: '',
      badgesEarned: []
    });
    setCompletedModules({});
    setQuizResults({});
    setQuizExecutions([]);
    setApplications([]);
    setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
    setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
    setCurrentView('LOGIN');
    showToast('Sessão Encerrada', 'Você saiu com segurança do sistema.', 'info');
  };

  const resetSimulator = () => {
    setStudent(INITIAL_STUDENT);
    setVagas(INITIAL_VAGAS);
    setBadges(INITIAL_BADGES);
    setApplications(INITIAL_APPLICATIONS);
    setGuardrailLogs(INITIAL_GUARDRAILS_LOGS);
    setCompletedModules({
      'curso-jovem-aprendiz-avancado': ['mod-1', 'mod-2'],
      'curso-curriculo-plataformas': ['cur-mod-1']
    });
    showToast('Demonstração Restaurada', 'Dados restaurados para os valores padrão do sistema.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        currentView,
        setCurrentView,
        isSidebarOpen,
        setIsSidebarOpen,
        toggleSidebar,
        isAuthenticated,
        currentUser: currentUser ? {
          ...currentUser,
          cursosInscritos,
          badgesConquistadas,
          horasEstudadas,
          progressoGeral,
          candidaturasEnviadas
        } : null,
        cursosInscritos,
        badgesConquistadas,
        horasEstudadas,
        progressoGeral,
        candidaturasEnviadas,
        candidateProfileType,
        setCandidateProfileType,
        hydrateFromServerProfile,
        loginUser,
        registerCandidate,
        registerCompany,
        logout,
        selectedCourseId,
        setSelectedCourseId,
        activeModuleIndex,
        setActiveModuleIndex,
        student,
        vagas,
        vagasSource,
        vagasError,
        refreshVagas,
        refreshCandidaturas,
        badges,
        applications,
        guardrailLogs,
        completedModules,
        quizResults,
        quizExecutions,
        isLoadingQuizHistory,
        refreshQuizHistory,
        applyServerQuizSubmission,
        toasts,
        dismissToast,
        showToast,
        openCourse,
        markModuleComplete,
        submitCourseQuiz,
        completeCourseAndClaimBadge,
        applyToJob,
        addNewVacancy,
        testAntiHarassment,
        testCnpjValidation,
        filterVagasByBairro,
        filterVagasByProfile,
        resetSimulator,
        getKnownAccounts,
        theme,
        toggleTheme,
        isDemoMode
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
