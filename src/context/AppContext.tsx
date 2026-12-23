'use client';

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { UserRole, CandidateProfileType, NormalizedUserType, UserAccount, Student, JobVacancy, Badge, Application, GuardrailLog, UserCourseItem } from '@/types';
import { INITIAL_STUDENT, INITIAL_VAGAS, INITIAL_BADGES, INITIAL_APPLICATIONS, INITIAL_GUARDRAILS_LOGS } from '@/data/mockData';
import { COURSES, resolveCourseAlias as resolveCourseAliasFromData } from '@/data/coursesData';
import { toCandidateProfileType } from '@/lib/userType';
import { createClient as createSupabaseBrowserClient } from '@/lib/supabase/client';
import { calculateCourseProgress, getCourseCompletedModuleIds } from '@/domain/courseProgress';
import { COURSE_CATALOG_REF } from '@/application/courseCatalogAdapter';
import {
  calculateBadgeMatchCount,
  filterVacanciesByBairro,
  filterVacanciesByProfile,
  moderateTextAntiHarassment,
  scanVacancyForAbusiveTerms,
  validateCnpjFormat,
} from '@/domain/recruitmentMatching';
import { buildDemoSessionData } from '@/application/demoSeed';
import {
  claimCourseCompletionUseCase,
  evaluateCourseQuizUseCase,
} from '@/application/courseActions';
import {
  createJobApplicationUseCase,
  publishVacancyUseCase,
} from '@/application/recruitmentActions';
import {
  buildCandidateRegistration,
  buildCompanyRegistration,
  buildNewCandidateSession,
} from '@/application/authUseCases';
import {
  getKnownAccountsFromStorage,
  loadUserRecord,
  recordAccountInStorage,
  resetBadgesState,
  resetVacanciesState,
  resolveLoginEmailOrUsername,
  saveUserRecord,
} from '@/infrastructure/userStorage';
import {
  getStorageItem,
  getStorageJSON,
  getStorageKeysByPrefix,
  removeStorageItem,
  setStorageItem,
  setStorageJSON,
  STORAGE_KEYS,
} from '@/infrastructure/storage';

function resolveCourseAlias(id: string): string {
  return resolveCourseAliasFromData(id);
}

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
  version?: number;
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
    },
    vagaFallback?: JobVacancy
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

const STORAGE_PREFIX = STORAGE_KEYS.USER_PREFIX;
const ACCOUNTS_INDEX_KEY = STORAGE_KEYS.ACCOUNTS_INDEX;
const SESSION_KEY = STORAGE_KEYS.SESSION;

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
    const savedTheme = getStorageItem(STORAGE_KEYS.THEME) as 'dark' | 'light' | null;
    if (typeof document !== 'undefined') {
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
    }
  }, []);

  useEffect(() => {
    // Invalidação e renovação de cache do localStorage (versão 4 - Reset de progresso mock antigo)
    const CURRENT_DATA_VERSION = '4';
    const cachedVersion = getStorageItem(STORAGE_KEYS.DATA_VERSION);

    if (cachedVersion !== CURRENT_DATA_VERSION) {
      setStorageItem(STORAGE_KEYS.DATA_VERSION, CURRENT_DATA_VERSION);
      const allKeys = getStorageKeysByPrefix(STORAGE_PREFIX);
      allKeys.forEach((key) => {
        const parsed = getStorageJSON<UserSavedData | null>(key, null);
        if (parsed) {
          parsed.version = 4;
          parsed.completedModules = {};
          parsed.quizResults = {};
          parsed.cursosInscritos = [];
          parsed.badgesConquistadas = [];
          parsed.horasEstudadas = 0;
          parsed.progressoGeral = 0;
          parsed.lastView = 'DASHBOARD';
          if (parsed.student) {
            parsed.student.badgesEarned = [];
          }
          setStorageJSON(key, parsed);
        }
      });
    }
  }, []);

  const persistSession = useCallback((user: UserAccount) => {
    setStorageJSON(SESSION_KEY, user);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      setStorageItem(STORAGE_KEYS.THEME, next);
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
    recordAccountInStorage(email, nome, profileType, username);
  };

  const getKnownAccounts = () => {
    return getKnownAccountsFromStorage();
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

  // 1. Cursos Inscritos (Zero para nova conta, calculado dinamicamente conforme o jovem estuda - com deduplicação)
  const cursosInscritos: UserCourseItem[] = useMemo(() => {
    const list: UserCourseItem[] = [];
    const courseIds = Array.from(new Set([
      ...Object.keys(completedModules),
      ...Object.keys(quizResults)
    ]));

    const seenCourseIds = new Set<string>();

    for (const rawId of courseIds) {
      const resolvedId = resolveCourseAlias(rawId);
      if (seenCourseIds.has(resolvedId)) continue;
      seenCourseIds.add(resolvedId);

      const course = COURSES.find((c) => c.id === resolvedId || c.id === rawId);
      if (!course) continue;

      const completedInCourse = getCourseCompletedModuleIds(course.id, completedModules, COURSE_CATALOG_REF);
      const { percentage: progress, isCompleted } = calculateCourseProgress(
        course.id,
        completedModules,
        quizResults,
        COURSE_CATALOG_REF
      );

      list.push({
        id: course.id,
        courseId: course.id,
        title: course.title,
        trackName: course.trackName || 'Trilha de Qualificação',
        category: course.category || 'Geral',
        currentModule: completedInCourse.length < course.modules.length 
          ? course.modules[completedInCourse.length]?.title || `Módulo ${completedInCourse.length + 1}`
          : (isCompleted ? 'Curso Concluído' : 'Aguardando Avaliação Final'),
        progress,
        workload: `${course.hours}h`,
        hours: course.hours,
        status: isCompleted ? 'concluido' : 'em_andamento',
        moduleIndex: Math.min(completedInCourse.length, Math.max(course.modules.length - 1, 0))
      });
    }

    return list;
  }, [completedModules, quizResults]);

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
    return cursosInscritos.reduce((acc, curr) => {
      if (curr.status === 'concluido') return acc + curr.hours;
      return acc + Math.round((curr.hours * curr.progress) / 100);
    }, 0);
  }, [cursosInscritos]);

  // 4. Progresso Geral (0% para nova conta)
  const progressoGeral = useMemo(() => {
    if (cursosInscritos.length === 0) return 0;
    const total = cursosInscritos.reduce((acc, c) => acc + c.progress, 0);
    return Math.round(total / cursosInscritos.length);
  }, [cursosInscritos]);

  // 5. Candidaturas Enviadas (Zero para nova conta)
  const candidaturasEnviadas = useMemo(() => {
    return applications;
  }, [applications]);

  // SINCRONIZAÇÃO AUTOMÁTICA DO PROGRESSO DO USUÁRIO NO LOCALSTORAGE
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isAuthenticated && currentUser && currentUser.email && currentUser.email !== 'demo@skillhub.com.br' && currentUser.role === 'ALUNO') {
      const cleanEmail = currentUser.email.toLowerCase().trim();
      saveUserRecord(cleanEmail, {
        student,
        completedModules,
        quizResults,
        badges,
        applications,
        selectedCourseId,
        activeModuleIndex,
        candidateProfileType,
        currentUser: {
          ...currentUser,
          cursosInscritos,
          badgesConquistadas,
          horasEstudadas,
          progressoGeral,
          candidaturasEnviadas
        },
        cursosInscritos,
        badgesConquistadas,
        horasEstudadas,
        progressoGeral,
        candidaturasEnviadas,
        lastView: currentView === 'LOGIN' ? 'DASHBOARD' : currentView,
        version: 2,
        savedAt: new Date().toISOString()
      });
      recordAccountInIndex(cleanEmail, student.nome, candidateProfileType);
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
    const resolvedId = resolveCourseAlias(courseId);
    setSelectedCourseId(resolvedId);
    if (moduleIndex !== undefined) {
      setActiveModuleIndex(moduleIndex);
    } else {
      // Retomar automaticamente de onde o aluno parou naquele curso
      const course = COURSES.find((c) => c.id === resolvedId || c.id === courseId);
      const doneList = completedModules[resolvedId] || completedModules[courseId] || [];
      if (course && doneList.length > 0 && doneList.length < course.modules.length) {
        setActiveModuleIndex(doneList.length);
      } else {
        setActiveModuleIndex(0);
      }
    }
    setCurrentView('CURSO_DETALHE');
  };

  const markModuleComplete = (courseId: string, moduleId: string) => {
    const resolvedId = resolveCourseAlias(courseId);
    setCompletedModules((prev) => {
      const currentList = prev[courseId] || [];
      if (!currentList.includes(moduleId)) {
        showToast('Progresso Salvo', 'Módulo concluído e salvo no seu histórico!', 'success');
        return {
          ...prev,
          [courseId]: [...currentList, moduleId],
          [resolvedId]: [...currentList, moduleId]
        };
      }
      return prev;
    });
  };

  const submitCourseQuiz = (courseId: string, scorePercentage: number, userAnswers: number[]): boolean => {
    const outcome = evaluateCourseQuizUseCase({
      courseId,
      scorePercentage,
      userAnswers,
      student,
      badges,
      completedModules,
      quizResults,
    });
    if (!outcome.found) return false;

    setCompletedModules(outcome.completedModules);
    setQuizResults(outcome.quizResults);
    setBadges(outcome.badges);
    setStudent(outcome.student);
    if (outcome.guardrailLog) {
      setGuardrailLogs((prev) => [outcome.guardrailLog!, ...prev]);
    }
    if (outcome.toast) {
      showToast(outcome.toast.title, outcome.toast.message, outcome.toast.type);
    }
    return outcome.passed;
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
    const outcome = claimCourseCompletionUseCase({
      courseId,
      student,
      badges,
      completedModules,
      quizResults,
    });
    if (!outcome.found) return false;

    setCompletedModules(outcome.completedModules);
    setQuizResults(outcome.quizResults);
    setBadges(outcome.badges);
    setStudent(outcome.student);
    if (outcome.guardrailLog) {
      setGuardrailLogs((prev) => [outcome.guardrailLog!, ...prev]);
    }
    if (outcome.toast) {
      showToast(outcome.toast.title, outcome.toast.message, outcome.toast.type);
    }
    return true;
  };

  const applyToJob = async (
    vagaId: number,
    details?: {
      curriculoTipo?: 'PDF_ANEXADO' | 'DOCUMENTO' | 'CURRICULO_SKILLHUB';
      curriculoNomeArquivo?: string;
      cartaApresentacao?: string;
      respostasTriagem?: { pergunta: string; resposta: string }[];
    },
    vagaFallback?: JobVacancy
  ) => {
    const outcome = createJobApplicationUseCase({
      vagaId,
      vagas,
      applications,
      student,
      details,
      vagaFallback,
    });
    if (!outcome.success) {
      console.error('[AppContext.applyToJob] Falha na validação da candidatura:', outcome.message);
      showToast('Não foi possível enviar', outcome.message, 'warning');
      return { success: false, message: outcome.message };
    }

    const vaga = vagas.find((v) => v.id === vagaId) || vagaFallback;
    let protocolCode = outcome.protocolo || `#CAND-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    let persistedId = outcome.newApplication?.id || Date.now();

    if (!isDemoMode && vaga) {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user?.id) {
          const authMsg = 'Sessão expirada ou não autenticada. Faça login novamente para registrar sua candidatura.';
          console.error('[AppContext.applyToJob] supabase.auth.getUser() falhou:', authError || 'user null');
          showToast('Sessão Necessária', authMsg, 'warning');
          return { success: false, message: authMsg };
        }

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
          const apiErr = data?.error || 'Faça login real para registrar sua candidatura no Supabase.';
          console.error('[AppContext.applyToJob] Erro HTTP /api/candidaturas:', res.status, apiErr);
          showToast('Candidatura não enviada', apiErr, 'warning');
          return { success: false, message: apiErr };
        }
        if (data?.candidatura?.protocolo) protocolCode = data.candidatura.protocolo;
        if (data?.candidatura?.id) persistedId = Number(data.candidatura.id);
      } catch (err: any) {
        const msg = err?.message || 'Erro de rede ao gravar candidatura no Supabase.';
        console.error('[AppContext.applyToJob] Exceção de rede ao enviar candidatura:', err);
        showToast('Erro ao Enviar Candidatura', msg, 'error');
        return { success: false, message: msg };
      }
    }

    if (outcome.newApplication) {
      const persistedApp: Application = {
        ...outcome.newApplication,
        id: persistedId,
        protocolo: protocolCode,
      };
      setApplications((prev) => [persistedApp, ...prev]);
    }
    if (outcome.updatedVagas) {
      setVagas(outcome.updatedVagas);
    }
    if (outcome.guardrailLog) {
      setGuardrailLogs((prev) => [outcome.guardrailLog!, ...prev]);
    }

    showToast(
      'Candidatura Protocolada!',
      `Protocolo ${protocolCode} emitido para ${vaga?.titulo || 'Vaga'} na ${vaga?.empresaNome || 'Empresa'}.`,
      'success'
    );

    return { success: true, message: outcome.message, protocolo: protocolCode };
  };

  const addNewVacancy = (vagaData: Omit<JobVacancy, 'id' | 'dataCriacao' | 'candidatosInscritos' | 'empresaValidadaCnpj'>) => {
    const outcome = publishVacancyUseCase(vagaData);
    setGuardrailLogs((prev) => [outcome.guardrailLog, ...prev]);

    if (!outcome.success) {
      showToast(
        '⚠️ Publicação Bloqueada pelo Guardrail Anti-Fraude',
        outcome.message,
        'error'
      );
      return {
        success: false,
        message: outcome.message,
        blockedReason: outcome.blockedReason,
      };
    }

    if (outcome.newVacancy) {
      setVagas((prev) => [outcome.newVacancy!, ...prev]);
    }
    showToast('Vaga Publicada!', `A vaga foi cadastrada com sucesso e está visível para candidatos no mapa.`, 'success');
    return { success: true, message: outcome.message };
  };

  const testAntiHarassment = (text: string) => {
    const result = moderateTextAntiHarassment(text);

    if (!result.safe) {
      const log: GuardrailLog = {
        id: 'glog-' + Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        type: 'ANTI_HARASSMENT',
        status: 'BLOCKED',
        details: `Filtro de moderação bloqueou termos impróprios: ${result.flaggedTerms.join(', ')}. Texto higienizado automaticamente.`,
        source: 'Serviço de Moderação em Tempo Real'
      };
      setGuardrailLogs((prev) => [log, ...prev]);
    }

    return result;
  };

  const testCnpjValidation = (cnpj: string) => {
    return validateCnpjFormat(cnpj);
  };

  const filterVagasByBairro = (bairro: string) => {
    return filterVacanciesByBairro(vagas, bairro);
  };

  const filterVagasByProfile = (profile?: CandidateProfileType, bairro?: string) => {
    return filterVacanciesByProfile(vagas, profile || candidateProfileType, bairro);
  };

  // LOGIN DO USUÁRIO COM RETOMADA DE ONDE PAROU
  const loginUser = (email: string, targetRole: UserRole, profileType: CandidateProfileType = 'JOVEM_APRENDIZ', name?: string, isDemo: boolean = false) => {
    setIsAuthenticated(true);
    setRole(targetRole);

    if (isDemo) {
      setCandidateProfileType(profileType);
      const demo = buildDemoSessionData(
        targetRole,
        profileType,
        {
          initialStudent: INITIAL_STUDENT,
          initialBadges: INITIAL_BADGES,
          initialVacancies: INITIAL_VAGAS,
        },
        name
      );
      persistSession(demo.account);
      setCurrentUser(demo.account);
      setCompletedModules(demo.completedModules);
      setQuizResults(demo.quizResults);
      setApplications(demo.applications);
      setBadges(demo.badges);
      setVagas(demo.vagas);
      setStudent(demo.student);
      setSelectedCourseId(demo.selectedCourseId);
      setActiveModuleIndex(0);
      setCurrentView(targetRole === 'RECRUTADOR' ? 'RECRUTADOR_RH' : 'DASHBOARD');
      showToast('Modo Demonstração Ativado', demo.toastMessage, 'info');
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
    const cleanEmail = resolveLoginEmailOrUsername(email || '');
    const savedData = cleanEmail ? loadUserRecord(cleanEmail) : null;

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

      const nextView = (savedData.lastView && savedData.lastView !== 'LOGIN' ? savedData.lastView : 'DASHBOARD') as AppView;
      setCurrentView(nextView);

      showToast(
        'Sessão e Progresso Restaurados! 🚀',
        `Olá de volta, ${savedData.student.nome}! Foram recuperados ${totalConcluidos} módulos concluídos, ${totalSelos} badges e ${totalApps} candidaturas.`,
        'success'
      );
    } else {
      // CONTA NOVA / PRIMEIRO LOGIN: COMEÇA DO ZERO ABSOLUTO
      const { account: newAccount, student: newStudent, initialRecord } = buildNewCandidateSession({
        email: cleanEmail,
        profileType,
        name,
        defaults: {
          initialStudent: INITIAL_STUDENT,
          initialBadges: INITIAL_BADGES,
        },
      });

      persistSession(newAccount);
      setCandidateProfileType(profileType);
      setCurrentUser(newAccount);
      setCompletedModules({});
      setQuizResults({});
      setApplications([]);
      setBadges(resetBadgesState());
      setVagas(resetVacanciesState());
      setStudent(newStudent);

      if (cleanEmail) {
        saveUserRecord(cleanEmail, initialRecord);
        recordAccountInIndex(cleanEmail, newAccount.nome, profileType);
      }

      setCurrentView('DASHBOARD');
      showToast('Bem-vindo(a) ao SkillHub!', `Conta criada para ${newAccount.nome}. Seu progresso será salvo automaticamente!`, 'success');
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

    const { cleanEmail, cleanUsername, account, student: newStudent, initialRecord, minorLog } =
      buildCandidateRegistration(data, {
        initialStudent: INITIAL_STUDENT,
        initialBadges: INITIAL_BADGES,
      });

    persistSession(account);
    setCurrentUser(account);
    setCompletedModules({});
    setQuizResults({});
    setQuizExecutions([]);
    setApplications([]);
    setBadges(resetBadgesState());
    setVagas(resetVacanciesState());
    setStudent(newStudent);

    if (cleanEmail) {
      saveUserRecord(cleanEmail, initialRecord);
      recordAccountInIndex(cleanEmail, data.nome, data.profileType, cleanUsername);
    }

    if (minorLog) {
      setGuardrailLogs((prev) => [minorLog, ...prev]);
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

    const { account, guardrailLog } = buildCompanyRegistration(data);
    persistSession(account);
    setCurrentUser(account);
    setGuardrailLogs((prev) => [guardrailLog, ...prev]);

    setCurrentView('RECRUTADOR_RH');
    showToast('Empresa Homologada!', `Sua empresa ${data.nomeFantasia} já pode publicar vagas em Curitiba!`, 'success');
  };

  const logout = () => {
    fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    removeStorageItem(SESSION_KEY);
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
    setStudent({
      ...INITIAL_STUDENT,
      badgesEarned: []
    });
    setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
    setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
    setApplications([]);
    setGuardrailLogs(INITIAL_GUARDRAILS_LOGS);
    setCompletedModules({});
    setQuizResults({});
    showToast('Dados Zerados', 'Progresso, cursos e avaliações foram zerados com sucesso.', 'info');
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
