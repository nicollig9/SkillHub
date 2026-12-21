import { createClient } from '@/lib/supabase/server';
import { getPool, resolveAlunoByAuthUser } from '@/lib/db';
import { NextResponse } from 'next/server';

const LETTER_TO_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const courseId = (searchParams.get('courseId') || '').trim();
    const pool = getPool();

    if (!courseId) {
      const summaryRes = await pool.query(
        `SELECT b.id_badge, b.course_id, b.titulo, b.categoria, b.carga_horaria_minutos,
                COUNT(q.id_quiz)::int AS total_questoes
         FROM public.badges b
         LEFT JOIN public.quizzes_estudante q ON q.id_badge = b.id_badge
         GROUP BY b.id_badge
         ORDER BY b.id_badge ASC`
      );
      return NextResponse.json({ courses: summaryRes.rows });
    }

    const badgeRes = await pool.query(
      `SELECT id_badge, course_id, titulo, categoria, carga_horaria_minutos
       FROM public.badges
       WHERE course_id = $1
       LIMIT 1`,
      [courseId]
    );

    const badge = badgeRes.rows[0];
    if (!badge) {
      return NextResponse.json(
        { error: 'Curso/Badge não encontrado no banco de dados.' },
        { status: 404 }
      );
    }

    // Lê da view quizzes_estudante (sem expor resposta_correta)
    const questionsRes = await pool.query(
      `SELECT id_quiz, id_badge, pergunta, opcao_a, opcao_b, opcao_c, opcao_d, ordem
       FROM public.quizzes_estudante
       WHERE id_badge = $1
       ORDER BY ordem ASC, id_quiz ASC`,
      [badge.id_badge]
    );

    const questions = questionsRes.rows.map((row) => ({
      id_quiz: row.id_quiz,
      id_badge: row.id_badge,
      ordem: row.ordem,
      pergunta: row.pergunta,
      options: [row.opcao_a, row.opcao_b, row.opcao_c, row.opcao_d],
    }));

    // Se houver aluno autenticado e ele já tiver respondido este quiz, retorna a última tentativa
    let lastExecution: any = null;
    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const aluno = await resolveAlunoByAuthUser(user);
        const execRes = await pool.query(
          `SELECT id_execucao, id_aluno, id_badge, course_id, nota, acertos, total_questoes,
                  aprovado, respostas, codigo_validacao, created_at
           FROM public.quizzes_execucoes
           WHERE id_aluno = $1 AND course_id = $2
           ORDER BY aprovado DESC, created_at DESC
           LIMIT 1`,
          [aluno.id_aluno, courseId]
        );

        if (execRes.rows[0]) {
          const exec = execRes.rows[0];
          const gabaritoRes = await pool.query(
            `SELECT id_quiz, resposta_correta, explicacao
             FROM public.quizzes
             WHERE id_badge = $1`,
            [badge.id_badge]
          );
          const gabaritoMap = new Map<number, { correct_index: number; explicacao: string | null }>();
          for (const g of gabaritoRes.rows) {
            const letter = String(g.resposta_correta || 'A').trim().toUpperCase();
            gabaritoMap.set(g.id_quiz, {
              correct_index: LETTER_TO_INDEX[letter] ?? 0,
              explicacao: g.explicacao || null,
            });
          }

          lastExecution = {
            ...exec,
            nota: Number(exec.nota),
            correction: questions.map((q) => {
              const foundAnswer = Array.isArray(exec.respostas)
                ? exec.respostas.find((r: any) => Number(r.id_quiz) === q.id_quiz)
                : null;
              const gab = gabaritoMap.get(q.id_quiz);
              return {
                id_quiz: q.id_quiz,
                selected_index: foundAnswer?.selected_index ?? 0,
                correct_index: gab?.correct_index ?? 0,
                is_correct: foundAnswer?.selected_index === gab?.correct_index,
                explicacao: gab?.explicacao ?? null,
              };
            }),
          };
        }
      }
    } catch {
      // Se não houver sessão válida, ainda retorna as questões públicas sem resposta_correta
    }

    return NextResponse.json({
      courseId,
      badge,
      questions,
      lastExecution,
    });
  } catch (err: any) {
    console.error('Erro ao buscar quizzes:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro ao carregar perguntas do quiz.' },
      { status: 500 }
    );
  }
}
