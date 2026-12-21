import { createClient } from '@/lib/supabase/server';
import { getPool, normalizeCpfDigits, resolveUserProfileByAuthUser } from '@/lib/db';
import {
  resolveNormalizedUserType,
  toCandidateProfileType,
  toUserRole,
} from '@/lib/userType';
import { NextResponse } from 'next/server';

function cleanStr(val: unknown): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  return trimmed ? trimmed : undefined;
}

export async function POST(request: Request) {
  try {
    const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/[\r\n\s]+/g, '').trim();
    const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').replace(/[\r\n\s]+/g, '').trim();

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json(
        { error: 'Configuração do Supabase ausente no servidor (.env).' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const {
      email,
      password,
      tipo,
      perfil,
      objetivo,
      role,
      nome,
      nomeCompleto,
      cpf,
      telefone,
      data_nascimento,
      username,
      bairro,
      razao_social,
      razaoSocial,
      nome_fantasia,
      nomeFantasia,
      cnpj,
      cnae,
      responsavel,
      cargo,
      ramo,
      validado_cnpj,
      instituicao_ensino,
      curso,
      semestre,
      area_interesse,
    } = body;

    const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const cleanPassword = typeof password === 'string' ? password : '';

    if (!cleanEmail) {
      return NextResponse.json({ error: 'O e-mail é obrigatório.' }, { status: 400 });
    }

    if (cleanPassword.length < 6) {
      return NextResponse.json(
        { error: 'A senha deve ter pelo menos 6 caracteres.' },
        { status: 400 }
      );
    }

    const normalizedTipo = resolveNormalizedUserType({ tipo, perfil, objetivo, role });
    const mappedRole = toUserRole(normalizedTipo);
    const mappedPerfil =
      normalizedTipo === 'empresa'
        ? 'EMPRESA'
        : toCandidateProfileType(normalizedTipo, perfil ?? objetivo);

    const cleanNome =
      cleanStr(nome) ||
      cleanStr(nomeCompleto) ||
      cleanStr(responsavel) ||
      (normalizedTipo === 'empresa' ? cleanStr(nomeFantasia) || cleanStr(razaoSocial) : undefined) ||
      cleanEmail.split('@')[0] ||
      'Usuário';

    const cleanRazaoSocial =
      cleanStr(razao_social) ||
      cleanStr(razaoSocial) ||
      cleanStr(nome_fantasia) ||
      cleanStr(nomeFantasia) ||
      cleanStr(nome);

    if (normalizedTipo === 'empresa' && !cleanRazaoSocial) {
      return NextResponse.json(
        { error: 'A Razão Social (ou Nome Fantasia) da empresa é obrigatória.' },
        { status: 400 }
      );
    }

    const cleanNomeFantasia = cleanStr(nome_fantasia) || cleanStr(nomeFantasia) || cleanRazaoSocial;
    const cleanCnpj = cleanStr(cnpj);
    const cleanCpf = normalizeCpfDigits(cpf);
    const cleanTelefone = cleanStr(telefone);
    const cleanBirthDate = cleanStr(data_nascimento);
    const cleanInstituicao = cleanStr(instituicao_ensino);
    const cleanCurso = cleanStr(curso);
    const cleanSemestre = cleanStr(semestre);
    const cleanArea = cleanStr(area_interesse);

    if (normalizedTipo !== 'empresa' && cleanCpf && cleanCpf.length !== 11) {
      return NextResponse.json(
        { error: 'O CPF deve conter exatamente 11 dígitos numéricos.' },
        { status: 400 }
      );
    }

    // Pré-validação de duplicidade (e-mail e CPF) para evitar criação órfã em auth.users ou erro genérico do trigger
    const pool = getPool();
    if (normalizedTipo !== 'empresa') {
      const existingCheck = await pool.query(
        `SELECT LOWER(email) AS email, regexp_replace(COALESCE(cpf, ''), '\\D', '', 'g') AS cpf_digits
         FROM public.alunos
         WHERE LOWER(email) = $1
            OR ($2::text IS NOT NULL AND regexp_replace(COALESCE(cpf, ''), '\\D', '', 'g') = $2)
         LIMIT 1`,
        [cleanEmail, cleanCpf]
      );

      if (existingCheck.rows[0]) {
        const row = existingCheck.rows[0];
        if (cleanCpf && row.cpf_digits === cleanCpf) {
          return NextResponse.json(
            { error: 'Este CPF já está cadastrado para outro aluno.' },
            { status: 409 }
          );
        }
        return NextResponse.json(
          { error: 'Este e-mail já está cadastrado.' },
          { status: 409 }
        );
      }
    }

    const metadata: Record<string, unknown> = {
      tipo: normalizedTipo,
      role: mappedRole,
      perfil: mappedPerfil,
      nome: cleanNome,
      bairro: cleanStr(bairro) || null,
      username: cleanStr(username)?.toLowerCase() || null,
      ...(cleanTelefone ? { telefone: cleanTelefone } : {}),
    };

    if (normalizedTipo === 'empresa') {
      metadata.razao_social = cleanRazaoSocial;
      metadata.nome_fantasia = cleanNomeFantasia || cleanRazaoSocial;
      if (cleanCnpj) metadata.cnpj = cleanCnpj;
      if (cleanStr(cnae)) metadata.cnae = cleanStr(cnae);
      if (cleanStr(responsavel)) metadata.responsavel = cleanStr(responsavel);
      if (cleanStr(cargo)) metadata.cargo = cleanStr(cargo);
      if (cleanStr(ramo)) metadata.ramo = cleanStr(ramo);
      if (typeof validado_cnpj === 'boolean') metadata.validado_cnpj = validado_cnpj;
    } else {
      if (cleanCpf) metadata.cpf = cleanCpf;
      if (cleanBirthDate) metadata.data_nascimento = cleanBirthDate;
      if (normalizedTipo === 'estagiario') {
        if (cleanInstituicao) metadata.instituicao_ensino = cleanInstituicao;
        if (cleanCurso) metadata.curso = cleanCurso;
        if (cleanSemestre) metadata.semestre = cleanSemestre;
        if (cleanArea) metadata.area_interesse = cleanArea;
        metadata.situacao = 'ativo';
      }
    }

    const supabase = await createClient();

    // Cria o usuário no Supabase Auth; o trigger on_auth_user_created (handle_new_auth_user)
    // roteia automaticamente para public.empresas, public.alunos ou public.alunos + public.estagiarios.
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password: cleanPassword,
      options: {
        data: metadata,
      },
    });

    if (error) {
      console.error('--- ERRO DO SUPABASE AUTH ---:', error);
      const msg = error.message || '';
      const lower = msg.toLowerCase();
      const isDuplicate =
        lower.includes('already registered') ||
        lower.includes('already exists');

      return NextResponse.json(
        { error: isDuplicate ? 'Este e-mail já está cadastrado.' : msg },
        { status: isDuplicate ? 409 : 400 }
      );
    }

    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return NextResponse.json(
        { error: 'Este e-mail já está cadastrado.' },
        { status: 409 }
      );
    }

    if (!data.user) {
      return NextResponse.json(
        { error: 'Não foi possível criar o usuário no Supabase Auth.' },
        { status: 500 }
      );
    }

    // Garante consistência e leitura do registro recém-criado na tabela correta
    const profile = await resolveUserProfileByAuthUser(data.user, {
      preferredTipo: normalizedTipo,
      nome: cleanNome,
      cpf: cleanCpf ?? undefined,
      telefone: cleanTelefone,
      data_nascimento: cleanBirthDate,
      razao_social: cleanRazaoSocial,
      cnpj: cleanCnpj,
      validado_cnpj: typeof validado_cnpj === 'boolean' ? validado_cnpj : undefined,
      instituicao_ensino: cleanInstituicao,
      curso: cleanCurso,
      semestre: cleanSemestre,
      area_interesse: cleanArea,
    });

    return NextResponse.json(
      {
        success: true,
        tipo: profile.tipo,
        role: profile.role,
        profileType: profile.profileType,
        user: data.user,
        data: data.user,
        aluno: profile.aluno,
        estagiario: profile.estagiario,
        empresa: profile.empresa,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('--- EXCEÇÃO NO SERVIDOR ---:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno do servidor.' },
      { status: 500 }
    );
  }
}
