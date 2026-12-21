'use client';

import React, { useEffect, useState } from 'react';
import { getAvatarInitials } from '@/domain/profileAvatar';

export interface ProfileAvatarProps {
  avatarUrl?: string | null;
  name?: string | null;
  initialsOverride?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'rounded';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<ProfileAvatarProps['size']>, string> = {
  xs: 'w-7 h-7 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 sm:w-16 sm:h-16 text-lg sm:text-xl',
  xl: 'w-20 h-20 sm:w-24 sm:h-24 text-2xl sm:text-3xl',
};

const SHAPE_CLASSES: Record<NonNullable<ProfileAvatarProps['shape']>, string> = {
  circle: 'rounded-full',
  rounded: 'rounded-2xl',
};

export default function ProfileAvatar({
  avatarUrl,
  name,
  initialsOverride,
  size = 'sm',
  shape = 'circle',
  className = '',
}: ProfileAvatarProps) {
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [avatarUrl]);

  const initials = initialsOverride || getAvatarInitials(name);
  const showImage = Boolean(avatarUrl) && !hasImageError;

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${SHAPE_CLASSES[shape]} overflow-hidden bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-bold flex items-center justify-center shadow-xs shrink-0 select-none ${className}`}
    >
      {showImage ? (
        <img
          src={avatarUrl || ''}
          alt={name ? `Foto de perfil de ${name}` : 'Foto de perfil'}
          onError={() => setHasImageError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
