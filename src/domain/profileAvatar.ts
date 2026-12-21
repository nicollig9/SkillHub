export const ALLOWED_AVATAR_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
] as const;

export const MAX_AVATAR_FILE_BYTES = 2 * 1024 * 1024; // 2 MB

export interface AvatarValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Valida formato e tamanho de arquivo para foto de perfil.
 */
export function validateAvatarFile(file: {
  type: string;
  size: number;
}): AvatarValidationResult {
  const normalizedType = (file.type || '').toLowerCase();
  const isAllowedType = (ALLOWED_AVATAR_MIME_TYPES as readonly string[]).includes(
    normalizedType
  );

  if (!isAllowedType) {
    return {
      valid: false,
      error: 'Formato inválido. Utilize apenas imagens PNG, JPG ou WebP.',
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: 'O arquivo selecionado está vazio.',
    };
  }

  if (file.size > MAX_AVATAR_FILE_BYTES) {
    return {
      valid: false,
      error: 'A imagem excede o limite de 2 MB. Escolha um arquivo menor.',
    };
  }

  return { valid: true };
}

/**
 * Extrai até 2 iniciais a partir do nome do utilizador com fallback seguro.
 */
export function getAvatarInitials(name?: string | null): string {
  const clean = (name || '').trim();
  if (!clean) return 'SH';
  const initials = clean
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return initials || 'SH';
}
