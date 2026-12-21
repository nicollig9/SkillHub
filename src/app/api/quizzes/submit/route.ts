import { createClient } from '@/lib/supabase/server';
import { getPool, resolveAlunoByAuthUser } from '@/lib/db';
import { NextResponse } from 'next/server';

const LETTER_TO_INDEX: Record<string, number> = { A: 0, B: 1, C: 2, D: 3 };

function generateCertificateCode(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return `SKILL-PR-${year}-${suffix}${letter}`;
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Sessão não autenticada no servidor. Faça login para enviar e salvar seu quiz.' },
        { status: 401 }
      );
    }

    const aluno = await resolveAlunoByAuthUser(user);
    const body = await request.json();
    const courseId = typeof body.courseId === 'string' ? body.courseId.trim() : '';
    const rawAnswers = body.answers;

    if (!courseId || !Array.isArray(rawAnswers) || rawAnswers.length === 0) {
      return NextResponse.json(
        { error: 'courseId e respostas são obrigatórios.' },
        { status: 400 }
      );
    }

    const pool = getPool();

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

    const questionsRes = await pool.query(
      `SELECT id_quiz, resposta_correta, explicacao, ordem
       FROM public.quizzes
       WHERE id_badge = $1
       ORDER BY ordem ASC, id_quiz ASC`,
      [badge.id_badge]
    );

    const questions = questionsRes.rows;
    if (questions.length === 0) {
      return NextResponse.json(
        { error: 'Nenhuma questão encontrada para este curso no banco de dados.' },
        { status: 404 }
      );
    }

    const answerByQuizId = new Map<number, number>();
    if (typeof rawAnswers[0] === 'object' && rawAnswers[0] !== null) {
      for (const item of rawAnswers) {
        const qId = Number(item.id_quiz);
        const sel = Number(item.selected_index);
        if (Number.isInteger(qId) && Number.isInteger(sel) && sel >= 0 && sel <= 3) {
          answerByQuizId.set(qId, sel);
        }
      }
    } else {
      questions.forEach((q, idx) => {
        const sel = Number(rawAnswers[idx]);
        if (Number.isInteger(sel) && sel >= 0 && sel <= 3) {
          answerByQuizId.set(q.id_quiz, sel);
        }
      });
    }

    if (answerByQuizId.size < questions.length) {
      return NextResponse.json(
        { error: `Responda todas as ${questions.length} questões antes de enviar.` },
        { status: 400 }
      );
    }

    let acertos = 0;
    const correction = questions.map((q) => {
      const selectedIndex = answerByQuizId.get(q.id_quiz) ?? 0;
      const letter = String(q.resposta_correta || 'A').trim().toUpperCase();
      const correctIndex = LETTER_TO_INDEX[letter] ?? 0;
      const isCorrect = selectedIndex === correctIndex;
      if (isCorrect) acertos++;
      return {
        id_quiz: q.id_quiz,
        selected_index: selectedIndex,
        correct_index: correctIndex,
        is_correct: isCorrect,
        explicacao: q.explicacao || null,
      };
    });

    const totalQuestoes = questions.length;
    const nota = Math.round((acertos / totalQuestoes) * 100);
    const aprovado = nota >= 70;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      let codigoValidacao: string | null = null;

      if (aprovado) {
        const existingCert = await client.query(
          `SELECT codigo_validacao
           FROM public.certificados
           WHERE id_aluno = $1 AND id_badge = $2
           ORDER BY data_emissao DESC
           LIMIT 1`,
          [aluno.id_aluno, badge.id_badge]
        );

        if (existingCert.rows[0]?.codigo_validacao) {
          codigoValidacao = existingCert.rows[0].codigo_validacao;
        } else {
          codigoValidacao = generateCertificateCode();
          await client.query(
            `INSERT INTO public.certificados (id_aluno, id_badge, codigo_validacao)
             VALUES ($1, $2, $3)`,
            [aluno.id_aluno, badge.id_badge, codigoValidacao]
          );
        }

        await client.query(
          `INSERT INTO public.alunos_badges (id_aluno, id_badge, nota_quiz, data_conquista)
           VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
           ON CONFLICT (id_aluno, id_badge) DO UPDATE
           SET nota_quiz = GREATEST(public.alunos_badges.nota_quiz, EXCLUDED.nota_quiz),
               data_conquista = CURRENT_TIMESTAMP`,
          [aluno.id_aluno, badge.id_badge, nota]
        );
      }

      const execRes = await client.query(
        `INSERT INTO public.quizzes_execucoes (
           id_aluno, auth_user_id, id_badge, course_id, nota, acertos,
           total_questoes, aprovado, respostas, codigo_validacao
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10)
         RETURNING id_execucao, id_aluno, auth_user_id, id_badge, course_id, nota,
                   acertos, total_questoes, aprovado, respostas, codigo_validacao, created_at`,
        [
          aluno.id_aluno,
          user.id,
          badge.id_badge,
          courseId,
          nota,
          acertos,
          totalQuestoes,
          aprovado,
          JSON.stringify(
            correction.map((c) => ({
              id_quiz: c.id_quiz,
              selected_index: c.selected_index,
              correct_index: c.correct_index,
              is_correct: c.is_correct,
            }))
          ),
          codigoValidacao,
        ]
      );

      await client.query('COMMIT');

      const execucao = {
        ...execRes.rows[0],
        nota: Number(execRes.rows[0].nota),
      };

      return NextResponse.json(
        {
          success: true,
          execucao,
          badge,
          badgeClaimed: aprovado,
          codigoValidacao,
          correction,
          aluno: {
            id_aluno: aluno.id_aluno,
            nome: aluno.nome,
            email: aluno.email,
            auth_user_id: aluno.auth_user_id,
          },
        },
        { status: 201 }
      );
    } catch (txErr) {
      await client.query('ROLLBACK');
      throw txErr;
    } finally {
      client.release();
    }
  } catch (err: any) {
    console.error('Erro ao submeter quiz:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno ao registrar avaliação.' },
      { status: 500 }
    );
  }
}
