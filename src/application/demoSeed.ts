import {
  Application,
  Badge,
  CandidateProfileType,
  JobVacancy,
  Student,
  UserAccount,
  UserRole,
} from '@/types';
import { CompletedModulesMap, QuizResultsMap } from '@/domain/courseProgress';

export interface DemoSeedBase {
  initialStudent: Student;
  initialBadges: Badge[];
  initialVacancies: JobVacancy[];
}

export interface DemoSessionBundle {
  account: UserAccount;
  student: Student;
  completedModules: CompletedModulesMap;
  quizResults: QuizResultsMap;
  applications: Application[];
  badges: Badge[];
  vagas: JobVacancy[];
  selectedCourseId: string;
  toastMessage: string;
}

/**
 * Constrói o estado inicial completo para o Modo Demonstração (Aluno ou Empresa).
 */
export function buildDemoSessionData(
  targetRole: UserRole,
  profileType: CandidateProfileType,
  seedBase: DemoSeedBase,
  customName?: string
): DemoSessionBundle {
  const {
    initialStudent: INITIAL_STUDENT,
    initialBadges: INITIAL_BADGES,
    initialVacancies: INITIAL_VAGAS,
  } = seedBase;
  const isCompany = targetRole === 'RECRUTADOR';
  const studentName = 'Lucas Andrade';

  const account: UserAccount = {
    id: isCompany ? 'emp-demo' : 'usr-demo',
    nome: isCompany ? 'Renault do Brasil (RH Curitiba)' : customName || studentName,
    email: isCompany ? 'rh.demo@empresa.com.br' : 'demo@skillhub.com.br',
    role: targetRole,
    profileType,
    bairro: isCompany ? 'CIC' : 'Boqueirão',
    cidade: 'Curitiba',
    cpfOrCnpjMasked: isCompany ? '02.535.534/0001-38' : '***.729.418-**',
    avatarInitials: isCompany ? 'RH' : 'LA',
    idade: isCompany ? 35 : 18,
    menorDeIdade: false,
    isDemo: true,
    empresaData: isCompany
      ? {
          razaoSocial: 'Renault do Brasil S.A.',
          nomeFantasia: 'Renault do Brasil (Complexo Ayrton Senna - Curitiba & RMC)',
          cnpj: '02.535.534/0001-38',
          ramoAtuacao: 'Indústria Automotiva & Mobilidade Sustentável',
          cnae: '29.10-7-01',
          responsavelRh: 'Mariana Albuquerque (Gerente de Talentos)',
          telefone: '(41) 3380-2000',
          cotaAprendizagemCumprida: true,
          termoNaoCobrancaAceito: true,
        }
      : undefined,
  };

  if (isCompany) {
    return {
      account,
      student: { ...INITIAL_STUDENT },
      completedModules: {},
      quizResults: {},
      applications: [],
      badges: INITIAL_BADGES,
      vagas: INITIAL_VAGAS,
      selectedCourseId: 'curso-jovem-aprendiz-avancado',
      toastMessage:
        'Você está navegando como Empresa / Recrutador RH (Renault) com dados completos pré-carregados para avaliação.',
    };
  }

  const completedModules: CompletedModulesMap = {
    'excel-avancado': ['exc-av-mod-1', 'exc-av-mod-2', 'exc-av-mod-3', 'exc-av-mod-4'],
    'curso-analise-dados-power-bi': ['pbi-mod-1', 'pbi-mod-2', 'pbi-mod-3', 'pbi-mod-4'],
    'curso-soft-skills-comunicacao-interpessoal': ['soft-skills-mod-1', 'soft-skills-mod-2'],
    'curso-rotinas-administrativas': [
      'rot-adm-mod-1',
      'rot-adm-mod-2',
      'rot-adm-mod-3',
      'rot-adm-mod-4',
    ],
    'curso-ia-produtividade': ['ia-prod-mod-1', 'ia-prod-mod-2'],
  };

  const quizResults: QuizResultsMap = {
    'excel-avancado': {
      score: 100,
      passed: true,
      answers: [0, 1, 0, 2, 1, 0, 1],
      date: '20/11/2026',
    },
    'curso-analise-dados-power-bi': {
      score: 95,
      passed: true,
      answers: [1, 0, 2, 1, 0, 1, 2],
      date: '21/11/2026',
    },
    'curso-soft-skills-comunicacao-interpessoal': {
      score: 100,
      passed: true,
      answers: [0, 1, 0, 1, 2, 0, 1],
      date: '22/11/2026',
    },
    'curso-rotinas-administrativas': {
      score: 90,
      passed: true,
      answers: [1, 0, 1, 0, 2, 1, 0],
      date: '23/11/2026',
    },
  };

  const student: Student = {
    ...INITIAL_STUDENT,
    id: 1001,
    nome: studentName,
    email: 'demo@skillhub.com.br',
    profileType,
    cpfMasked: '***.729.418-**',
    idade: 18,
    bio: 'Estudante de Curitiba/PR em capacitação contínua. Foco em Análise de Dados, Excel Avançado, Power BI e Rotinas Administrativas.',
    endereco: {
      ...INITIAL_STUDENT.endereco,
      bairro: 'Boqueirão',
      cidade: 'Curitiba',
      estado: 'PR',
    },
    badgesEarned: [
      {
        badgeId: 'badge-produtividade & tecnologia',
        date: '20/11/2026',
        score: 100,
        code: 'SKILL-PR-2026-8812Z',
      },
      {
        badgeId: 'badge-análise de dados & bi',
        date: '21/11/2026',
        score: 95,
        code: 'SKILL-PR-2026-9430Z',
      },
      {
        badgeId: 'badge-atitude profissional',
        date: '22/11/2026',
        score: 100,
        code: 'SKILL-PR-2026-7150Z',
      },
      {
        badgeId: 'badge-rotinas administrativas',
        date: '23/11/2026',
        score: 90,
        code: 'SKILL-PR-2026-6214Z',
      },
    ],
  };

  const applications: Application[] = [
    {
      id: 9001,
      protocolo: '#CAND-2026-88192',
      idVaga: 1,
      vagaTitulo: 'Jovem Aprendiz em Logística e Suprimentos',
      empresaNome: 'Bosch Curitiba (Unidade CIC)',
      bairroVaga: 'CIC',
      idAluno: 1001,
      alunoNome: studentName,
      alunoBairro: 'Boqueirão',
      dataCandidatura: '22/11/2026 14:30',
      status: 'EM_ANALISE',
      badgesCompatíveis: 2,
      totalBadgesRequeridas: 2,
      lgpdDadosLiberados: true,
      curriculoTipo: 'CURRICULO_SKILLHUB',
      cartaApresentacao:
        'Tenho grande interesse em atuar na área de suprimentos e logística da Bosch Curitiba, aplicando meus conhecimentos em Excel Avançado e Power BI.',
    },
    {
      id: 9002,
      protocolo: '#CAND-2026-94301',
      idVaga: 2,
      vagaTitulo: 'Jovem Aprendiz Administrativo & Atendimento',
      empresaNome: 'Supermercados Condor (Filial Boqueirão)',
      bairroVaga: 'Boqueirão',
      idAluno: 1001,
      alunoNome: studentName,
      alunoBairro: 'Boqueirão',
      dataCandidatura: '23/11/2026 10:15',
      status: 'ENTREVISTA_AGENDADA',
      badgesCompatíveis: 2,
      totalBadgesRequeridas: 2,
      lgpdDadosLiberados: true,
      curriculoTipo: 'CURRICULO_SKILLHUB',
      cartaApresentacao:
        'Residente no Boqueirão, busco oportunidade próxima de casa para contribuir com organização administrativa e atendimento.',
    },
  ];

  const badges: Badge[] = INITIAL_BADGES.map((b) => {
    if (b.title.toLowerCase().includes('excel') || b.id.includes('produtividade')) {
      return { ...b, dateEarned: '20/11/2026', score: 100, codeVerificador: 'SKILL-PR-2026-8812Z' };
    }
    if (
      b.title.toLowerCase().includes('power bi') ||
      b.id.includes('análise de dados') ||
      b.id.includes('dados')
    ) {
      return { ...b, dateEarned: '21/11/2026', score: 95, codeVerificador: 'SKILL-PR-2026-9430Z' };
    }
    if (b.title.toLowerCase().includes('soft skills') || b.id.includes('atitude')) {
      return { ...b, dateEarned: '22/11/2026', score: 100, codeVerificador: 'SKILL-PR-2026-7150Z' };
    }
    if (b.title.toLowerCase().includes('rotinas') || b.id.includes('administrativ')) {
      return { ...b, dateEarned: '23/11/2026', score: 90, codeVerificador: 'SKILL-PR-2026-6214Z' };
    }
    return { ...b, dateEarned: undefined, score: undefined, codeVerificador: undefined };
  });

  const vagas: JobVacancy[] = INITIAL_VAGAS.map((v) => ({
    ...v,
    jaCandidatou: v.id === 1 || v.id === 2,
    candidatosInscritos:
      v.id === 1 || v.id === 2 ? v.candidatosInscritos + 1 : v.candidatosInscritos,
  }));

  return {
    account,
    student,
    completedModules,
    quizResults,
    applications,
    badges,
    vagas,
    selectedCourseId: 'excel-avancado',
    toastMessage:
      'Você está navegando como Lucas Andrade (Candidato Modelo) com dados completos pré-carregados para avaliação.',
  };
}
