import { CourseVideoItem, Track, TrackStep } from '@/types';
import {
  calculateCourseProgress,
  CompletedModulesMap,
  CourseCatalogRef,
  findCanonicalCourse,
  isCourseCompleted,
  QuizResultsMap,
} from '@/domain/courseProgress';

export type TrackStepStatus = 'COMPLETED' | 'NEXT' | 'PENDING';
export type TrackStatusFilter = 'TODAS' | 'EM_ANDAMENTO' | 'CONCLUIDAS' | 'NAO_INICIADAS';

export interface TrackOpportunityRef {
  id: string;
  title: string;
  company: string;
  neighborhood: string;
  area: string;
  contractType: string;
  salary: string;
  recommendedCourseIds: string[];
}

export interface TrackJourneyStep {
  step: TrackStep;
  status: TrackStepStatus;
  isCompleted: boolean;
  isNextRecommended: boolean;
  courseProgressPercentage: number;
  practicalFocus: string;
  expectedDeliverable: string;
  learningOutcomes: string[];
  competencyBadge: string;
  evolutionCriteria: string;
  connectedOpportunitiesCount: number;
  videos: CourseVideoItem[];
}

export interface TrackJourneySummary {
  completedCount: number;
  totalSteps: number;
  percentage: number;
  isCompleted: boolean;
  hasStarted: boolean;
  statusCategory: Exclude<TrackStatusFilter, 'TODAS'>;
  totalHours: number;
  completedHours: number;
  totalVideosCount: number;
  nextStep: TrackJourneyStep | null;
  steps: TrackJourneyStep[];
  passportBadges: string[];
  matchingOpportunities: TrackOpportunityRef[];
}

export interface TrackFilterCriteria {
  activeTab: 'CATALOGO' | 'MINHAS';
  statusFilter: TrackStatusFilter;
  level: string;
  searchQuery: string;
}

export interface TrackWithJourney {
  track: Track;
  journey: TrackJourneySummary;
}

export interface TrackStatusCounts {
  TODAS: number;
  EM_ANDAMENTO: number;
  CONCLUIDAS: number;
  NAO_INICIADAS: number;
}

/**
 * Constrói a jornada passo a passo de uma trilha com progresso, carga horária,
 * selos do Passaporte e conexão com oportunidades reais da RMC.
 */
export function buildTrackJourney(
  track: Track,
  quizResults: QuizResultsMap,
  completedModules: CompletedModulesMap,
  catalog: CourseCatalogRef,
  opportunities: TrackOpportunityRef[] = []
): TrackJourneySummary {
  const resolveAlias = catalog.resolveAlias || ((id: string) => id);

  const orderedSteps: TrackStep[] =
    track.steps && track.steps.length > 0
      ? [...track.steps].sort((a, b) => a.stepNumber - b.stepNumber)
      : (track.courseIds || []).map((courseId, index) => ({
          stepNumber: index + 1,
          courseId,
          title: courseId,
          description: '',
          hours: 0,
        }));

  let foundNext = false;
  let completedCount = 0;
  let completedHours = 0;
  let stepsHoursSum = 0;
  let totalVideosCount = 0;
  let hasAnyModuleProgress = false;
  let nextStep: TrackJourneyStep | null = null;

  const badgeSet = new Set<string>();
  if (track.badgeReward) {
    badgeSet.add(track.badgeReward);
  }

  const canonicalStepIds = new Set<string>();

  const journeySteps: TrackJourneyStep[] = orderedSteps.map((step) => {
    const canonicalCourseId = resolveAlias(step.courseId);
    canonicalStepIds.add(canonicalCourseId);
    canonicalStepIds.add(step.courseId);

    const completed = isCourseCompleted(step.courseId, quizResults, completedModules, catalog);
    const progressInfo = calculateCourseProgress(
      step.courseId,
      completedModules,
      quizResults,
      catalog
    );
    if (progressInfo.completedCount > 0 || (completedModules[step.courseId]?.length || 0) > 0) {
      hasAnyModuleProgress = true;
    }

    const canonicalCourse = findCanonicalCourse(step.courseId, catalog);
    const stepVideos =
      step.videos && step.videos.length > 0
        ? step.videos
        : canonicalCourse?.videos || [];
    totalVideosCount += stepVideos.length;

    const competencyBadge =
      step.badge || canonicalCourse?.badgeName || track.badgeReward;

    if (step.badge) {
      badgeSet.add(step.badge);
    } else if (canonicalCourse?.badgeName) {
      badgeSet.add(canonicalCourse.badgeName);
    }

    const practicalFocus =
      step.practicalScenario ||
      canonicalCourse?.caseStudies?.[0]?.scenario ||
      step.subtitle ||
      step.description;

    const expectedDeliverable =
      step.deliverable ||
      canonicalCourse?.learningObjectives?.[0] ||
      step.description;

    const learningOutcomes = (canonicalCourse?.learningObjectives || []).slice(0, 2);

    const connectedOpportunitiesCount = opportunities.filter((opp) =>
      opp.recommendedCourseIds.some((recId) => {
        const resolvedRec = resolveAlias(recId);
        return (
          recId === step.courseId ||
          resolvedRec === canonicalCourseId ||
          resolvedRec === step.courseId
        );
      })
    ).length;

    const stepHours = step.hours || 0;
    stepsHoursSum += stepHours;

    let status: TrackStepStatus;
    if (completed) {
      status = 'COMPLETED';
      completedCount += 1;
      completedHours += stepHours;
    } else if (!foundNext) {
      status = 'NEXT';
      foundNext = true;
    } else {
      status = 'PENDING';
    }

    const evolutionCriteria = completed
      ? `Etapa concluída e validada no Passaporte com o selo "${competencyBadge}".`
      : status === 'NEXT' && progressInfo.percentage > 0
      ? `Em andamento (${progressInfo.percentage}%) — conclua os módulos e atinja 70% na avaliação para conquistar "${competencyBadge}".`
      : `Conclua os módulos (${stepHours}h) e atinja 70% na avaliação final para liberar "${competencyBadge}".`;

    const journeyStep: TrackJourneyStep = {
      step,
      status,
      isCompleted: completed,
      isNextRecommended: status === 'NEXT',
      courseProgressPercentage: completed ? 100 : progressInfo.percentage,
      practicalFocus,
      expectedDeliverable,
      learningOutcomes,
      competencyBadge,
      evolutionCriteria,
      connectedOpportunitiesCount,
      videos: stepVideos,
    };

    if (status === 'NEXT') {
      nextStep = journeyStep;
    }

    return journeyStep;
  });

  const totalSteps = journeySteps.length || track.coursesCount || 0;
  const percentage = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const totalHours = stepsHoursSum > 0 ? stepsHoursSum : track.hoursTotal || 0;
  const isCompleted = totalSteps > 0 && completedCount === totalSteps;
  const hasStarted = completedCount > 0 || hasAnyModuleProgress;
  const statusCategory: Exclude<TrackStatusFilter, 'TODAS'> = isCompleted
    ? 'CONCLUIDAS'
    : hasStarted
    ? 'EM_ANDAMENTO'
    : 'NAO_INICIADAS';

  const matchingOpportunities = opportunities.filter((opp) =>
    opp.recommendedCourseIds.some((recId) => {
      const resolvedRec = resolveAlias(recId);
      return canonicalStepIds.has(recId) || canonicalStepIds.has(resolvedRec);
    })
  );

  return {
    completedCount,
    totalSteps,
    percentage,
    isCompleted,
    hasStarted,
    statusCategory,
    totalHours,
    completedHours: Math.min(completedHours, totalHours),
    totalVideosCount,
    nextStep,
    steps: journeySteps,
    passportBadges: Array.from(badgeSet),
    matchingOpportunities,
  };
}

/**
 * Conta quantas trilhas pertencem a cada status de progresso.
 */
export function countTracksByStatus(items: TrackWithJourney[]): TrackStatusCounts {
  const counts: TrackStatusCounts = {
    TODAS: items.length,
    EM_ANDAMENTO: 0,
    CONCLUIDAS: 0,
    NAO_INICIADAS: 0,
  };

  items.forEach(({ journey }) => {
    counts[journey.statusCategory] += 1;
  });

  return counts;
}

/**
 * Aplica os filtros da aba de Trilhas (aba ativa, status, nível e busca).
 */
export function filterTracksWithJourneys(
  items: TrackWithJourney[],
  criteria: TrackFilterCriteria
): TrackWithJourney[] {
  const q = criteria.searchQuery.toLowerCase().trim();

  return items.filter(({ track, journey }) => {
    if (criteria.activeTab === 'MINHAS' && !journey.hasStarted) {
      return false;
    }

    if (criteria.statusFilter !== 'TODAS' && journey.statusCategory !== criteria.statusFilter) {
      return false;
    }

    if (criteria.level !== 'TODOS' && track.level !== criteria.level) {
      return false;
    }

    if (!q) return true;

    const matchesText =
      track.name.toLowerCase().includes(q) ||
      track.description.toLowerCase().includes(q) ||
      track.category.toLowerCase().includes(q) ||
      track.badgeReward.toLowerCase().includes(q) ||
      journey.passportBadges.some((b) => b.toLowerCase().includes(q)) ||
      journey.matchingOpportunities.some(
        (opp) =>
          opp.title.toLowerCase().includes(q) ||
          opp.company.toLowerCase().includes(q) ||
          opp.neighborhood.toLowerCase().includes(q)
      ) ||
      journey.steps.some(
        ({ step }) =>
          step.title.toLowerCase().includes(q) || step.description.toLowerCase().includes(q)
      );

    return matchesText;
  });
}
