import { Badge, Student } from '@/types';
import {
  calculateCourseProgress,
  CompletedModulesMap,
  CourseCatalogRef,
  findCanonicalCourse,
  isCourseCompleted,
  QuizResultsMap,
} from '@/domain/courseProgress';

export interface BadgeRequirementRule {
  requiredCourseIds: string[];
  minQuizScore: number;
}

export interface BadgeEligibilityStatus {
  badge: Badge;
  isUnlocked: boolean;
  progressPercentage: number;
  completedCoursesCount: number;
  requiredCoursesCount: number;
  requiredCourseId: string;
  requiredCourseTitle: string;
  requirementDescription: string;
  earnedScore?: number;
  earnedDate?: string;
  verificationCode?: string;
}

export const BADGE_ELIGIBILITY_RULES: Record<string, BadgeRequirementRule> = {
  'badge-direitos-legislação': {
    requiredCourseIds: ['curso-jovem-aprendiz-avancado'],
    minQuizScore: 70,
  },
  'badge-curriculo-campeao': {
    requiredCourseIds: ['curso-preparacao-entrevistas-processos-seletivos'],
    minQuizScore: 70,
  },
  'badge-financas': {
    requiredCourseIds: ['orcamento-primeiro-salario'],
    minQuizScore: 70,
  },
  'badge-inteligencia-emocional': {
    requiredCourseIds: ['curso-inteligencia-emocional-trabalho'],
    minQuizScore: 70,
  },
  'badge-office-tools': {
    requiredCourseIds: ['excel-avancado'],
    minQuizScore: 70,
  },
};

function findQuizEntryForCourse(
  courseId: string,
  quizResults: QuizResultsMap,
  catalog: CourseCatalogRef
) {
  const resolveAlias = catalog.resolveAlias || ((id: string) => id);
  const resolvedId = resolveAlias(courseId);
  const canonical = findCanonicalCourse(courseId, catalog);
  const canonicalId = canonical?.id || resolvedId;

  return (
    quizResults[canonicalId] ||
    quizResults[resolvedId] ||
    quizResults[courseId]
  );
}

/**
 * Avalia no domínio puro se um selo oficial cumpriu todos os requisitos
 * de conclusão e aproveitamento mínimo para ser desbloqueado.
 */
export function evaluateBadgeEligibility(
  badge: Badge,
  params: {
    student: Student;
    quizResults: QuizResultsMap;
    completedModules: CompletedModulesMap;
    catalog: CourseCatalogRef;
  }
): BadgeEligibilityStatus {
  const { student, quizResults, completedModules, catalog } = params;
  const rule = BADGE_ELIGIBILITY_RULES[badge.id];

  const fallbackCourse = catalog.courses.find(
    (c) =>
      c.badgeName.toLowerCase() === badge.title.toLowerCase() ||
      `badge-${c.badgeCategory.toLowerCase()}` === badge.id.toLowerCase()
  );

  const requiredCourseIds =
    rule?.requiredCourseIds || (fallbackCourse ? [fallbackCourse.id] : []);
  const minQuizScore = rule?.minQuizScore ?? 70;

  if (requiredCourseIds.length === 0) {
    return {
      badge,
      isUnlocked: false,
      progressPercentage: 0,
      completedCoursesCount: 0,
      requiredCoursesCount: 1,
      requiredCourseId: '',
      requiredCourseTitle: badge.title,
      requirementDescription: `Conclua a formação vinculada ao selo "${badge.title}" com nota mínima de ${minQuizScore}%.`,
    };
  }

  let completedCoursesCount = 0;
  let progressSum = 0;
  let firstIncompleteCourseId = requiredCourseIds[0];
  let firstIncompleteCourseTitle =
    findCanonicalCourse(requiredCourseIds[0], catalog)?.title || badge.title;
  let foundIncomplete = false;
  let bestScore: number | undefined;
  let latestDate: string | undefined;

  requiredCourseIds.forEach((reqId) => {
    const course = findCanonicalCourse(reqId, catalog);
    const quizEntry = findQuizEntryForCourse(reqId, quizResults, catalog);
    const courseCompleted = isCourseCompleted(
      reqId,
      quizResults,
      completedModules,
      catalog
    );
    const meetsQuizScore = !quizEntry || (quizEntry.passed && quizEntry.score >= minQuizScore);
    const reqMet = courseCompleted && meetsQuizScore;

    const progress = calculateCourseProgress(
      reqId,
      completedModules,
      quizResults,
      catalog
    );

    if (reqMet) {
      completedCoursesCount += 1;
      progressSum += 100;
      if (quizEntry) {
        bestScore = bestScore !== undefined ? Math.max(bestScore, quizEntry.score) : quizEntry.score;
        latestDate = quizEntry.date || latestDate;
      }
    } else {
      progressSum += progress.percentage;
      if (!foundIncomplete) {
        foundIncomplete = true;
        firstIncompleteCourseId = course?.id || reqId;
        firstIncompleteCourseTitle = course?.title || badge.title;
      }
    }
  });

  const requiredCoursesCount = requiredCourseIds.length;
  const isUnlocked = completedCoursesCount === requiredCoursesCount;
  const progressPercentage = Math.round(progressSum / requiredCoursesCount);

  const earnedRecord = isUnlocked
    ? student.badgesEarned.find(
        (b) =>
          b.badgeId === badge.id ||
          requiredCourseIds.some(
            (reqId) => b.badgeId === reqId || b.badgeId.includes(reqId)
          )
      )
    : undefined;

  const primaryCourseTitle =
    findCanonicalCourse(requiredCourseIds[0], catalog)?.title || badge.title;

  const requirementDescription = isUnlocked
    ? `Requisito concluído: "${primaryCourseTitle}" aprovado com sucesso.`
    : `Conclua o curso "${firstIncompleteCourseTitle}" e obtenha nota mínima de ${minQuizScore}% na avaliação.`;

  return {
    badge,
    isUnlocked,
    progressPercentage: isUnlocked ? 100 : progressPercentage,
    completedCoursesCount,
    requiredCoursesCount,
    requiredCourseId: firstIncompleteCourseId,
    requiredCourseTitle: firstIncompleteCourseTitle,
    requirementDescription,
    earnedScore: isUnlocked ? (earnedRecord?.score ?? bestScore ?? badge.score ?? 100) : undefined,
    earnedDate: isUnlocked ? (earnedRecord?.date ?? latestDate ?? badge.dateEarned) : undefined,
    verificationCode: isUnlocked
      ? (earnedRecord?.code || badge.codeVerificador || `SKILL-PR-2026-${badge.id.slice(-4).toUpperCase()}`)
      : undefined,
  };
}

/**
 * Avalia toda a carteira de selos oficiais preservando a ordem do catálogo.
 */
export function evaluateWalletBadges(
  badges: Badge[],
  params: {
    student: Student;
    quizResults: QuizResultsMap;
    completedModules: CompletedModulesMap;
    catalog: CourseCatalogRef;
  }
): BadgeEligibilityStatus[] {
  return badges.map((badge) => evaluateBadgeEligibility(badge, params));
}
