import { resolveCourseAlias } from '@/data/courseAliases';
import { CompletedSectionsMap } from '@/domain/courseProgress';

/**
 * Chaves centralizadas de persistência em localStorage do SkillHub.
 */
export const STORAGE_KEYS = {
  USER_PREFIX: 'skillhub_user_',
  ACCOUNTS_INDEX: 'skillhub_registered_accounts',
  SESSION: 'skillhub_session',
  DATA_VERSION: 'skillhub_data_version',
  THEME: 'skillhub_theme',
  userRecord: (email: string) => `skillhub_user_${email.toLowerCase().trim()}`,
  courseTimer: (courseId: string) => `skillhub_timer_${resolveCourseAlias(courseId) || courseId}`,
  courseSections: (courseId: string) => `skillhub_sections_${resolveCourseAlias(courseId) || courseId}`,
} as const;

function hasBrowserStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function getStorageItem(key: string): string | null {
  if (!hasBrowserStorage()) return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setStorageItem(key: string, value: string): void {
  if (!hasBrowserStorage()) return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignora falhas de quota ou modo privado sem quebrar a UI
  }
}

export function removeStorageItem(key: string): void {
  if (!hasBrowserStorage()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignora erros de acesso ao storage
  }
}

export function getStorageJSON<T>(key: string, fallback: T): T {
  const raw = getStorageItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setStorageJSON<T>(key: string, value: T): void {
  try {
    setStorageItem(key, JSON.stringify(value));
  } catch {
    // Ignora falha de serialização
  }
}

export function getStorageKeysByPrefix(prefix: string): string[] {
  if (!hasBrowserStorage()) return [];
  try {
    return Object.keys(window.localStorage).filter((k) => k.startsWith(prefix));
  } catch {
    return [];
  }
}

/**
 * Helpers específicos para persistência de seções e timer de cursos (com fallback para chave legada não-canonizada).
 */
export function getCourseSections(courseId: string): CompletedSectionsMap {
  const canonicalKey = STORAGE_KEYS.courseSections(courseId);
  const legacyKey = `skillhub_sections_${courseId}`;
  const canonicalData = getStorageJSON<CompletedSectionsMap | null>(canonicalKey, null);
  if (canonicalData) return canonicalData;
  if (legacyKey !== canonicalKey) {
    return getStorageJSON<CompletedSectionsMap>(legacyKey, {});
  }
  return {};
}

export function saveCourseSections(courseId: string, data: CompletedSectionsMap): void {
  setStorageJSON(STORAGE_KEYS.courseSections(courseId), data);
}

export function getCourseTimer(courseId: string): number | null {
  const canonicalKey = STORAGE_KEYS.courseTimer(courseId);
  const legacyKey = `skillhub_timer_${courseId}`;
  const raw = getStorageItem(canonicalKey) ?? (legacyKey !== canonicalKey ? getStorageItem(legacyKey) : null);
  if (raw === null) return null;
  const parsed = parseInt(raw, 10);
  return !isNaN(parsed) && parsed >= 0 ? parsed : null;
}

export function saveCourseTimer(courseId: string, seconds: number): void {
  setStorageItem(STORAGE_KEYS.courseTimer(courseId), String(Math.max(0, seconds)));
}

/**
 * Remove temporizadores e marcações de seções de cursos armazenados no localStorage.
 */
export function clearAllCourseProgressStorage(): void {
  const timerKeys = getStorageKeysByPrefix('skillhub_timer_');
  const sectionKeys = getStorageKeysByPrefix('skillhub_sections_');
  for (const key of [...timerKeys, ...sectionKeys]) {
    removeStorageItem(key);
  }
}
