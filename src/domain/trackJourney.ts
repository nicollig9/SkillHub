import { Track, TrackStep } from '@/types';
import {
  calculateCourseProgress,
  CompletedModulesMap,
  CourseCatalogRef,
  isCourseCompleted,
  QuizResultsMap,
} from '@/domain/courseProgress';

export type TrackStepStatus = 'COMPLETED' | 'NEXT' | 'PENDING';

export interface TrackJourneyStep {
  step: TrackStep;
  status: TrackStepStatus;
  isCompleted: boolean;
  isNextRecommended: boolean;
  courseProgressPercentage: number;
}

export interface TrackJourneySummary {
  completedCount: number;
  totalSteps: number;
  percentage: number;
  isCompleted: boolean;
  totalHours: number;
  completedHours: number;
  nextStep: TrackJourneyStep | null;
  steps: TrackJourneyStep[];
}

/**
 * Constrói a jornada passo a passo de uma trilha com progresso, carga horária
 * e identificação determinística da próxima etapa recomendada.
 */
export function buildTrackJourney(
  track: Track,
  quizResults: QuizResultsMap,
  completedModules: CompletedModulesMap,
  catalog: CourseCatalogRef
): TrackJourneySummary {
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
  let nextStep: TrackJourneyStep | null = null;

  const journeySteps: TrackJourneyStep[] = orderedSteps.map((step) => {
    const completed = isCourseCompleted(step.courseId, quizResults, completedModules, catalog);
    const progressInfo = calculateCourseProgress(
      step.courseId,
      completedModules,
      quizResults,
      catalog
    );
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

    const journeyStep: TrackJourneyStep = {
      step,
      status,
      isCompleted: completed,
      isNextRecommended: status === 'NEXT',
      courseProgressPercentage: completed ? 100 : progressInfo.percentage,
    };

    if (status === 'NEXT') {
      nextStep = journeyStep;
    }

    return journeyStep;
  });

  const totalSteps = journeySteps.length || track.coursesCount || 0;
  const percentage = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const totalHours = stepsHoursSum > 0 ? stepsHoursSum : track.hoursTotal || 0;

  return {
    completedCount,
    totalSteps,
    percentage,
    isCompleted: totalSteps > 0 && completedCount === totalSteps,
    totalHours,
    completedHours: Math.min(completedHours, totalHours),
    nextStep,
    steps: journeySteps,
  };
}
