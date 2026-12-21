import { createClient } from '@/lib/supabase/server';
import { resolveUserProfileByAuthUser } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cleanEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!cleanEmail || !password) {
      return NextResponse.json(
        { error: 'E-mail e senha são obrigatórios.' },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (error || !data.user) {
      const lower = (error?.message || '').toLowerCase();
      const isInvalid =
        lower.includes('invalid login credentials') ||
        lower.includes('email not confirmed');
      return NextResponse.json(
        {
          error: isInvalid
            ? 'E-mail ou senha inválidos.'
            : error?.message || 'Não foi possível autenticar.',
        },
        { status: 401 }
      );
    }

    const profile = await resolveUserProfileByAuthUser(data.user);

    return NextResponse.json({
      success: true,
      tipo: profile.tipo,
      role: profile.role,
      profileType: profile.profileType,
      user: data.user,
      aluno: profile.aluno,
      estagiario: profile.estagiario,
      empresa: profile.empresa,
    });
  } catch (err: any) {
    console.error('Erro no login:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno ao fazer login.' },
      { status: 500 }
    );
  }
}
