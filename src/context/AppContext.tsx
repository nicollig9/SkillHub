'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { UserRole, CandidateProfileType, UserAccount, Student, JobVacancy, Badge, Application, GuardrailLog, UserCourseItem } from '@/types';
import { INITIAL_STUDENT, INITIAL_VAGAS, INITIAL_BADGES, INITIAL_APPLICATIONS, INITIAL_GUARDRAILS_LOGS } from '@/data/mockData';
import { COURSES, resolveCourseAlias as resolveCourseAliasFromData } from '@/data/coursesData';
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
  clearAllCourseProgressStorage,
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
  badges: Badge[];
  applications: Application[];
  guardrailLogs: GuardrailLog[];
  completedModules: Record<string, string[]>; // courseId -> moduleIds[]
  quizResults: Record<string, { score: number; passed: boolean; answers: number[]; date: string }>;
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
  ) => { success: boolean; message: string; protocolo?: string };
  addNewVacancy: (vaga: Omit<JobVacancy, 'id' | 'dataCriacao' | 'candidatosInscritos' | 'empresaValidadaCnpj'>) => { success: boolean; message: string; blockedReason?: string };
  testAntiHarassment: (text: string) => { safe: boolean; flaggedTerms: string[]; sanitized: string };
  testCnpjValidation: (cnpj: string) => { valid: boolean; companyName?: string; status?: string };
  filterVagasByBairro: (bairro: string) => JobVacancy[];
  filterVagasByProfile: (profile?: CandidateProfileType, bairro?: string) => JobVacancy[];
  updateUserAvatar: (avatarUrl: string | null) => void;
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
  const [badges, setBadges] = useState<Badge[]>(INITIAL_BADGES);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [guardrailLogs, setGuardrailLogs] = useState<GuardrailLog[]>(INITIAL_GUARDRAILS_LOGS);
  
  const [completedModules, setCompletedModules] = useState<Record<string, string[]>>({});
  const [quizResults, setQuizResults] = useState<Record<string, { score: number; passed: boolean; answers: number[]; date: string }>>({});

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
    // Invalidação e renovação de cache do localStorage (versão 4 - Reset total de progresso mock)
    const CURRENT_DATA_VERSION = '4';
    const cachedVersion = getStorageItem(STORAGE_KEYS.DATA_VERSION);

    if (cachedVersion !== CURRENT_DATA_VERSION) {
      setStorageItem(STORAGE_KEYS.DATA_VERSION, CURRENT_DATA_VERSION);
      removeStorageItem(SESSION_KEY);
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

    // Requisito 1: A aplicação deve SEMPRE abrir na tela de login por padrão (sem auto-login silencioso de sessões antigas)
    removeStorageItem(SESSION_KEY);
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentView('LOGIN');
  }, []);

  const persistSession = (user: UserAccount) => {
    setStorageJSON(SESSION_KEY, user);
  };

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
      const badgeObj = badges.find((item) => item.id.includes(b.badgeId.replace('badge-', '')) || b.badgeId.includes(item.id.replace('badge-', '')));
      return {
        badgeId: b.badgeId,
        title: badgeObj?.title || 'Badge Conquistada',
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
    const course = COURSES.find((c) => c.id === resolveCourseAlias(courseId) || c.id === courseId);
    const resolvedId = course?.id || resolveCourseAlias(courseId);
    setSelectedCourseId(resolvedId);

    if (course && isAuthenticated && role === 'ALUNO') {
      setCompletedModules((prev) => {
        if (prev[resolvedId] !== undefined || prev[courseId] !== undefined) {
          return prev;
        }
        return {
          ...prev,
          [resolvedId]: [],
        };
      });
    }

    if (moduleIndex !== undefined) {
      setActiveModuleIndex(moduleIndex);
    } else {
      // Retomar automaticamente de onde o aluno parou naquele curso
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
      const currentList = prev[resolvedId] || prev[courseId] || [];
      if (!currentList.includes(moduleId)) {
        showToast('Progresso Salvo', 'Módulo concluído e salvo no seu histórico!', 'success');
        const nextList = [...currentList, moduleId];
        return {
          ...prev,
          [courseId]: nextList,
          [resolvedId]: nextList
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

  const applyToJob = (
    vagaId: number, 
    details?: {
      curriculoTipo?: 'PDF_ANEXADO' | 'DOCUMENTO' | 'CURRICULO_SKILLHUB';
      curriculoNomeArquivo?: string;
      cartaApresentacao?: string;
      respostasTriagem?: { pergunta: string; resposta: string }[];
    }
  ) => {
    const outcome = createJobApplicationUseCase({
      vagaId,
      vagas,
      applications,
      student,
      details,
    });
    if (!outcome.success) {
      return { success: false, message: outcome.message };
    }

    if (outcome.newApplication) {
      setApplications((prev) => [outcome.newApplication!, ...prev]);
    }
    if (outcome.updatedVagas) {
      setVagas(outcome.updatedVagas);
    }
    if (outcome.guardrailLog) {
      setGuardrailLogs((prev) => [outcome.guardrailLog!, ...prev]);
    }

    const vaga = vagas.find((v) => v.id === vagaId);
    showToast(
      'Candidatura Protocolada!',
      `Protocolo ${outcome.protocolo} emitido para ${vaga?.titulo || 'Vaga'} na ${vaga?.empresaNome || 'Empresa'}.`,
      'success'
    );

    return { success: true, message: outcome.message, protocolo: outcome.protocolo };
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
      
      const restoredAvatar = savedData.student.avatarUrl ?? savedData.currentUser?.avatarUrl ?? undefined;
      const baseRestoredUser: UserAccount = savedData.currentUser || {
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
      const restoredUser: UserAccount = {
        ...baseRestoredUser,
        avatarUrl: restoredAvatar,
      };
      persistSession(restoredUser);
      setCurrentUser(restoredUser);
      setStudent({
        ...savedData.student,
        avatarUrl: restoredAvatar,
      });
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
    setApplications([]);
    setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
    setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
    setCurrentView('LOGIN');
    showToast('Sessão Encerrada', 'Você saiu com segurança do sistema.', 'info');
  };

  const updateUserAvatar = (avatarUrl: string | null) => {
    const normalized = avatarUrl || undefined;
    setStudent((prev) => ({
      ...prev,
      avatarUrl: normalized,
    }));
    setCurrentUser((prev) => {
      if (!prev) return null;
      const next: UserAccount = {
        ...prev,
        avatarUrl: normalized,
      };
      persistSession(next);
      return next;
    });
    if (normalized) {
      showToast('Foto de Perfil Atualizada', 'Sua foto de perfil foi salva com sucesso.', 'success');
    } else {
      showToast('Foto de Perfil Removida', 'Seu perfil voltou a exibir as iniciais padrão.', 'info');
    }
  };

  const resetSimulator = () => {
    setStudent({
      ...INITIAL_STUDENT,
      badgesEarned: [],
      avatarUrl: undefined,
    });
    setCurrentUser((prev) => {
      if (!prev) return null;
      const next: UserAccount = {
        ...prev,
        avatarUrl: undefined,
      };
      persistSession(next);
      return next;
    });
    setVagas(INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false })));
    setBadges(INITIAL_BADGES.map((b) => ({ ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined })));
    setApplications([]);
    setGuardrailLogs(INITIAL_GUARDRAILS_LOGS);
    setCompletedModules({});
    setQuizResults({});
    clearAllCourseProgressStorage();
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
        badges,
        applications,
        guardrailLogs,
        completedModules,
        quizResults,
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
        updateUserAvatar,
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
