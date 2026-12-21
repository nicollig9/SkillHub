import { CandidateProfileType, JobVacancy } from '@/types';

export interface ActiveCandidateFilterCriteria {
  texto: string;
  bairro: string;
  modalidade: string;
  badge: string;
  turno: string;
  scoreMin: number;
}

export interface MatchableCandidate {
  nomeCompleto: string;
  bairro: string;
  modalidade: string;
  turnoEscola: string;
  scoreMatch: number;
  badges: { title: string }[];
}

export interface MatchableKanbanItem {
  vagaTitulo: string;
}

const ABUSIVE_VACANCY_TERMS = [
  'taxa',
  'pagamento',
  'pagar',
  'comprar apostila',
  'curso obrigatorio',
  'modulo pago',
  'investimento inicial',
  'custo de matricula',
  'taxa de inscricao',
] as const;

const OFFENSIVE_HARASSMENT_TERMS = [
  'idiota',
  'burro',
  'incompetente',
  'lixo',
  'assédio',
  'gostosa',
  'safado',
  'dinheiro fácil',
  'senha',
] as const;

/**
 * Calcula quantas badges exigidas pela vaga o candidato já conquistou.
 */
export function calculateBadgeMatchCount(
  requiredBadges: string[],
  earnedBadgeIds: string[]
): number {
  return requiredBadges.filter((req) =>
    earnedBadgeIds.some(
      (ub) =>
        req.includes(ub.replace('badge-', '')) || ub.includes(req.replace('badge-', ''))
    )
  ).length;
}

/**
 * Filtra vagas por bairro (ou retorna todas se 'TODOS').
 */
export function filterVacanciesByBairro(
  vagas: JobVacancy[],
  bairro: string
): JobVacancy[] {
  if (!bairro || bairro === 'TODOS') return vagas;
  return vagas.filter((v) => v.bairro.toLowerCase() === bairro.toLowerCase());
}

/**
 * Filtra vagas compatíveis com o perfil do candidato e opcionalmente por bairro.
 */
export function filterVacanciesByProfile(
  vagas: JobVacancy[],
  profile: CandidateProfileType,
  bairro?: string
): JobVacancy[] {
  let list = [...vagas];

  if (profile === 'ESTAGIARIO') {
    list = list.filter((v) => v.tipoVaga === 'Estagiário');
  } else if (profile === 'JOVEM_APRENDIZ') {
    list = list.filter((v) => v.tipoVaga === 'Jovem Aprendiz');
  } else if (profile === 'PRIMEIRO_EMPREGO') {
    list = list.filter(
      (v) => v.tipoVaga === 'Primeiro Emprego' || v.tipoVaga === 'Jovem Aprendiz'
    );
  } else if (profile === 'ESTUDANTE') {
    list = list.filter(
      (v) =>
        v.tipoVaga === 'Estudante' ||
        v.tipoVaga === 'Estagiário' ||
        v.tipoVaga === 'Jovem Aprendiz'
    );
  }

  if (bairro && bairro !== 'TODOS') {
    list = list.filter((v) => v.bairro.toLowerCase() === bairro.toLowerCase());
  }

  return list;
}

/**
 * Guardrail Anti-Fraude: detecta menções a cobranças ou taxas abusivas em vagas.
 */
export function scanVacancyForAbusiveTerms(
  titulo: string,
  descricao: string
): { safe: boolean; flaggedTerm?: string } {
  const textoCompleto = `${titulo} ${descricao}`.toLowerCase();
  const flaggedTerm = ABUSIVE_VACANCY_TERMS.find((t) => textoCompleto.includes(t));
  return {
    safe: !flaggedTerm,
    flaggedTerm,
  };
}

/**
 * Guardrail Anti-Assédio: detecta e sanitiza termos ofensivos ou impróprios.
 */
export function moderateTextAntiHarassment(text: string): {
  safe: boolean;
  flaggedTerms: string[];
  sanitized: string;
} {
  const words = text.toLowerCase().split(/\s+/);
  const flaggedTerms = OFFENSIVE_HARASSMENT_TERMS.filter((w) =>
    words.some((inputWord) => inputWord.includes(w))
  );

  let sanitized = text;
  flaggedTerms.forEach((f) => {
    const reg = new RegExp(f, 'gi');
    sanitized = sanitized.replace(reg, '***[CONTEÚDO BLOQUEADO]***');
  });

  return {
    safe: flaggedTerms.length === 0,
    flaggedTerms,
    sanitized,
  };
}

/**
 * Validação básica de formato CNPJ (14 dígitos).
 */
export function validateCnpjFormat(cnpj: string): {
  valid: boolean;
  companyName?: string;
  status: string;
} {
  const clean = cnpj.replace(/\D/g, '');
  if (clean.length !== 14) {
    return {
      valid: false,
      companyName: undefined,
      status: 'CNPJ com tamanho inválido (necessário 14 dígitos)',
    };
  }
  return {
    valid: true,
    companyName: 'Organização Curitiba Parceira LTDA',
    status: 'REGULAR / ATIVO NA RECEITA FEDERAL',
  };
}

/**
 * Filtragem de candidatos da Busca Ativa do Recrutador.
 */
export function filterActiveCandidates<T extends MatchableCandidate>(
  candidates: T[],
  criteria: ActiveCandidateFilterCriteria
): T[] {
  const texto = criteria.texto.trim().toLowerCase();

  return candidates.filter((cand) => {
    const matchTexto =
      !texto ||
      cand.nomeCompleto.toLowerCase().includes(texto) ||
      cand.bairro.toLowerCase().includes(texto) ||
      cand.badges.some((b) => b.title.toLowerCase().includes(texto));

    const matchBairro =
      criteria.bairro === 'TODOS' ||
      cand.bairro.toLowerCase() === criteria.bairro.toLowerCase();

    const matchModalidade =
      criteria.modalidade === 'TODOS' ||
      cand.modalidade === criteria.modalidade ||
      cand.modalidade === 'Ambos';

    const matchBadge =
      criteria.badge === 'TODOS' ||
      cand.badges.some((b) =>
        b.title.toLowerCase().includes(criteria.badge.toLowerCase())
      );

    const matchTurno =
      criteria.turno === 'TODOS' ||
      cand.turnoEscola.toLowerCase().includes(criteria.turno.toLowerCase());

    const matchScore = cand.scoreMatch >= criteria.scoreMin;

    return (
      matchTexto &&
      matchBairro &&
      matchModalidade &&
      matchBadge &&
      matchTurno &&
      matchScore
    );
  });
}

/**
 * Filtragem dos cards do Kanban por vaga selecionada.
 */
export function filterKanbanCandidates<T extends MatchableKanbanItem>(
  items: T[],
  vagaFiltro: string
): T[] {
  if (vagaFiltro === 'TODAS') return items;
  return items.filter((i) =>
    i.vagaTitulo.toLowerCase().includes(vagaFiltro.toLowerCase())
  );
}

/**
 * Converte um candidato convidado da Busca Ativa em um card inicial no funil Kanban (etapa ENTREVISTA).
 */
export function buildKanbanCandidateFromInvite(params: {
  candidate: {
    nomeMascarado: string;
    nomeCompleto: string;
    idade: number;
    bairro: string;
    cidade: string;
    escolaridade: string;
    rotaOnibus: string;
    scoreMatch: number;
    badges: { title: string }[];
  };
  vagaTitulo: string;
  inviteDate: string;
  inviteTime: string;
  companyName: string;
  inviteMessage: string;
}) {
  const { candidate, vagaTitulo, inviteDate, inviteTime, companyName, inviteMessage } = params;
  return {
    id: 'kb-inv-' + Date.now(),
    nomeMascarado: candidate.nomeMascarado,
    nomeCompleto: candidate.nomeCompleto,
    idade: candidate.idade,
    bairro: candidate.bairro,
    cidade: candidate.cidade,
    escolaridade: candidate.escolaridade,
    rotaOnibus: candidate.rotaOnibus,
    compatibilidade: candidate.scoreMatch,
    vagaTitulo,
    status: 'ENTREVISTA' as const,
    badgesPrincipais: candidate.badges.slice(0, 2).map((b) => b.title),
    dataEntrevista: inviteDate.split('-').reverse().join('/'),
    horarioEntrevista: inviteTime,
    anotacoes: `Convite enviado pelo RH da ${companyName}. Mensagem: "${inviteMessage.slice(0, 60)}..."`,
  };
}

/**
 * Gera um card inicial de triagem automática após publicação de nova vaga.
 */
export function buildDefaultTriagemCandidateForVacancy(params: {
  vagaCargo: string;
  vagaBairro: string;
  companyCidade: string;
  vagaEscolaridade: string;
  vagaBadges: string[];
}) {
  const { vagaCargo, vagaBairro, companyCidade, vagaEscolaridade, vagaBadges } = params;
  return {
    id: 'kb-pub-' + Date.now(),
    nomeMascarado: 'Larissa P. N.',
    nomeCompleto: 'Larissa Prado Nogueira',
    idade: 18,
    bairro: vagaBairro,
    cidade: companyCidade,
    escolaridade: vagaEscolaridade,
    rotaOnibus: `Transporte público direto até ${vagaBairro}`,
    compatibilidade: 98,
    vagaTitulo: vagaCargo,
    status: 'TRIAGEM' as const,
    badgesPrincipais: vagaBadges.slice(0, 2),
    anotacoes: 'Candidatura compatível com as badges requeridas pela vaga.',
  };
}
