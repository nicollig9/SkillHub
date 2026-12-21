-- ============================================================================
-- SkillHub: Normalização de Tipo de Utilizador e Roteamento (Supabase public)
-- Tabelas alvo:
--   - public.empresas    (tipo = 'empresa')
--   - public.alunos      (tipo = 'aluno')
--   - public.estagiarios (tipo = 'estagiario', vinculado via id_aluno -> alunos.id_aluno)
-- ============================================================================

-- 1. Função de normalização para ('empresa', 'aluno', 'estagiario')
CREATE OR REPLACE FUNCTION public.normalize_skillhub_user_type(
  p_tipo TEXT,
  p_perfil TEXT DEFAULT NULL,
  p_role TEXT DEFAULT NULL
)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
  v_tipo   TEXT;
  v_perfil TEXT;
  v_role   TEXT;
BEGIN
  v_tipo := LOWER(TRIM(COALESCE(p_tipo, '')));
  v_tipo := translate(v_tipo, 'áàãâéêíóôõúçÁÀÃÂÉÊÍÓÔÕÚÇ', 'aaaaeeioooucAAAAEEIOOOUC');

  v_perfil := LOWER(TRIM(COALESCE(p_perfil, '')));
  v_perfil := translate(v_perfil, 'áàãâéêíóôõúçÁÀÃÂÉÊÍÓÔÕÚÇ', 'aaaaeeioooucAAAAEEIOOOUC');

  v_role := LOWER(TRIM(COALESCE(p_role, '')));
  v_role := translate(v_role, 'áàãâéêíóôõúçÁÀÃÂÉÊÍÓÔÕÚÇ', 'aaaaeeioooucAAAAEEIOOOUC');

  IF v_tipo IN ('empresa', 'empresas', 'recrutador', 'company', 'rh')
     OR v_role IN ('empresa', 'empresas', 'recrutador', 'company', 'rh') THEN
    RETURN 'empresa';
  END IF;

  IF v_tipo IN ('estagiario', 'estagio')
     OR v_perfil IN ('estagiario', 'estagio') THEN
    RETURN 'estagiario';
  END IF;

  RETURN 'aluno';
END;
$$;

-- 2. Helper para RLS da tabela public.estagiarios
CREATE OR REPLACE FUNCTION public.get_current_estagiario_id()
RETURNS bigint
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT e.id_estagiario
  FROM public.estagiarios e
  JOIN public.alunos a ON a.id_aluno = e.id_aluno
  WHERE a.auth_user_id = auth.uid()
  LIMIT 1;
$$;

-- 3. Trigger function atualizada para rotear empresa / aluno / estagiario sem duplicação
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
      validado_cnpj
    ) VALUES (
      NEW.id,
      v_razao,
      v_cnpj,
      v_email,
      COALESCE((NEW.raw_user_meta_data->>'validado_cnpj')::BOOLEAN, false)
    )
    ON CONFLICT (email) DO UPDATE
    SET auth_user_id  = EXCLUDED.auth_user_id,
        razao_social  = COALESCE(NULLIF(EXCLUDED.razao_social, ''), public.empresas.razao_social),
        cnpj          = COALESCE(EXCLUDED.cnpj, public.empresas.cnpj),
        validado_cnpj = COALESCE(EXCLUDED.validado_cnpj, public.empresas.validado_cnpj);

  ELSE
    -- Tanto 'aluno' quanto 'estagiario' possuem registro base em public.alunos
    v_nome := COALESCE(
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nome'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'nomeCompleto'), ''),
      split_part(v_email, '@', 1)
    );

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
      cpf,
      telefone,
      data_nascimento
    ) VALUES (
      NEW.id,
      v_nome,
      v_email,
      NULLIF(TRIM(NEW.raw_user_meta_data->>'cpf'), ''),
      NULLIF(TRIM(NEW.raw_user_meta_data->>'telefone'), ''),
      v_nasc
    )
    ON CONFLICT (email) DO UPDATE
    SET auth_user_id    = EXCLUDED.auth_user_id,
        nome            = COALESCE(NULLIF(EXCLUDED.nome, ''), public.alunos.nome),
        cpf             = COALESCE(EXCLUDED.cpf, public.alunos.cpf),
        telefone        = COALESCE(EXCLUDED.telefone, public.alunos.telefone),
        data_nascimento = COALESCE(EXCLUDED.data_nascimento, public.alunos.data_nascimento)
    RETURNING id_aluno INTO v_id_aluno;

    -- Quando o tipo normalizado for 'estagiario', cria/atualiza também em public.estagiarios mantendo id_aluno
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

-- Garante que o trigger on_auth_user_created está ativo em auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_auth_user();

-- 4. Políticas RLS para public.estagiarios (estava com RLS ativo e 0 políticas)
ALTER TABLE public.estagiarios ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Estagiario visualiza seu proprio cadastro" ON public.estagiarios;
CREATE POLICY "Estagiario visualiza seu proprio cadastro"
  ON public.estagiarios
  FOR SELECT
  TO authenticated
  USING ((id_aluno = public.get_current_aluno_id()) OR public.is_admin());

DROP POLICY IF EXISTS "Insercao do proprio estagiario" ON public.estagiarios;
CREATE POLICY "Insercao do proprio estagiario"
  ON public.estagiarios
  FOR INSERT
  TO authenticated
  WITH CHECK ((id_aluno = public.get_current_aluno_id()) OR public.is_admin());

DROP POLICY IF EXISTS "Estagiario edita apenas seus proprios dados" ON public.estagiarios;
CREATE POLICY "Estagiario edita apenas seus proprios dados"
  ON public.estagiarios
  FOR UPDATE
  TO authenticated
  USING ((id_aluno = public.get_current_aluno_id()) OR public.is_admin())
  WITH CHECK ((id_aluno = public.get_current_aluno_id()) OR public.is_admin());

DROP POLICY IF EXISTS "Estagiario deleta apenas seu proprio cadastro" ON public.estagiarios;
CREATE POLICY "Estagiario deleta apenas seu proprio cadastro"
  ON public.estagiarios
  FOR DELETE
  TO authenticated
  USING ((id_aluno = public.get_current_aluno_id()) OR public.is_admin());

-- 5. Backfill idempotente para estagiários já existentes em auth.users/alunos
INSERT INTO public.estagiarios (
  id_aluno,
  instituicao_ensino,
  curso,
  semestre,
  area_interesse,
  situacao
)
SELECT
  a.id_aluno,
  NULLIF(TRIM(u.raw_user_meta_data->>'instituicao_ensino'), ''),
  NULLIF(TRIM(u.raw_user_meta_data->>'curso'), ''),
  NULLIF(TRIM(u.raw_user_meta_data->>'semestre'), ''),
  NULLIF(TRIM(u.raw_user_meta_data->>'area_interesse'), ''),
  COALESCE(NULLIF(TRIM(u.raw_user_meta_data->>'situacao'), ''), 'ativo')
FROM auth.users u
JOIN public.alunos a ON a.auth_user_id = u.id OR LOWER(a.email) = LOWER(u.email)
WHERE public.normalize_skillhub_user_type(
  u.raw_user_meta_data->>'tipo',
  COALESCE(u.raw_user_meta_data->>'perfil', u.raw_user_meta_data->>'objetivo'),
  u.raw_user_meta_data->>'role'
) = 'estagiario'
ON CONFLICT (id_aluno) DO NOTHING;
