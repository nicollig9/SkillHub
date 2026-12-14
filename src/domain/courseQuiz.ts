import { QuizQuestion } from '@/types';

export interface QuizGradingResult {
  correctCount: number;
  totalQuestions: number;
  scorePct: number;
  passed: boolean;
  answersArray: number[];
}

/**
 * Corrige as respostas do quiz oficial do curso aplicando o critério de aprovação.
 */
export function gradeCourseQuiz(
  questions: QuizQuestion[],
  userAnswers: Record<number, number>,
  isEquilibrioCourse: boolean
): QuizGradingResult {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      correctCount: 0,
      totalQuestions: 0,
      scorePct: 0,
      passed: false,
      answersArray: [],
    };
  }

  let correctCount = 0;
  questions.forEach((q) => {
    if (userAnswers[q.id] === q.correct) {
      correctCount++;
    }
  });

  const scorePct = Math.round((correctCount / totalQuestions) * 100);
  const passed = isEquilibrioCourse ? correctCount >= 2 : scorePct >= 70;
  const answersArray = questions.map((q) => userAnswers[q.id] ?? 0);

  return {
    correctCount,
    totalQuestions,
    scorePct,
    passed,
    answersArray,
  };
}

/**
 * Formata segundos restantes no padrão MM:SS para o cronômetro de leitura.
 */
export function formatStudyTime(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Regra pura de elegibilidade para liberar a prova/quiz do curso após o tempo mínimo.
 */
export function canUnlockCourseQuiz(
  hasReadingTimer: boolean,
  timeLeftSeconds: number
): boolean {
  if (!hasReadingTimer) return true;
  return timeLeftSeconds <= 0;
}
