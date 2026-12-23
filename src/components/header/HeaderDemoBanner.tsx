'use client';

import React from 'react';
import { LogOut, RefreshCw, Sparkles } from 'lucide-react';
import { UserRole } from '@/types';

export interface HeaderDemoBannerProps {
  role: UserRole;
  studentName?: string;
  onResetSimulator: () => void;
  onExitDemo: () => void;
}

export default function HeaderDemoBanner({
  role,
  studentName,
  onResetSimulator,
  onExitDemo,
}: HeaderDemoBannerProps) {
  return (
    <div className="w-full bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white text-xs font-medium py-1 px-4 shadow-sm relative z-50 border-b border-amber-600/40">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-white animate-pulse" />
          <span className="font-extrabold flex items-center gap-1.5 text-white tracking-wide uppercase text-[10px] bg-black/20 px-2 py-0.5 rounded-full">
            <Sparkles className="w-3 h-3 text-amber-200" />
            Modo Demonstração
          </span>
          <span className="text-amber-50 text-xs hidden sm:inline">
            {role === 'RECRUTADOR'
              ? 'Sessão avaliativa de RH com vagas e candidatos de Curitiba & RMC.'
              : `Perfil modelo de ${studentName || 'Lucas Andrade'} pré-populado com 4 certificados, QR Code e competências.`}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onResetSimulator}
            className="text-[11px] font-semibold bg-white/15 hover:bg-white/25 text-white px-2.5 py-0.5 rounded-md transition-all cursor-pointer flex items-center gap-1"
            title="Resetar progresso para o estado inicial"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Resetar Progresso</span>
          </button>
          <button
            type="button"
            onClick={onExitDemo}
            className="text-[11px] font-bold bg-amber-950/40 hover:bg-amber-950/60 text-amber-100 hover:text-white px-2.5 py-0.5 rounded-md transition-all cursor-pointer flex items-center gap-1 border border-white/20"
            title="Sair do modo de demonstração e retornar ao login"
          >
            <LogOut className="w-3 h-3" />
            <span>Sair da Demonstração</span>
          </button>
        </div>
      </div>
    </div>
  );
}
