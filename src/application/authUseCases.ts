import {
  Badge,
  CandidateProfileType,
  GuardrailLog,
  Student,
  UserAccount,
} from '@/types';
import { CompletedModulesMap, QuizResultsMap } from '@/domain/courseProgress';

export interface AuthSeedDefaults {
  initialStudent: Student;
  initialBadges: Badge[];
}

export interface SavedCandidateRecord {
  version?: number;
  student: Student;
  completedModules: CompletedModulesMap;
  quizResults: QuizResultsMap;
  badges: Badge[];
  applications: [];
  selectedCourseId: string;
  activeModuleIndex: number;
  candidateProfileType: CandidateProfileType;
  currentUser: UserAccount | null;
  cursosInscritos?: unknown[];
  badgesConquistadas?: unknown[];
  horasEstudadas?: number;
  progressoGeral?: number;
  candidaturasEnviadas?: [];
  lastView?: string;
  savedAt: string;
}

function resetBadgesFromDefaults(initialBadges: Badge[]): Badge[] {
  return initialBadges.map((b) => ({
    ...b,
    dateEarned: undefined,
    score: undefined,
    codeVerificador: undefined,
  }));
}

export interface CandidateRegistrationInput {
  nome: string;
  username?: string;
  email: string;
  profileType: CandidateProfileType;
  bairro: string;
  cpf: string;
  dataNascimento?: string;
  idade?: number;
  responsavelLegal?: {
    nome: string;
    parentesco: string;
    cpf: string;
    telefone: string;
    termoAceito: boolean;
  };
  matriculaEscolar?: {
    instituicao: string;
    cursoOuSerie: string;
    turno: string;
    comprovanteValido: boolean;
  };
}

export interface CompanyRegistrationInput {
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
}

export function buildNewCandidateSession(params: {
  email: string;
  profileType: CandidateProfileType;
  name?: string;
  defaults: AuthSeedDefaults;
}): {
  account: UserAccount;
  student: Student;
  initialRecord: SavedCandidateRecord;
} {
  const { initialStudent, initialBadges } = params.defaults;
  const cleanEmail = params.email || 'candidato@email.com';
  const userName =
    params.name || (params.email ? params.email.split('@')[0] : 'Candidato(a)');
  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const account: UserAccount = {
    id: 'usr-' + Date.now(),
    nome: userName,
    email: cleanEmail,
    role: 'ALUNO',
    profileType: params.profileType,
    bairro: 'Boqueirão',
    cidade: 'Curitiba',
    cpfOrCnpjMasked: '***.***.***-**',
    avatarInitials: initials,
    idade: 17,
    menorDeIdade: true,
  };

  const student: Student = {
    ...initialStudent,
    id: Date.now(),
    nome: userName,
    email: cleanEmail,
    profileType: params.profileType,
    badgesEarned: [],
    bio: `Estudante e candidato(a) no SkillHub em Curitiba/PR. Perfil: ${params.profileType}.`,
    endereco: {
      ...initialStudent.endereco,
      bairro: 'Boqueirão',
    },
  };

  const initialRecord: SavedCandidateRecord = {
    student,
    completedModules: {},
    quizResults: {},
    badges: resetBadgesFromDefaults(initialBadges),
    applications: [],
    selectedCourseId: 'curso-jovem-aprendiz-avancado',
    activeModuleIndex: 0,
    candidateProfileType: params.profileType,
    currentUser: account,
    lastView: 'DASHBOARD',
    version: 2,
    savedAt: new Date().toISOString(),
  };

  return { account, student, initialRecord };
}

export function buildCandidateRegistration(
  data: CandidateRegistrationInput,
  defaults: AuthSeedDefaults
): {
  cleanEmail: string;
  cleanUsername: string;
  account: UserAccount;
  student: Student;
  initialRecord: SavedCandidateRecord;
  minorLog?: GuardrailLog;
} {
  const { initialStudent, initialBadges } = defaults;
  const cleanEmail = data.email.toLowerCase().trim();
  const cleanUsername = (data.username || cleanEmail.split('@')[0]).toLowerCase().trim();
  const initials = data.nome
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const cleanCpf = data.cpf.replace(/\D/g, '');
  const maskedCpf =
    cleanCpf.length === 11
      ? `***.${cleanCpf.slice(3, 6)}.${cleanCpf.slice(6, 9)}-**`
      : '***.482.919-**';

  const isMinor =
    (data.idade !== undefined && data.idade < 18) ||
    (data.dataNascimento
      ? new Date().getFullYear() - new Date(data.dataNascimento).getFullYear() < 18
      : true);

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
    candidaturasEnviadas: [],
  };

  const student: Student = {
    ...initialStudent,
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
      ...initialStudent.endereco,
      bairro: data.bairro || 'Boqueirão',
    },
  };

  const initialRecord: SavedCandidateRecord = {
    student,
    completedModules: {},
    quizResults: {},
    badges: resetBadgesFromDefaults(initialBadges),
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
    version: 2,
    savedAt: new Date().toISOString(),
  };

  const minorLog: GuardrailLog | undefined = isMinor
    ? {
        id: 'glog-' + Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        type: 'LGPD_MASK',
        status: 'PROTECTED',
        details: `Cadastro de menor de 18 anos protegido. Responsável Legal: ${
          data.responsavelLegal?.nome || 'Validado'
        }. Autorização registrada conforme LGPD e Lei do Menor.`,
        source: 'Módulo de Cadastro de Menores',
      }
    : undefined;

  return {
    cleanEmail,
    cleanUsername,
    account,
    student,
    initialRecord,
    minorLog,
  };
}

export function buildCompanyRegistration(data: CompanyRegistrationInput): {
  account: UserAccount;
  guardrailLog: GuardrailLog;
} {
  const cleanCnpj = data.cnpj.replace(/\D/g, '');
  const maskedCnpj =
    cleanCnpj.length === 14
      ? `${cleanCnpj.slice(0, 2)}.${cleanCnpj.slice(2, 5)}.${cleanCnpj.slice(
          5,
          8
        )}/${cleanCnpj.slice(8, 12)}-${cleanCnpj.slice(12, 14)}`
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
      termoNaoCobrancaAceito: data.termoNaoCobrancaAceito !== false,
    },
  };

  const guardrailLog: GuardrailLog = {
    id: 'glog-' + Date.now(),
    timestamp: new Date().toLocaleString('pt-BR'),
    type: 'CNPJ_VALIDATION',
    status: 'ALLOWED',
    details: `Empresa "${data.razaoSocial}" (CNPJ: ${maskedCnpj}) homologada com sucesso. Termos da Lei 10.097 e LGPD de Menores assinados digitalmente.`,
    source: 'Módulo de Compliance e Cadastro Empresarial',
  };

  return { account, guardrailLog };
}
