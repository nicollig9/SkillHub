import { createClient } from '@/lib/supabase/server';
import { getPool } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authErr,
    } = await supabase.auth.getUser();

    if (authErr || !user) {
      return NextResponse.json(
        { authenticated: false, error: 'Sessão não autenticada.' },
        { status: 401 }
      );
    }

    const pool = getPool();
    const res = await pool.query(
      `SELECT id, user_id, vaga_id, vaga_titulo, empresa_nome, protocolo,
              curriculo_tipo, carta_apresentacao, status, created_at
       FROM public.candidaturas
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [user.id]
    );

    return NextResponse.json({
      authenticated: true,
      candidaturas: res.rows,
    });
  } catch (err: any) {
    console.error('Erro ao carregar candidaturas:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno ao carregar candidaturas.' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authErr,
    } = await supabase.auth.getUser();

    if (authErr || !user) {
      return NextResponse.json(
        { error: 'Sessão não autenticada. Faça login para enviar sua candidatura com user_id válido.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const vagaId = Number(body.vaga_id);
    const vagaTitulo = typeof body.vaga_titulo === 'string' ? body.vaga_titulo.trim() : '';
    const empresaNome = typeof body.empresa_nome === 'string' ? body.empresa_nome.trim() : '';
    const curriculoTipo = typeof body.curriculo_tipo === 'string' ? body.curriculo_tipo.trim() : 'CURRICULO_SKILLHUB';
    const cartaApresentacao = typeof body.carta_apresentacao === 'string' ? body.carta_apresentacao.trim() : null;

    if (!Number.isInteger(vagaId) || vagaId <= 0 || !vagaTitulo || !empresaNome) {
      return NextResponse.json(
        { error: 'vaga_id, vaga_titulo e empresa_nome são obrigatórios (NOT NULL).' },
        { status: 400 }
      );
    }

    const pool = getPool();

    const duplicateCheck = await pool.query(
      `SELECT id, protocolo
       FROM public.candidaturas
       WHERE user_id = $1 AND vaga_id = $2
       LIMIT 1`,
      [user.id, vagaId]
    );

    if (duplicateCheck.rows[0]) {
      return NextResponse.json(
        {
          error: `Você já possui candidatura registrada para esta vaga (protocolo ${duplicateCheck.rows[0].protocolo}).`,
          protocolo: duplicateCheck.rows[0].protocolo,
        },
        { status: 409 }
      );
    }

    const protocolo =
      typeof body.protocolo === 'string' && body.protocolo.trim()
        ? body.protocolo.trim()
        : `#CAND-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const inserted = await pool.query(
      `INSERT INTO public.candidaturas (
         user_id, vaga_id, vaga_titulo, empresa_nome, protocolo,
         curriculo_tipo, carta_apresentacao, status
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'EM_ANALISE')
       RETURNING id, user_id, vaga_id, vaga_titulo, empresa_nome, protocolo,
                 curriculo_tipo, carta_apresentacao, status, created_at`,
      [user.id, vagaId, vagaTitulo, empresaNome, protocolo, curriculoTipo, cartaApresentacao]
    );

    return NextResponse.json(
      {
        success: true,
        candidatura: inserted.rows[0],
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('Erro ao gravar candidatura em public.candidaturas:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno ao enviar candidatura.' },
      { status: 500 }
    );
  }
}
