import { NextRequest, NextResponse } from 'next/server';

const EQUILIBRIO_ASSET = '/mapa-mental-equilibrio.png';
const ORCAMENTO_ASSET = '/mapa-mental-orcamento.png';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const course = (searchParams.get('course') || searchParams.get('name') || '').toLowerCase();

  const targetAsset =
    course.includes('equilibrio') || course.includes('ansiedade') || course.includes('emocional')
      ? EQUILIBRIO_ASSET
      : ORCAMENTO_ASSET;

  const destination = new URL(targetAsset, request.url);
  const response = NextResponse.redirect(destination, 307);
  response.headers.set('Cache-Control', 'public, max-age=86400');
  return response;
}
