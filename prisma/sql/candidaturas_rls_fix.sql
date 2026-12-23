-- ============================================================================
-- SkillHub: Integridade e RLS para public.candidaturas e tabelas relacionadas
-- Objetivo:
--   1. Preservar registos legados com user_id IS NULL (sem apagar dados),
--      restringindo a sua visibilidade a administradores/empresas donas da vaga.
--   2. Exigir utilizador autenticado (auth.uid()) e user_id = auth.uid()
--      em novas insercoes na tabela public.candidaturas (evitando user_id NULL).
--   3. Manter separacao estrita entre auth.users (login/password) e
--      public.alunos.senha_hash (apenas registo/auditoria legada).
-- ============================================================================

ALTER TABLE public.candidaturas ENABLE ROW LEVEL SECURITY;

-- Remove politicas antigas excessivamente permissivas ({public} = true)
DROP POLICY IF EXISTS "Permitir insercao geral" ON public.candidaturas;
DROP POLICY IF EXISTS "Permitir leitura geral" ON public.candidaturas;
DROP POLICY IF EXISTS "Candidato visualiza suas proprias candidaturas" ON public.candidaturas;
DROP POLICY IF EXISTS "Candidato autenticado envia candidatura com seu user_id" ON public.candidaturas;
DROP POLICY IF EXISTS "Candidato atualiza sua propria candidatura" ON public.candidaturas;
DROP POLICY IF EXISTS "Candidato remove sua propria candidatura" ON public.candidaturas;

-- Leitura segura:
-- - Aluno autenticado ve apenas as suas proprias candidaturas (user_id = auth.uid())
-- - Empresa dona da vaga ve candidaturas da respetiva vaga
-- - Admin ve todas (incluindo registos legados com user_id IS NULL para auditoria)
CREATE POLICY "Candidato visualiza suas proprias candidaturas"
  ON public.candidaturas
  FOR SELECT
  TO authenticated
  USING (
    (user_id = auth.uid())
    OR public.is_admin()
    OR EXISTS (
      SELECT 1
      FROM public.vagas v
      WHERE v.id_vaga = candidaturas.vaga_id
        AND v.id_empresa = public.get_current_empresa_id()
    )
  );

-- Insercao segura:
-- Exige utilizador autenticado e user_id explicitamente igual a auth.uid() (nunca NULL)
CREATE POLICY "Candidato autenticado envia candidatura com seu user_id"
  ON public.candidaturas
  FOR INSERT
  TO authenticated
  WITH CHECK (
    (user_id IS NOT NULL)
    AND (user_id = auth.uid())
  );

-- Atualizacao e remocao restritas ao proprio dono ou admin
CREATE POLICY "Candidato atualiza sua propria candidatura"
  ON public.candidaturas
  FOR UPDATE
  TO authenticated
  USING ((user_id = auth.uid()) OR public.is_admin())
  WITH CHECK ((user_id = auth.uid()) OR public.is_admin());

CREATE POLICY "Candidato remove sua propria candidatura"
  ON public.candidaturas
  FOR DELETE
  TO authenticated
  USING ((user_id = auth.uid()) OR public.is_admin());

-- Garante integridade de novas insercoes/atualizacoes sem apagar registos legados
-- com user_id IS NULL (ex.: id=1, protocolo=#CAND-2026-49639), que ficam restritos
-- a visualizacao apenas por admins ou empresa dona da vaga via RLS acima.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'candidaturas_user_id_not_null_chk'
      AND conrelid = 'public.candidaturas'::regclass
  ) THEN
    ALTER TABLE public.candidaturas
      ADD CONSTRAINT candidaturas_user_id_not_null_chk
      CHECK (user_id IS NOT NULL) NOT VALID;
  END IF;
END $$;
