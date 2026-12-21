import { Pool } from 'pg';
import type { User } from '@supabase/supabase-js';
import type { CandidateProfileType, UserRole } from '@/types';
import {
  type NormalizedUserType,
  resolveNormalizedUserType,
  toCandidateProfileType,
} from '@/lib/userType';

declare global {
  // eslint-disable-next-line no-var
  var __skillhubPgPool: Pool | undefined;
}

function getConnectionString(): string {
  const raw = process.env.DIRECT_URL || process.env.DATABASE_URL || '';
  return raw.trim();
}

export function getPool(): Pool {
  if (!global.__skillhubPgPool) {
    const connectionString = getConnectionString();
    if (!connectionString) {
      throw new Error('Variável DATABASE_URL/DIRECT_URL não configurada no .env.');
    }
    global.__skillhubPgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }
  return global.__skillhubPgPool;
}

export interface AlunoDbRecord {
  id_aluno: number;
  nome: string;
  email: string;
  auth_user_id: string | null;
  cpf: string | null;
  telefone: string | null;
  data_nascimento: string | null;
  tempo_estudo_minutos: number | null;
  id_endereco: number | null;
}

export interface EstagiarioDbRecord {
  id_estagiario: number;
  id_aluno: number;
  instituicao_ensino: string | null;
  curso: string | null;
  semestre: string | null;
  area_interesse: string | null;
  situacao: string | null;
  criado_em: string | null;
}

export interface EmpresaDbRecord {
  id_empresa: number;
  razao_social: string;
  cnpj: string | null;
  email: string;
  validado_cnpj: boolean | null;
  id_endereco: number | null;
  auth_user_id: string | null;
}

export type ResolvedUserProfile =
  | {
      tipo: 'empresa';
      role: Extract<UserRole, 'RECRUTADOR'>;
      profileType: CandidateProfileType;
      empresa: EmpresaDbRecord;
      aluno: null;
      estagiario: null;
    }
  | {
      tipo: 'estagiario';
      role: Extract<UserRole, 'ALUNO'>;
      profileType: 'ESTAGIARIO';
      aluno: AlunoDbRecord;
      estagiario: EstagiarioDbRecord;
      empresa: null;
    }
  | {
      tipo: 'aluno';
      role: Extract<UserRole, 'ALUNO'>;
      profileType: CandidateProfileType;
      aluno: AlunoDbRecord;
      estagiario: null;
      empresa: null;
    };

export interface ProfileUpsertOverrides {
  preferredTipo?: NormalizedUserType;
  nome?: string;
  cpf?: string;
  telefone?: string;
  data_nascimento?: string;
  razao_social?: string;
  cnpj?: string;
  validado_cnpj?: boolean;
  instituicao_ensino?: string;
  curso?: string;
  semestre?: string;
  area_interesse?: string;
  situacao?: string;
}

function cleanStr(val: unknown): string | null {
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function normalizeCpfDigits(val: unknown): string | null {
  if (typeof val !== 'string') return null;
  const digits = val.replace(/\D/g, '');
  return digits.length > 0 ? digits : null;
}

function mapEstagiarioRow(row: any): EstagiarioDbRecord {
  return {
    id_estagiario: Number(row.id_estagiario),
    id_aluno: Number(row.id_aluno),
    instituicao_ensino: row.instituicao_ensino ?? null,
    curso: row.curso ?? null,
    semestre: row.semestre ?? null,
    area_interesse: row.area_interesse ?? null,
    situacao: row.situacao ?? 'ativo',
    criado_em: row.criado_em ? String(row.criado_em) : null,
  };
}

/**
 * Resolve o perfil completo no schema public (empresas, alunos, estagiarios)
 * para o usuário autenticado no Supabase Auth, sem duplicar registros.
 */
export async function resolveUserProfileByAuthUser(
  user: User,
  overrides?: ProfileUpsertOverrides
): Promise<ResolvedUserProfile> {
  const pool = getPool();
  const meta = (user.user_metadata || {}) as Record<string, unknown>;
  const email = (user.email || '').trim().toLowerCase();

  if (!email) {
    throw new Error('Usuário autenticado sem e-mail associado.');
  }

  const [existingEmpresaRes, existingAlunoRes] = await Promise.all([
    pool.query<EmpresaDbRecord>(
      `SELECT id_empresa, razao_social, cnpj, email, validado_cnpj, id_endereco, auth_user_id
       FROM public.empresas
       WHERE auth_user_id = $1 OR LOWER(email) = $2
       ORDER BY (auth_user_id = $1) DESC
       LIMIT 1`,
      [user.id, email]
    ),
    pool.query<AlunoDbRecord>(
      `SELECT id_aluno, nome, email, auth_user_id, cpf, telefone,
              data_nascimento::text AS data_nascimento, tempo_estudo_minutos, id_endereco
       FROM public.alunos
       WHERE auth_user_id = $1 OR LOWER(email) = $2
       ORDER BY (auth_user_id = $1) DESC
       LIMIT 1`,
      [user.id, email]
    ),
  ]);

  const existingEmpresa = existingEmpresaRes.rows[0] || null;
  const existingAluno = existingAlunoRes.rows[0] || null;

  let existingEstagiario: EstagiarioDbRecord | null = null;
  if (existingAluno) {
    const estRes = await pool.query(
      `SELECT id_estagiario, id_aluno, instituicao_ensino, curso, semestre,
              area_interesse, situacao, criado_em
       FROM public.estagiarios
       WHERE id_aluno = $1
       LIMIT 1`,
      [existingAluno.id_aluno]
    );
    if (estRes.rows[0]) {
      existingEstagiario = mapEstagiarioRow(estRes.rows[0]);
    }
  }

  const metaTipo = resolveNormalizedUserType({ metadata: meta });

  let effectiveTipo: NormalizedUserType;
  if (overrides?.preferredTipo) {
    effectiveTipo = overrides.preferredTipo;
  } else if (existingEmpresa && !existingAluno) {
    effectiveTipo = 'empresa';
  } else if (existingEstagiario) {
    effectiveTipo = 'estagiario';
  } else if (metaTipo === 'empresa' && !existingAluno) {
    effectiveTipo = 'empresa';
  } else if (metaTipo === 'estagiario') {
    effectiveTipo = 'estagiario';
  } else {
    effectiveTipo = 'aluno';
  }

  if (effectiveTipo === 'empresa') {
    const razaoSocial =
      cleanStr(overrides?.razao_social) ||
      cleanStr(meta.razao_social) ||
      cleanStr(meta.razaoSocial) ||
      cleanStr(meta.nome_fantasia) ||
      cleanStr(meta.nomeFantasia) ||
      cleanStr(meta.nome) ||
      existingEmpresa?.razao_social ||
      `Empresa ${email.split('@')[0]}`;

    const cnpj = cleanStr(overrides?.cnpj) || cleanStr(meta.cnpj) || existingEmpresa?.cnpj || null;
    const validadoCnpj =
      overrides?.validado_cnpj ??
      (typeof meta.validado_cnpj === 'boolean' ? meta.validado_cnpj : existingEmpresa?.validado_cnpj ?? false);

    if (
      existingEmpresa &&
      existingEmpresa.auth_user_id === user.id &&
      !overrides?.razao_social &&
      !overrides?.cnpj
    ) {
      return {
        tipo: 'empresa',
        role: 'RECRUTADOR',
        profileType: 'JOVEM_APRENDIZ',
        empresa: existingEmpresa,
        aluno: null,
        estagiario: null,
      };
    }

    const upsertedEmp = await pool.query<EmpresaDbRecord>(
      `INSERT INTO public.empresas (auth_user_id, razao_social, cnpj, email, validado_cnpj)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO UPDATE
       SET auth_user_id  = EXCLUDED.auth_user_id,
           razao_social  = COALESCE(NULLIF(EXCLUDED.razao_social, ''), public.empresas.razao_social),
           cnpj          = COALESCE(EXCLUDED.cnpj, public.empresas.cnpj),
           validado_cnpj = COALESCE(EXCLUDED.validado_cnpj, public.empresas.validado_cnpj)
       RETURNING id_empresa, razao_social, cnpj, email, validado_cnpj, id_endereco, auth_user_id`,
      [user.id, razaoSocial, cnpj, email, validadoCnpj]
    );

    return {
      tipo: 'empresa',
      role: 'RECRUTADOR',
      profileType: 'JOVEM_APRENDIZ',
      empresa: upsertedEmp.rows[0],
      aluno: null,
      estagiario: null,
    };
  }

  // Tanto 'aluno' quanto 'estagiario' mantêm o registro base em public.alunos
  const nome =
    cleanStr(overrides?.nome) ||
    cleanStr(meta.nome) ||
    cleanStr(meta.nomeCompleto) ||
    existingAluno?.nome ||
    (email.split('@')[0] || 'Aluno');
  const cpf = normalizeCpfDigits(overrides?.cpf) || normalizeCpfDigits(meta.cpf) || existingAluno?.cpf || null;
  const telefone = cleanStr(overrides?.telefone) || cleanStr(meta.telefone) || existingAluno?.telefone || null;
  const dataNasc =
    cleanStr(overrides?.data_nascimento) ||
    cleanStr(meta.data_nascimento) ||
    existingAluno?.data_nascimento ||
    null;

  let alunoRecord = existingAluno;
  const needsAlunoSync =
    !alunoRecord ||
    alunoRecord.auth_user_id !== user.id ||
    (overrides?.nome && overrides.nome !== alunoRecord.nome) ||
    (cpf && cpf !== alunoRecord.cpf) ||
    (telefone && telefone !== alunoRecord.telefone) ||
    (dataNasc && dataNasc !== alunoRecord.data_nascimento);

  if (needsAlunoSync) {
    const upsertedAluno = await pool.query<AlunoDbRecord>(
      `INSERT INTO public.alunos (auth_user_id, nome, email, cpf, telefone, data_nascimento)
       VALUES ($1, $2, $3, $4, $5, $6::date)
       ON CONFLICT (email) DO UPDATE
       SET auth_user_id    = EXCLUDED.auth_user_id,
           nome            = COALESCE(NULLIF(EXCLUDED.nome, ''), public.alunos.nome),
           cpf             = COALESCE(EXCLUDED.cpf, public.alunos.cpf),
           telefone        = COALESCE(EXCLUDED.telefone, public.alunos.telefone),
           data_nascimento = COALESCE(EXCLUDED.data_nascimento, public.alunos.data_nascimento)
       RETURNING id_aluno, nome, email, auth_user_id, cpf, telefone,
                 data_nascimento::text AS data_nascimento, tempo_estudo_minutos, id_endereco`,
      [user.id, nome, email, cpf, telefone, dataNasc]
    );
    alunoRecord = upsertedAluno.rows[0];
  }

  if (effectiveTipo === 'estagiario') {
    const instituicaoEnsino =
      cleanStr(overrides?.instituicao_ensino) ||
      cleanStr(meta.instituicao_ensino) ||
      existingEstagiario?.instituicao_ensino ||
      null;
    const curso =
      cleanStr(overrides?.curso) ||
      cleanStr(meta.curso) ||
      existingEstagiario?.curso ||
      null;
    const semestre =
      cleanStr(overrides?.semestre) ||
      cleanStr(meta.semestre) ||
      existingEstagiario?.semestre ||
      null;
    const areaInteresse =
      cleanStr(overrides?.area_interesse) ||
      cleanStr(meta.area_interesse) ||
      existingEstagiario?.area_interesse ||
      null;
    const situacao =
      cleanStr(overrides?.situacao) ||
      cleanStr(meta.situacao) ||
      existingEstagiario?.situacao ||
      'ativo';

    let estagiarioRecord = existingEstagiario;
    if (
      !estagiarioRecord ||
      overrides?.instituicao_ensino ||
      overrides?.curso ||
      overrides?.semestre ||
      overrides?.area_interesse ||
      overrides?.situacao
    ) {
      const upsertedEst = await pool.query(
        `INSERT INTO public.estagiarios (
           id_aluno, instituicao_ensino, curso, semestre, area_interesse, situacao
         )
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id_aluno) DO UPDATE
         SET instituicao_ensino = COALESCE(EXCLUDED.instituicao_ensino, public.estagiarios.instituicao_ensino),
             curso              = COALESCE(EXCLUDED.curso, public.estagiarios.curso),
             semestre           = COALESCE(EXCLUDED.semestre, public.estagiarios.semestre),
             area_interesse     = COALESCE(EXCLUDED.area_interesse, public.estagiarios.area_interesse),
             situacao           = COALESCE(EXCLUDED.situacao, public.estagiarios.situacao)
         RETURNING id_estagiario, id_aluno, instituicao_ensino, curso, semestre,
                   area_interesse, situacao, criado_em`,
        [alunoRecord.id_aluno, instituicaoEnsino, curso, semestre, areaInteresse, situacao]
      );
      estagiarioRecord = mapEstagiarioRow(upsertedEst.rows[0]);
    }

    return {
      tipo: 'estagiario',
      role: 'ALUNO',
      profileType: 'ESTAGIARIO',
      aluno: alunoRecord,
      estagiario: estagiarioRecord,
      empresa: null,
    };
  }

  return {
    tipo: 'aluno',
    role: 'ALUNO',
    profileType: toCandidateProfileType('aluno', meta.perfil ?? meta.objetivo),
    aluno: alunoRecord,
    estagiario: null,
    empresa: null,
  };
}

/**
 * Resolve o registro em public.alunos para o usuário autenticado no Supabase Auth
 * (aluno ou estagiario), bloqueando criação acidental para contas de empresa.
 */
export async function resolveAlunoByAuthUser(user: User): Promise<AlunoDbRecord> {
  const profile = await resolveUserProfileByAuthUser(user);
  if (profile.tipo === 'empresa' || !profile.aluno) {
    throw new Error('Contas de empresa não possuem perfil de aluno.');
  }
  return profile.aluno;
}
