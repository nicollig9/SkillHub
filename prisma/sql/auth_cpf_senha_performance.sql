-- ============================================================================
-- SkillHub: Correcao de CPF + Sync de senha_hash (auditoria) + Indices de Desempenho
-- Seguro e idempotente: nao apaga nenhum dado existente.
-- ============================================================================

-- 1. Funcao auxiliar para normalizar CPF (mantem apenas 11 digitos; NULL se vazio)
CREATE OR REPLACE FUNCTION public.normalize_br_cpf(p_cpf TEXT)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_digits TEXT;
BEGIN
  v_digits := regexp_replace(COALESCE(p_cpf, ''), '\D', '', 'g');
  IF v_digits = '' THEN
    RETURN NULL;
  END IF;
  RETURN v_digits;
END;
$$;

-- 2. Atualiza handle_new_auth_user() para:
--    - Gravar senha_hash = NEW.encrypted_password (hash bcrypt do Supabase Auth, nunca texto aberto)
--    - Normalizar CPF (somente digitos) e telefone antes de gravar em public.alunos
--    - Preservar dados existentes em ON CONFLICT DO UPDATE
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_tipo      TEXT;
  v_email     TEXT;
  v_nome      TEXT;
  v_razao     TEXT;
  v_cnpj      TEXT;
  v_cpf       TEXT;
  v_telefone  TEXT;
  v_id_aluno  INTEGER;
  v_nasc      DATE;
BEGIN
  v_email := LOWER(TRIM(NEW.email));
  v_tipo := public.normalize_skillhub_user_type(
    NEW.raw_user_meta_data->>'tipo',
    COALESCE(NEW.raw_user_meta_data->>'perfil', NEW.raw_user_meta_data->>'objetivo'),
    NEW.raw_user_meta_data->>'role'
  );

  IF v_tipo = 'empresa' THEN
    v_razao := COALESCE(
      NULLIF(TRIM(NEW.raw_user_meta_data->>'razao_social'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'razaoSocial'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nome_fantasia'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nomeFantasia'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nome'), ''),
      'Empresa ' || v_email
    );
    v_cnpj := NULLIF(TRIM(NEW.raw_user_meta_data->>'cnpj'), '');

    INSERT INTO public.empresas (
      auth_user_id,
      razao_social,
      cnpj,
      email,
      senha_hash,
      validado_cnpj
    ) VALUES (
      NEW.id,
      v_razao,
      v_cnpj,
      v_email,
      NULLIF(NEW.encrypted_password, ''),
      COALESCE((NEW.raw_user_meta_data->>'validado_cnpj')::BOOLEAN, false)
    )
    ON CONFLICT (email) DO UPDATE
    SET auth_user_id  = EXCLUDED.auth_user_id,
        razao_social  = COALESCE(NULLIF(EXCLUDED.razao_social, ''), public.empresas.razao_social),
        cnpj          = COALESCE(EXCLUDED.cnpj, public.empresas.cnpj),
        senha_hash    = COALESCE(EXCLUDED.senha_hash, public.empresas.senha_hash),
        validado_cnpj = COALESCE(EXCLUDED.validado_cnpj, public.empresas.validado_cnpj);

  ELSE
    v_nome := COALESCE(
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nome'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nomeCompleto'), ''),
      split_part(v_email, '@', 1)
    );
    v_cpf := public.normalize_br_cpf(NEW.raw_user_meta_data->>'cpf');
    v_telefone := NULLIF(TRIM(NEW.raw_user_meta_data->>'telefone'), '');

    BEGIN
      IF NEW.raw_user_meta_data->>'data_nascimento' IS NOT NULL
         AND TRIM(NEW.raw_user_meta_data->>'data_nascimento') <> '' THEN
        v_nasc := (TRIM(NEW.raw_user_meta_data->>'data_nascimento'))::DATE;
      ELSE
        v_nasc := NULL;
      END IF;
    EXCEPTION WHEN OTHERS THEN
      v_nasc := NULL;
    END;

    INSERT INTO public.alunos (
      auth_user_id,
      nome,
      email,
      senha_hash,
      cpf,
      telefone,
      data_nascimento
    ) VALUES (
      NEW.id,
      v_nome,
      v_email,
      NULLIF(NEW.encrypted_password, ''),
      v_cpf,
      v_telefone,
      v_nasc
    )
    ON CONFLICT (email) DO UPDATE
    SET auth_user_id    = EXCLUDED.auth_user_id,
        nome            = COALESCE(NULLIF(EXCLUDED.nome, ''), public.alunos.nome),
        senha_hash      = COALESCE(EXCLUDED.senha_hash, public.alunos.senha_hash),
        cpf             = COALESCE(EXCLUDED.cpf, public.alunos.cpf),
        telefone        = COALESCE(EXCLUDED.telefone, public.alunos.telefone),
        data_nascimento = COALESCE(EXCLUDED.data_nascimento, public.alunos.data_nascimento)
    RETURNING id_aluno INTO v_id_aluno;

    IF v_tipo = 'estagiario' AND v_id_aluno IS NOT NULL THEN
      INSERT INTO public.estagiarios (
        id_aluno,
        instituicao_ensino,
        curso,
        semestre,
        area_interesse,
        situacao
      ) VALUES (
        v_id_aluno,
        NULLIF(TRIM(NEW.raw_user_meta_data->>'instituicao_ensino'), ''),
        NULLIF(TRIM(NEW.raw_user_meta_data->>'curso'), ''),
        NULLIF(TRIM(NEW.raw_user_meta_data->>'semestre'), ''),
        NULLIF(TRIM(NEW.raw_user_meta_data->>'area_interesse'), ''),
        COALESCE(NULLIF(TRIM(NEW.raw_user_meta_data->>'situacao'), ''), 'ativo')
      )
      ON CONFLICT (id_aluno) DO UPDATE
      SET instituicao_ensino = COALESCE(EXCLUDED.instituicao_ensino, public.estagiarios.instituicao_ensino),
          curso              = COALESCE(EXCLUDED.curso, public.estagiarios.curso),
          semestre           = COALESCE(EXCLUDED.semestre, public.estagiarios.semestre),
          area_interesse     = COALESCE(EXCLUDED.area_interesse, public.estagiarios.area_interesse),
          situacao           = COALESCE(EXCLUDED.situacao, public.estagiarios.situacao);
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

-- 3. Trigger para manter senha_hash sincronizado para auditoria quando a senha mudar em auth.users
--    (ex.: via supabase.auth.updateUser({ password }))
CREATE OR REPLACE FUNCTION public.sync_auth_password_hash()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  IF NEW.encrypted_password IS DISTINCT FROM OLD.encrypted_password
     AND NULLIF(NEW.encrypted_password, '') IS NOT NULL THEN
    UPDATE public.alunos
    SET senha_hash = NEW.encrypted_password
    WHERE auth_user_id = NEW.id;

    UPDATE public.empresas
    SET senha_hash = NEW.encrypted_password
    WHERE auth_user_id = NEW.id;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_password_updated ON auth.users;
CREATE TRIGGER on_auth_user_password_updated
AFTER UPDATE OF encrypted_password ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.sync_auth_password_hash();

-- 4. Backfill seguro: preenche senha_hash NULL em alunos/empresas a partir de auth.users
--    (ex.: ana.julia@gmail.com) sem apagar nem sobrescrever hashes já existentes
UPDATE public.alunos a
SET senha_hash = u.encrypted_password
FROM auth.users u
WHERE a.auth_user_id = u.id
  AND a.senha_hash IS NULL
  AND NULLIF(u.encrypted_password, '') IS NOT NULL;

UPDATE public.empresas e
SET senha_hash = u.encrypted_password
FROM auth.users u
WHERE e.auth_user_id = u.id
  AND e.senha_hash IS NULL
  AND NULLIF(u.encrypted_password, '') IS NOT NULL;

-- 5. Indices de desempenho para consultas frequentes, FKs e politicas RLS
CREATE INDEX IF NOT EXISTS idx_alunos_lower_email
  ON public.alunos (LOWER(email));

CREATE INDEX IF NOT EXISTS idx_empresas_lower_email
  ON public.empresas (LOWER(email));

CREATE INDEX IF NOT EXISTS idx_empresas_validado_razao
  ON public.empresas (validado_cnpj DESC, razao_social ASC);

CREATE INDEX IF NOT EXISTS idx_vagas_status_data
  ON public.vagas (status, data_criacao DESC);

CREATE INDEX IF NOT EXISTS idx_vagas_bairro
  ON public.vagas (bairro_vaga);

CREATE INDEX IF NOT EXISTS idx_vagas_badges_req_badge
  ON public.vagas_badges_requeridas (id_badge);

CREATE INDEX IF NOT EXISTS idx_alunos_badges_id_badge
  ON public.alunos_badges (id_badge);

CREATE INDEX IF NOT EXISTS idx_candidaturas_user_created
  ON public.candidaturas (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_candidaturas_user_vaga
  ON public.candidaturas (user_id, vaga_id);

CREATE INDEX IF NOT EXISTS idx_candidaturas_vaga_id
  ON public.candidaturas (vaga_id);

CREATE INDEX IF NOT EXISTS idx_quizzes_badge_ordem
  ON public.quizzes (id_badge, ordem ASC, id_quiz ASC);

CREATE INDEX IF NOT EXISTS idx_quizzes_execucoes_auth_user
  ON public.quizzes_execucoes (auth_user_id);
