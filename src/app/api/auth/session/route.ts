import { createClient } from '@/lib/supabase/server';
import { resolveUserProfileByAuthUser } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json({ authenticated: false });
    }

    const profile = await resolveUserProfileByAuthUser(user);

    return NextResponse.json({
      authenticated: true,
      tipo: profile.tipo,
      role: profile.role,
      profileType: profile.profileType,
      user: {
        id: user.id,
        email: user.email,
        user_metadata: user.user_metadata,
      },
      aluno: profile.aluno,
      estagiario: profile.estagiario,
      empresa: profile.empresa,
    });
  } catch (err: any) {
    console.error('Erro ao verificar sessão:', err);
    return NextResponse.json({ authenticated: false });
  }
}
