export type SyncedAppView =
  | 'INICIO'
  | 'LOGIN'
  | 'DASHBOARD'
  | 'CURSOS_DISPONIVEIS'
  | 'MEUS_CURSOS'
  | 'TRILHAS_DISPONIVEIS'
  | 'MINHAS_TRILHAS'
  | 'MINHAS_AVALIACOES'
  | 'CURSOS'
  | 'TRILHAS'
  | 'CURSO_DETALHE'
  | 'MAPA_PROXIMIDADE'
  | 'HOLERITE'
  | 'BADGES_PERFIL'
  | 'RECRUTADOR_RH'
  | 'GUARDRAILS_DER';

/**
 * Mapeia uma rota do Next.js App Router para a view correspondente do estado global,
 * evitando dessincronias quando o usuário navega via URL ou histórico do navegador.
 */
export function resolveViewFromPathname(pathname: string | null): SyncedAppView | null {
  if (!pathname) return null;

  if (pathname === '/login' || pathname === '/cadastro') return 'LOGIN';
  if (pathname === '/dashboard/candidato') return 'DASHBOARD';
  if (pathname === '/dashboard/empresa') return 'RECRUTADOR_RH';
  if (pathname === '/cursos') return 'CURSOS_DISPONIVEIS';
  if (pathname.startsWith('/cursos/')) return 'CURSO_DETALHE';
  if (pathname === '/trilhas') return 'TRILHAS_DISPONIVEIS';
  if (pathname === '/minhas-trilhas') return 'MINHAS_TRILHAS';
  if (pathname === '/vagas') return 'MAPA_PROXIMIDADE';
  if (pathname === '/holerite' || pathname === '/salario') return 'HOLERITE';
  if (pathname === '/perfil') return 'BADGES_PERFIL';

  return null;
}
