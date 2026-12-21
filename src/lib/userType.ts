import type { CandidateProfileType, UserRole } from '@/types';

export type NormalizedUserType = 'empresa' | 'aluno' | 'estagiario';

function cleanToken(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const EMPRESA_TOKENS = new Set([
  'empresa',
  'empresas',
  'recrutador',
  'company',
  'rh',
]);

const ESTAGIARIO_TOKENS = new Set([
  'estagiario',
  'estagio',
]);

const ALUNO_TOKENS = new Set([
  'aluno',
  'alunos',
  'estudante',
  'jovem_aprendiz',
  'jovem aprendiz',
  'aprendiz',
  'primeiro_emprego',
  'primeiro emprego',
  'candidato',
]);

export function normalizeUserType(
  value: unknown,
  fallback: NormalizedUserType = 'aluno'
): NormalizedUserType {
  const token = cleanToken(value);
  if (!token) return fallback;
  if (EMPRESA_TOKENS.has(token)) return 'empresa';
  if (ESTAGIARIO_TOKENS.has(token)) return 'estagiario';
  if (ALUNO_TOKENS.has(token)) return 'aluno';
  return fallback;
}

export function resolveNormalizedUserType(input: {
  tipo?: unknown;
  perfil?: unknown;
  objetivo?: unknown;
  role?: unknown;
  metadata?: Record<string, unknown> | null;
}): NormalizedUserType {
  const meta = input.metadata || {};
  const tipo = input.tipo ?? meta.tipo;
  const perfil = input.perfil ?? meta.perfil;
  const objetivo = input.objetivo ?? meta.objetivo;
  const role = input.role ?? meta.role;

  const tipoToken = cleanToken(tipo);
  const perfilToken = cleanToken(perfil);
  const objetivoToken = cleanToken(objetivo);
  const roleToken = cleanToken(role);

  if (EMPRESA_TOKENS.has(tipoToken) || EMPRESA_TOKENS.has(roleToken)) {
    return 'empresa';
  }

  if (
    ESTAGIARIO_TOKENS.has(tipoToken) ||
    ESTAGIARIO_TOKENS.has(perfilToken) ||
    ESTAGIARIO_TOKENS.has(objetivoToken)
  ) {
    return 'estagiario';
  }

  return 'aluno';
}

export function toCandidateProfileType(
  tipo: NormalizedUserType,
  rawPerfil?: unknown
): CandidateProfileType {
  if (tipo === 'estagiario') return 'ESTAGIARIO';

  const token = cleanToken(rawPerfil);
  if (token === 'primeiro_emprego' || token === 'primeiro emprego' || token === '1 emprego') {
    return 'PRIMEIRO_EMPREGO';
  }
  if (token === 'estudante') {
    return 'ESTUDANTE';
  }
  if (token === 'estagiario' || token === 'estagio') {
    return 'ESTAGIARIO';
  }
  return 'JOVEM_APRENDIZ';
}

export function toUserRole(tipo: NormalizedUserType): UserRole {
  return tipo === 'empresa' ? 'RECRUTADOR' : 'ALUNO';
}
