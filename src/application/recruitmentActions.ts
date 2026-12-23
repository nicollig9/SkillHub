import { Application, GuardrailLog, JobVacancy, Student } from '@/types';
import {
  calculateBadgeMatchCount,
  scanVacancyForAbusiveTerms,
} from '@/domain/recruitmentMatching';

export interface JobApplicationDetails {
  curriculoTipo?: 'PDF_ANEXADO' | 'DOCUMENTO' | 'CURRICULO_SKILLHUB';
  curriculoNomeArquivo?: string;
  cartaApresentacao?: string;
  respostasTriagem?: { pergunta: string; resposta: string }[];
}

export interface JobApplicationOutcome {
  success: boolean;
  message: string;
  protocolo?: string;
  newApplication?: Application;
  updatedVagas?: JobVacancy[];
  guardrailLog?: GuardrailLog;
}

export function createJobApplicationUseCase(params: {
  vagaId: number;
  vagas: JobVacancy[];
  applications: Application[];
  student: Student;
  details?: JobApplicationDetails;
  vagaFallback?: JobVacancy;
}): JobApplicationOutcome {
  const { vagaId, vagas, applications, student, details, vagaFallback } = params;
  const vaga = vagas.find((v) => v.id === vagaId) || vagaFallback;
  if (!vaga) {
    return { success: false, message: 'Vaga não encontrada.' };
  }

  const alreadyApplied = applications.some(
    (a) => a.idVaga === vagaId && a.idAluno === student.id
  );
  if (alreadyApplied) {
    return {
      success: false,
      message: 'Você já se candidatou para esta vaga anteriormente.',
    };
  }

  const userBadgeIds = student.badgesEarned.map((b) => b.badgeId);
  const badgesCompativeis = calculateBadgeMatchCount(
    vaga.badgesRequeridas,
    userBadgeIds
  );

  const protocolCode = `#CAND-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  const newApplication: Application = {
    id: Date.now(),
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
    respostasTriagem: details?.respostasTriagem,
  };

  const updatedVagas = vagas.map((v) =>
    v.id === vagaId
      ? { ...v, candidatosInscritos: v.candidatosInscritos + 1, jaCandidatou: true }
      : v
  );

  const guardrailLog: GuardrailLog = {
    id: 'glog-' + Date.now(),
    timestamp: new Date().toLocaleString('pt-BR'),
    type: 'LGPD_MASK',
    status: 'ALLOWED',
    details: `Consentimento LGPD [${protocolCode}]: Aluno #${student.id} candidatou-se à vaga #${vaga.id} (${vaga.empresaNome}). Dados e currículo liberados exclusivamente para o RH.`,
    source: 'Módulo de Candidaturas (Candidaturas Table)',
  };

  return {
    success: true,
    message: 'Candidatura realizada com sucesso!',
    protocolo: protocolCode,
    newApplication,
    updatedVagas,
    guardrailLog,
  };
}

export function publishVacancyUseCase(
  vagaData: Omit<
    JobVacancy,
    'id' | 'dataCriacao' | 'candidatosInscritos' | 'empresaValidadaCnpj'
  >
): {
  success: boolean;
  message: string;
  blockedReason?: string;
  newVacancy?: JobVacancy;
  guardrailLog: GuardrailLog;
} {
  const scanResult = scanVacancyForAbusiveTerms(vagaData.titulo, vagaData.descricao);

  if (!scanResult.safe && scanResult.flaggedTerm) {
    return {
      success: false,
      message: `Vaga bloqueada: Termo indevido "${scanResult.flaggedTerm}" detectado.`,
      blockedReason:
        'A legislação trabalhista e os Guardrails do SkillHub proíbem cobrança de taxas em vagas de aprendizagem.',
      guardrailLog: {
        id: 'glog-' + Date.now(),
        timestamp: new Date().toLocaleString('pt-BR'),
        type: 'ANTI_FRAUD_SCAN',
        status: 'BLOCKED',
        details: `Publicação de vaga BLOQUEADA: Detectada menção a cobrança/termo abusivo: "${scanResult.flaggedTerm}". A plataforma proíbe qualquer cobrança de taxas a jovens aprendizes.`,
        source: 'Algoritmo de Varredura Anti-Fraude',
      },
    };
  }

  const newVacancy: JobVacancy = {
    ...vagaData,
    id: Date.now(),
    dataCriacao: new Date().toLocaleDateString('pt-BR'),
    candidatosInscritos: 0,
    empresaValidadaCnpj: true,
    jaCandidatou: false,
  };

  return {
    success: true,
    message: 'Vaga publicada com sucesso!',
    newVacancy,
    guardrailLog: {
      id: 'glog-' + Date.now(),
      timestamp: new Date().toLocaleString('pt-BR'),
      type: 'CNPJ_VALIDATION',
      status: 'ALLOWED',
      details: `Vaga "${vagaData.titulo}" publicada pela empresa ${vagaData.empresaNome} após aprovação nos filtros de conformidade e integridade.`,
      source: 'Módulo de Vagas (Web API .NET)',
    },
  };
}
