import { createClient } from '@/lib/supabase/server';
import { getPool, resolveAlunoByAuthUser } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { authenticated: false, error: 'Não autenticado.' },
        { status: 401 }
      );
    }

    const aluno = await resolveAlunoByAuthUser(user);
    const pool = getPool();

    const execRes = await pool.query(
      `SELECT e.id_execucao, e.id_aluno, e.auth_user_id, e.id_badge, e.course_id,
              e.nota, e.acertos, e.total_questoes, e.aprovado, e.respostas,
              e.codigo_validacao, e.created_at,
              b.titulo AS badge_titulo, b.categoria AS badge_categoria,
              b.carga_horaria_minutos
       FROM public.quizzes_execucoes e
       LEFT JOIN public.badges b ON b.id_badge = e.id_badge
       WHERE e.id_aluno = $1
       ORDER BY e.created_at DESC`,
      [aluno.id_aluno]
    );

    const badgesRes = await pool.query(
      `SELECT ab.id_aluno, ab.id_badge, ab.data_conquista, ab.nota_quiz,
              b.course_id, b.titulo, b.categoria, b.carga_horaria_minutos,
              c.codigo_validacao
       FROM public.alunos_badges ab
       JOIN public.badges b ON b.id_badge = ab.id_badge
       LEFT JOIN LATERAL (
         SELECT codigo_validacao
         FROM public.certificados cert
         WHERE cert.id_aluno = ab.id_aluno AND cert.id_badge = ab.id_badge
         ORDER BY cert.data_emissao DESC
         LIMIT 1
       ) c ON true
       WHERE ab.id_aluno = $1
       ORDER BY ab.data_conquista DESC`,
      [aluno.id_aluno]
    );

    const executions = execRes.rows.map((r) => ({
      ...r,
      nota: Number(r.nota),
    }));

    const earnedBadges = badgesRes.rows.map((b) => ({
      ...b,
      nota_quiz: Number(b.nota_quiz),
    }));

    // Consolida melhor/mais recente resultado por curso
    const latestByCourse: Record<string, any> = {};
    for (const exec of executions) {
      const existing = latestByCourse[exec.course_id];
      if (!existing) {
        latestByCourse[exec.course_id] = exec;
      } else if (!existing.aprovado && exec.aprovado) {
        latestByCourse[exec.course_id] = exec;
      }
    }

    const uniqueCourses = Object.values(latestByCourse);
    const averageScore =
      uniqueCourses.length > 0
        ? Math.round(
            uniqueCourses.reduce((acc, item: any) => acc + Number(item.nota), 0) /
              uniqueCourses.length
          )
        : 0;

    return NextResponse.json({
      authenticated: true,
      aluno: {
        id_aluno: aluno.id_aluno,
        nome: aluno.nome,
        email: aluno.email,
        auth_user_id: aluno.auth_user_id,
      },
      executions,
      latestByCourse,
      earnedBadges,
      summary: {
        totalAttempts: executions.length,
        uniqueCoursesAttempted: uniqueCourses.length,
        passedCount: uniqueCourses.filter((c: any) => c.aprovado).length,
        averageScore,
      },
    });
  } catch (err: any) {
    console.error('Erro ao buscar histórico de quizzes:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro ao carregar histórico de avaliações.' },
      { status: 500 }
    );
  }
}
