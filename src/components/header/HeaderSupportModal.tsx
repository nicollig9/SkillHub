'use client';

import React from 'react';
import { Clock, HelpCircle, Mail, MapPin, X } from 'lucide-react';

export interface HeaderSupportModalProps {
  onClose: () => void;
}

export default function HeaderSupportModal({ onClose }: HeaderSupportModalProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white/95 dark:bg-[#120a22]/95 border border-slate-200/80 dark:border-purple-500/30 rounded-3xl shadow-2xl p-6 backdrop-blur-2xl animate-in zoom-in-95 duration-200 relative overflow-hidden text-slate-800 dark:text-zinc-100"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
                Suporte &amp; Atendimento ao Aluno
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Estamos aqui para ajudar na sua jornada profissional
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
            title="Fechar (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-5 space-y-3.5 relative z-10">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                  Canal Direto por E-mail
                </p>
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  contato@skillhub.com.br
                </p>
              </div>
            </div>
            <a
              href="mailto:contato@skillhub.com.br?subject=Suporte%20SkillHub"
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-xs transition cursor-pointer shrink-0"
            >
              Enviar E-mail
            </a>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                Polo Regional &amp; Atendimento
              </p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Curitiba &amp; Região Metropolitana (RMC)
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Programas de Jovem Aprendiz (Lei 10.097/00), Estágio e Primeiro Emprego.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/40 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400">
                Horário de Atendimento Técnico
              </p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Segunda a Sexta-feira — das 08h às 18h
              </p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Tempo médio de resposta: até 24 horas úteis.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs relative z-10">
          <span className="text-[11px] text-slate-400 dark:text-zinc-500">
            Plataforma SkillHub • Curitiba/PR
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/15 text-slate-700 dark:text-zinc-200 font-semibold transition cursor-pointer"
          >
            Entendi, Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
