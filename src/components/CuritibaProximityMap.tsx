'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { RefreshCw, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const JobsInteractiveView = dynamic(() => import('@/components/map/JobsInteractiveView'), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-7xl mx-auto py-24 flex flex-col items-center justify-center space-y-4">
      <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
      <p className="text-xs text-zinc-400">Carregando Mapa de Vagas e Proximidade SkillHub...</p>
    </div>
  )
});

export default function CuritibaProximityMap() {
  const { vagasSource, vagasError, refreshVagas } = useApp();

  return (
    <div className="space-y-4">
      {(vagasSource === 'demo' || vagasSource === 'error' || vagasError || vagasSource === 'supabase') && (
        <div
          className={`max-w-7xl mx-auto px-4 py-2.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
            vagasSource === 'supabase'
              ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
              : 'bg-amber-950/30 border-amber-500/30 text-amber-200'
          }`}
        >
          <div className="flex items-center gap-2">
            {vagasSource === 'supabase' ? (
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <span>
              {vagasSource === 'supabase'
                ? 'Vagas sincronizadas com o banco de dados (public.vagas).'
                : vagasError
                  ? `Exibindo vagas de demonstração local (${vagasError}).`
                  : 'Nenhuma vaga ativa em public.vagas no momento — exibindo vagas de demonstração local.'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => refreshVagas()}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Atualizar vagas</span>
          </button>
        </div>
      )}

      <JobsInteractiveView />
    </div>
  );
}
