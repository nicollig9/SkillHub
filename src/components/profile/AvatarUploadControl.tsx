'use client';

import React, { useRef, useState } from 'react';
import { Camera, Trash2, AlertCircle } from 'lucide-react';
import ProfileAvatar from '@/components/profile/ProfileAvatar';
import { validateAvatarFile } from '@/domain/profileAvatar';
import { processAvatarImageFile } from '@/infrastructure/avatarImageProcessor';

export interface AvatarUploadControlProps {
  avatarUrl?: string | null;
  name?: string | null;
  onUpdateAvatar: (avatarUrl: string | null) => void;
  size?: 'lg' | 'xl';
  compact?: boolean;
}

export default function AvatarUploadControl({
  avatarUrl,
  name,
  onUpdateAvatar,
  size = 'lg',
  compact = false,
}: AvatarUploadControlProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMsg(null);
    const validation = validateAvatarFile(file);
    if (!validation.valid) {
      setErrorMsg(validation.error || 'Arquivo inválido.');
      return;
    }

    setIsProcessing(true);
    try {
      const compressedDataUrl = await processAvatarImageFile(file);
      onUpdateAvatar(compressedDataUrl);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Não foi possível processar a imagem.';
      setErrorMsg(message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemove = () => {
    setErrorMsg(null);
    onUpdateAvatar(null);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3.5">
        <div className="relative shrink-0">
          <ProfileAvatar
            avatarUrl={avatarUrl}
            name={name}
            size={size}
            shape="rounded"
            className="shadow-lg shadow-purple-600/25 border border-purple-400/30"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            title={avatarUrl ? 'Alterar foto de perfil' : 'Adicionar foto de perfil'}
            aria-label={avatarUrl ? 'Alterar foto de perfil' : 'Adicionar foto de perfil'}
            className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-purple-600 hover:bg-purple-500 text-white border-2 border-white dark:border-[#110E1B] flex items-center justify-center shadow-md transition-colors cursor-pointer disabled:opacity-50"
          >
            <Camera className="w-3.5 h-3.5" />
          </button>
        </div>

        {!compact && (
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/80 dark:hover:bg-purple-900/80 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/40 text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>
                  {isProcessing
                    ? 'Processando...'
                    : avatarUrl
                    ? 'Alterar foto'
                    : 'Adicionar foto'}
                </span>
              </button>

              {avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={isProcessing}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remover</span>
                </button>
              )}
            </div>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">
              PNG, JPG ou WebP até 2 MB
            </span>
          </div>
        )}
      </div>

      {compact && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isProcessing}
            className="text-[11px] font-bold text-purple-700 dark:text-purple-300 hover:underline cursor-pointer disabled:opacity-50"
          >
            {isProcessing
              ? 'Processando...'
              : avatarUrl
              ? 'Alterar foto'
              : 'Adicionar foto'}
          </button>
          {avatarUrl && (
            <>
              <span className="text-slate-400 text-[10px]">•</span>
              <button
                type="button"
                onClick={handleRemove}
                disabled={isProcessing}
                className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer disabled:opacity-50"
              >
                Remover foto
              </button>
            </>
          )}
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-500/40 text-rose-700 dark:text-rose-300 text-[11px] font-medium"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Selecionar foto de perfil"
      />
    </div>
  );
}
