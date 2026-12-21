import { createClient } from '@/lib/supabase/server';
import { getPool, resolveUserProfileByAuthUser } from '@/lib/db';
import { NextResponse } from 'next/server';

const TERMOS_ABUSIVOS = [
  'taxa',
  'pagamento',
  'pagar',
  'comprar apostila',
  'curso obrigatorio',
  'modulo pago',
  'investimento inicial',
  'custo de matricula',
  'taxa de inscricao',
];

export async function GET() {
  try {
    const pool = getPool();
    const res = await pool.query(
      `SELECT v.id_vaga,
              v.id_empresa,
              v.titulo,
              v.descricao,
              v.status,
              v.bairro_vaga,
              v.data_criacao,
              e.razao_social,
              e.validado_cnpj,
              COALESCE(
                ARRAY_AGG(b.titulo ORDER BY b.id_badge) FILTER (WHERE b.titulo IS NOT NULL),
                ARRAY[]::varchar[]
              ) AS badges_titulos
       FROM public.vagas v
       LEFT JOIN public.empresas e ON e.id_empresa = v.id_empresa
       LEFT JOIN public.vagas_badges_requeridas vbr ON vbr.id_vaga = v.id_vaga
       LEFT JOIN public.badges b ON b.id_badge = vbr.id_badge
       WHERE UPPER(COALESCE(v.status, 'ATIVA')) = 'ATIVA'
       GROUP BY v.id_vaga, e.razao_social, e.validado_cnpj
       ORDER BY v.data_criacao DESC, v.id_vaga DESC`
    );

    const vagas = res.rows.map((row) => {
      const tituloLower = String(row.titulo || '').toLowerCase();
      const tipoVaga = tituloLower.includes('estág') || tituloLower.includes('estag')
        ? 'Estagiário'
        : 'Jovem Aprendiz';

      return {
        id: Number(row.id_vaga),
        idEmpresa: Number(row.id_empresa || 0),
        empresaNome: row.razao_social || 'Empresa Parceira SkillHub',
        empresaValidadaCnpj: Boolean(row.validado_cnpj),
        titulo: row.titulo,
        descricao: row.descricao,
        tipoVaga,
        remuneracao: tipoVaga === 'Estagiário' ? 1200 : 950,
        cargaHorariaDiaria: tipoVaga === 'Estagiário' ? 6 : 4,
        horario: tipoVaga === 'Estagiário' ? '13h às 19h' : '08h às 12h',
        bairro: row.bairro_vaga || 'Curitiba',
        cidade: 'Curitiba',
        badgesRequeridas: Array.isArray(row.badges_titulos) ? row.badges_titulos : [],
        beneficios: ['Vale-Transporte', 'Seguro de Vida'],
        status: 'ATIVA',
        dataCriacao: row.data_criacao ? new Date(row.data_criacao).toLocaleDateString('pt-BR') : '',
        candidatosInscritos: 0,
      };
    });

    return NextResponse.json({
      source: vagas.length > 0 ? 'supabase' : 'empty',
      count: vagas.length,
      vagas,
    });
  } catch (err: any) {
    console.error('Erro ao consultar public.vagas:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro ao consultar public.vagas.', source: 'error', vagas: [] },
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
        { error: 'Faça login com uma conta de empresa para publicar vagas.' },
        { status: 401 }
      );
    }

    const profile = await resolveUserProfileByAuthUser(user);
    if (profile.tipo !== 'empresa' || !profile.empresa) {
      return NextResponse.json(
        { error: 'Apenas contas de empresa podem publicar vagas em public.vagas.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const titulo = typeof body.titulo === 'string' ? body.titulo.trim() : '';
    const descricao = typeof body.descricao === 'string' ? body.descricao.trim() : '';
    const bairroVaga = typeof body.bairro_vaga === 'string'
      ? body.bairro_vaga.trim()
      : typeof body.bairro === 'string'
      ? body.bairro.trim()
      : '';

    if (!titulo || !descricao || !bairroVaga) {
      return NextResponse.json(
        { error: 'Título, descrição e bairro_vaga são obrigatórios (NOT NULL).' },
        { status: 400 }
      );
    }

    const texto = `${titulo} ${descricao}`.toLowerCase();
    const termoEncontrado = TERMOS_ABUSIVOS.find((t) => texto.includes(t));
    if (termoEncontrado) {
      return NextResponse.json(
        { error: `Publicação bloqueada pelo Guardrail Anti-Fraude: termo "${termoEncontrado}" detectado.` },
        { status: 400 }
      );
    }

    const pool = getPool();
    const inserted = await pool.query(
      `INSERT INTO public.vagas (id_empresa, titulo, descricao, status, bairro_vaga)
       VALUES ($1, $2, $3, 'ATIVA', $4)
       RETURNING id_vaga, id_empresa, titulo, descricao, status, bairro_vaga, data_criacao`,
      [profile.empresa.id_empresa, titulo, descricao, bairroVaga]
    );

    return NextResponse.json({ success: true, vaga: inserted.rows[0] }, { status: 201 });
  } catch (err: any) {
    console.error('Erro ao publicar vaga em public.vagas:', err);
    return NextResponse.json(
      { error: err?.message || 'Erro interno ao publicar vaga.' },
      { status: 500 }
    );
  }
}
