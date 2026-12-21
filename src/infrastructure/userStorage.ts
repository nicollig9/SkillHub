import { CandidateProfileType, UserAccount, Student, Badge, Application, JobVacancy } from '@/types';
import {
  getStorageJSON,
  setStorageJSON,
  STORAGE_KEYS,
} from '@/infrastructure/storage';
import { CompletedModulesMap, QuizResultsMap } from '@/domain/courseProgress';
import { INITIAL_BADGES, INITIAL_VAGAS } from '@/data/mockData';

export interface KnownAccountSummary {
  email: string;
  nome: string;
  username?: string;
  profileType: CandidateProfileType;
  date: string;
}

export interface UserSavedRecord {
  version?: number;
  student: Student;
  completedModules: CompletedModulesMap;
  quizResults: QuizResultsMap;
  badges: Badge[];
  applications: Application[];
  selectedCourseId: string;
  activeModuleIndex: number;
  candidateProfileType: CandidateProfileType;
  currentUser: UserAccount | null;
  cursosInscritos?: unknown[];
  badgesConquistadas?: unknown[];
  horasEstudadas?: number;
  progressoGeral?: number;
  candidaturasEnviadas?: Application[];
  lastView?: string;
  savedAt: string;
}

export function getKnownAccountsFromStorage(): KnownAccountSummary[] {
  return getStorageJSON<KnownAccountSummary[]>(STORAGE_KEYS.ACCOUNTS_INDEX, []);
}

export function recordAccountInStorage(
  email: string,
  nome: string,
  profileType: CandidateProfileType,
  username?: string
): void {
  if (!email) return;
  const list = getKnownAccountsFromStorage();
  const cleanEmail = email.toLowerCase().trim();
  const cleanUser = username?.toLowerCase().trim();

  const filtered = list.filter(
    (a) =>
      a.email.toLowerCase().trim() !== cleanEmail &&
      (!cleanUser || a.username?.toLowerCase().trim() !== cleanUser)
  );

  filtered.unshift({
    email: cleanEmail,
    nome,
    username: cleanUser,
    profileType,
    date: new Date().toLocaleDateString('pt-BR'),
  });

  setStorageJSON(STORAGE_KEYS.ACCOUNTS_INDEX, filtered.slice(0, 10));
}

export function resolveLoginEmailOrUsername(identifier: string): string {
  const clean = (identifier || '').toLowerCase().trim();
  if (!clean || clean.includes('@')) return clean;

  const accounts = getKnownAccountsFromStorage();
  const match = accounts.find(
    (a) =>
      (a.username && a.username.toLowerCase() === clean) ||
      a.email.split('@')[0].toLowerCase() === clean
  );
  return match ? match.email : clean;
}

export function loadUserRecord(email: string): UserSavedRecord | null {
  if (!email) return null;
  return getStorageJSON<UserSavedRecord | null>(STORAGE_KEYS.userRecord(email), null);
}

export function saveUserRecord(email: string, record: UserSavedRecord): void {
  if (!email) return;
  setStorageJSON(STORAGE_KEYS.userRecord(email), record);
}

export function resetVacanciesState(): JobVacancy[] {
  return INITIAL_VAGAS.map((v) => ({ ...v, jaCandidatou: false }));
}

export function resetBadgesState(): Badge[] {
  return INITIAL_BADGES.map((b) => ({
    ...b,
    dateEarned: undefined,
    score: undefined,
    codeVerificador: undefined,
  }));
}
