import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userErr,
    } = await supabase.auth.getUser();

    if (userErr || !user) {
      return NextResponse.json(
        { error: 'Sessão não autenticada. Faça login antes de alterar sua palavra-passe.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const password = typeof body.password === 'string' ? body.password : '';

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'A nova palavra-passe deve ter pelo menos 6 caracteres.' },
        { status: 400 }
      );
    }

    // Atualiza exclusivamente no Supabase Auth (auth.users); nunca altera public.alunos.senha_hash
    const { data, error } = await supabase.auth.updateUser({ password });

    if (error) {
      return NextResponse.json(
        { error: error.message || 'Não foi possível atualizar a palavra-passe.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Palavra-passe atualizada com sucesso no Supabase Auth!',
      user: {
        id: data.user?.id,
        email: data.user?.email,
      },
    });
  } catch (err: any) {
    console.error('Erro ao atualizar palavra-passe:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno ao atualizar a palavra-passe.' },
      { status: 500 }
    );
  }
}
