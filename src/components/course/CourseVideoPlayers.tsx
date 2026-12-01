'use client';

import React, { useEffect, useState } from 'react';
import { Clock, Play } from 'lucide-react';

export function DualVideoGridPlayer({
  video1,
  video2,
  theme = 'pink'
}: {
  video1: {
    title: string;
    badge: string;
    description: string;
    youtubeId: string;
    url: string;
    autoPlay: boolean;
  };
  video2: {
    title: string;
    badge: string;
    description: string;
    youtubeId: string;
    url: string;
    autoPlay: boolean;
  };
  theme?: 'pink' | 'cyan' | 'purple';
}) {
  const [video1Muted, setVideo1Muted] = useState(true);
  const [video2Muted, setVideo2Muted] = useState(true);

  const isCyan = theme === 'cyan';
  const isPurple = theme === 'purple';
  const cardBorder = isCyan 
    ? 'border-cyan-500/30' 
    : isPurple 
    ? 'border-purple-500/30' 
    : 'border-pink-500/30';
  const badgeClass = isCyan 
    ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/30' 
    : isPurple
    ? 'bg-purple-950/80 text-purple-300 border-purple-500/30'
    : 'bg-pink-950/80 text-pink-300 border-pink-500/30';
  const iconColor = isCyan ? 'text-cyan-400' : isPurple ? 'text-purple-400' : 'text-pink-400';
  const linkClass = isCyan 
    ? 'text-cyan-400 hover:text-cyan-300' 
    : isPurple
    ? 'text-purple-400 hover:text-purple-300'
    : 'text-pink-400 hover:text-pink-300';
  const noticeBox = isCyan 
    ? 'bg-cyan-950/40 border-cyan-500/20 text-cyan-200' 
    : isPurple
    ? 'bg-purple-950/40 border-purple-500/20 text-purple-200'
    : 'bg-pink-950/40 border-pink-500/20 text-pink-200';
  const unmuteBtn = isCyan 
    ? 'text-cyan-300 hover:text-white' 
    : isPurple
    ? 'text-purple-300 hover:text-white'
    : 'text-pink-300 hover:text-white';

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* CARD VÍDEO 1 */}
      <div className={`flex flex-col rounded-2xl border ${cardBorder} bg-zinc-900/90 p-4 sm:p-5 shadow-md backdrop-blur-md space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${badgeClass}`}>
            <Play className={`w-3 h-3 ${iconColor}`} />
            {video1.badge}
          </span>
          <a
            href={video1.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[11px] font-medium ${linkClass} hover:underline flex items-center gap-1`}
          >
            YouTube ➔
          </a>
        </div>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-zinc-900 shadow-md">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video1.youtubeId}?autoplay=1&mute=${video1Muted ? 1 : 0}&controls=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3`}
            title={video1.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {video1Muted && (
          <div className={`flex items-center justify-between px-3 py-1.5 rounded-lg border text-[11px] ${noticeBox}`}>
            <span className="flex items-center gap-1.5">
              <span>🔊</span>
              <span>Iniciado no modo mudo.</span>
            </span>
            <button
              type="button"
              onClick={() => setVideo1Muted(false)}
              className={`font-semibold ${unmuteBtn} underline cursor-pointer`}
            >
              Ativar Som
            </button>
          </div>
        )}

        <div className="space-y-1 pt-1">
          <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
            {video1.title}
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            {video1.description}
          </p>
        </div>
      </div>

      {/* CARD VÍDEO 2 */}
      <div className={`flex flex-col rounded-2xl border ${cardBorder} bg-zinc-900/90 p-4 sm:p-5 shadow-md backdrop-blur-md space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${badgeClass}`}>
            <Play className={`w-3 h-3 ${iconColor}`} />
            {video2.badge}
          </span>
          <a
            href={video2.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[11px] font-medium ${linkClass} hover:underline flex items-center gap-1`}
          >
            YouTube ➔
          </a>
        </div>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-800 bg-zinc-900 shadow-md">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video2.youtubeId}?autoplay=0&mute=${video2Muted ? 1 : 0}&controls=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3`}
            title={video2.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {video2Muted && (
          <div className={`flex items-center justify-between px-3 py-1.5 rounded-lg border text-[11px] ${noticeBox}`}>
            <span className="flex items-center gap-1.5">
              <span>🔊</span>
              <span>Iniciado no modo mudo.</span>
            </span>
            <button
              type="button"
              onClick={() => setVideo2Muted(false)}
              className={`font-semibold ${unmuteBtn} underline cursor-pointer`}
            >
              Ativar Som
            </button>
          </div>
        )}

        <div className="space-y-1 pt-1">
          <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
            {video2.title}
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            {video2.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function MinimalistVideoPlayer({ 
  youtubeId, 
  title, 
  isOrcamento,
  isExcel,
  isInformatica,
  isComunicacao,
  isEquilibrio,
  isGestaoTempo,
  isRotinas,
  isSoftSkills,
  isIaProdutividade,
  isExcelAvancado,
  isNotebookLM,
  isEtica,
  isConciliacaoEscola,
  isAtendimento,
  isPowerBi,
  isGestaoProjetos,
  isInteligenciaNegocios,
  isTransformacaoDigital,
  isResolucaoCriativa,
  isHardSkills,
  autoStartMuted = false
}: { 
  youtubeId: string; 
  title: string; 
  isOrcamento?: boolean; 
  isExcel?: boolean;
  isInformatica?: boolean;
  isComunicacao?: boolean;
  isEquilibrio?: boolean;
  isGestaoTempo?: boolean;
  isRotinas?: boolean;
  isSoftSkills?: boolean;
  isIaProdutividade?: boolean;
  isExcelAvancado?: boolean;
  isNotebookLM?: boolean;
  isEtica?: boolean;
  isConciliacaoEscola?: boolean;
  isAtendimento?: boolean;
  isPowerBi?: boolean;
  isGestaoProjetos?: boolean;
  isInteligenciaNegocios?: boolean;
  isTransformacaoDigital?: boolean;
  isResolucaoCriativa?: boolean;
  isHardSkills?: boolean;
  autoStartMuted?: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState<boolean>(autoStartMuted || false);
  const [isMuted, setIsMuted] = useState<boolean>(autoStartMuted || false);

  useEffect(() => {
    setIsPlaying(autoStartMuted || false);
    setIsMuted(autoStartMuted || false);
  }, [youtubeId, autoStartMuted]);

  if (isPlaying) {
    return (
      <div className="w-full flex flex-col gap-2">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-purple-500/20 bg-slate-950 shadow-2xl group">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Indicador de Som e Controles */}
        {isMuted && (
          <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-200">
            <span className="flex items-center gap-2">
              <span className="text-sm">🔊</span>
              <span>Vídeo iniciado em modo silencioso para ocultar capa estática.</span>
            </span>
            <button
              type="button"
              onClick={() => setIsMuted(false)}
              className="text-xs font-semibold text-purple-300 hover:text-white underline cursor-pointer"
            >
              Ativar Som do Vídeo
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsPlaying(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsPlaying(true);
        }
      }}
      className={`relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-2xl flex flex-col items-center justify-center p-6 text-center cursor-pointer group transition-all duration-300 ${
        isOrcamento ? 'hover:border-emerald-500/50' : 'hover:border-purple-500/50'
      }`}
      title="Clique para assistir ao vídeo"
    >
      {/* Glow de Fundo */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100 ${
          isOrcamento 
            ? 'bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15)_0%,transparent_70%)]' 
            : 'bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15)_0%,transparent_70%)]'
        }`} 
      />

      {/* Botão Play Central Customizado com Efeito Pulsante */}
      <div 
        className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 transform group-hover:scale-110 mb-4 cursor-pointer ${
          isOrcamento
            ? 'bg-emerald-500 group-hover:bg-emerald-400 text-slate-950 shadow-emerald-500/30 group-hover:shadow-emerald-500/50'
            : 'bg-purple-600 group-hover:bg-purple-500 text-white shadow-purple-600/30 group-hover:shadow-purple-600/50'
        }`}
      >
        <Play className={`w-7 h-7 sm:w-8 sm:h-8 translate-x-0.5 ${isOrcamento ? 'fill-slate-950' : 'fill-white'}`} />
      </div>

      {/* Título e Badges Informativas (Substituindo a Capa Padrão do YouTube) */}
      <div className="relative z-10 space-y-2 max-w-lg">
        <span 
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border ${
            isOrcamento
              ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/30'
              : 'bg-purple-950/70 text-purple-300 border-purple-500/30'
          }`}
        >
          <Play className="w-3 h-3" />
          Vídeo Oficial de Conclusão
        </span>
        <h4 className="text-base sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
          {title}
        </h4>
        <p className="text-xs text-slate-400">
          Clique para iniciar a reprodução em alta definição sem anúncios externos e liberar as etapas de conclusão.
        </p>
      </div>

      {/* Duração Estimada */}
      <div className="relative z-10 mt-4 flex items-center gap-2 text-[11px] text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
        <Clock className={`w-3 h-3 ${isOrcamento ? 'text-emerald-400' : 'text-purple-400'}`} />
        <span>Duração estimada: 5 min</span>
        <span>•</span>
        <span>Player Minimalista SkillHub</span>
      </div>
    </div>
  );
}

