import { Course, Track, UserCourseItem } from '@/types';

export interface QuizResultEntry {
  score: number;
  passed: boolean;
  answers: number[];
  date: string;
}

export type CompletedModulesMap = Record<string, string[]>;
export type QuizResultsMap = Record<string, QuizResultEntry>;
export type CompletedSectionsMap = Record<string, number[]>;

export interface CourseCatalogRef {
  courses: Course[];
  resolveAlias?: (id: string) => string;
}

const EMPTY_CATALOG: CourseCatalogRef = {
  courses: [],
  resolveAlias: (id: string) => id,
};

export interface CourseProgressInfo {
  completedCount: number;
  totalModules: number;
  percentage: number;
  isCompleted: boolean;
}

export interface ModuleSectionProgressInfo {
  doneSectionsCount: number;
  totalSections: number;
  percentage: number;
}

export interface TrackProgressInfo {
  completed: number;
  total: number;
  percentage: number;
  isCompleted: boolean;
}

/**
 * Encontra o curso canônico pelo ID ou alias usando o catálogo fornecido.
 */
export function findCanonicalCourse(
  courseId: string,
  catalog: CourseCatalogRef = EMPTY_CATALOG
): Course | undefined {
  if (!courseId) return undefined;
  const resolveAlias = catalog.resolveAlias || ((id: string) => id);
  const resolvedId = resolveAlias(courseId);
  return catalog.courses.find((c) => c.id === resolvedId || c.id === courseId);
}

/**
 * Retorna os IDs únicos de módulos concluídos para um curso (considerando ID bruto e alias).
 */
export function getCourseCompletedModuleIds(
  courseId: string,
  completedModules: CompletedModulesMap,
  catalog: CourseCatalogRef = EMPTY_CATALOG
): string[] {
  if (!courseId) return [];
  const resolveAlias = catalog.resolveAlias || ((id: string) => id);
  const resolvedId = resolveAlias(courseId);
  const course = findCanonicalCourse(courseId, catalog);
  const canonicalId = course?.id || resolvedId;

  return Array.from(
    new Set([
      ...(completedModules[canonicalId] || []),
      ...(completedModules[resolvedId] || []),
      ...(completedModules[courseId] || []),
    ])
  );
}

/**
 * Verifica se um curso foi efetivamente concluído:
 * - Aprovado no quiz oficial (passed === true), OU
 * - Todos os módulos reais do curso foram concluídos.
 */
export function isCourseCompleted(
  courseId: string,
  quizResults: QuizResultsMap,
  completedModules: CompletedModulesMap,
  catalog: CourseCatalogRef = EMPTY_CATALOG
): boolean {
  if (!courseId) return false;
  const resolveAlias = catalog.resolveAlias || ((id: string) => id);
  const resolvedId = resolveAlias(courseId);
  const course = findCanonicalCourse(courseId, catalog);
  const canonicalId = course?.id || resolvedId;

  const passedQuiz = Boolean(
    quizResults[canonicalId]?.passed ||
      quizResults[resolvedId]?.passed ||
      quizResults[courseId]?.passed
  );

  if (passedQuiz) return true;

  if (!course || course.modules.length === 0) return false;

  const doneModuleIds = getCourseCompletedModuleIds(courseId, completedModules, catalog);
  return course.modules.every((mod) => doneModuleIds.includes(mod.id));
}

/**
 * Calcula o progresso percentual real de um curso com base no total de módulos do curso.
 */
export function calculateCourseProgress(
  courseId: string,
  completedModules: CompletedModulesMap,
  quizResults: QuizResultsMap,
  catalog: CourseCatalogRef = EMPTY_CATALOG
): CourseProgressInfo {
  const course = findCanonicalCourse(courseId, catalog);
  const totalModules = Math.max(course?.modules?.length || 0, 1);
  const doneIds = getCourseCompletedModuleIds(courseId, completedModules, catalog);
  const validDoneCount = course
    ? course.modules.filter((m) => doneIds.includes(m.id)).length
    : doneIds.length;

  const completed = isCourseCompleted(courseId, quizResults, completedModules, catalog);
  const percentage = completed
    ? 100
    : Math.min(99, Math.round((validDoneCount / totalModules) * 100));

  return {
    completedCount: completed ? totalModules : validDoneCount,
    totalModules,
    percentage,
    isCompleted: completed,
  };
}

/**
 * Calcula o progresso real das seções de um módulo específico.
 * Sem seções concluídas e sem módulo concluído -> 0% real.
 */
export function calculateModuleSectionProgress(
  courseId: string,
  moduleId: string,
  totalSectionsRaw: number,
  isModuleDone: boolean,
  completedSections: CompletedSectionsMap
): ModuleSectionProgressInfo {
  const totalSections = Math.max(totalSectionsRaw || 0, 1);

  if (isModuleDone) {
    return {
      doneSectionsCount: totalSections,
      totalSections,
      percentage: 100,
    };
  }

  const key = `${courseId}_${moduleId}`;
  const doneIndices = completedSections[key] || completedSections[moduleId] || [];
  const uniqueValidCount = Math.min(
    Array.from(new Set(doneIndices)).filter((idx) => idx >= 0 && idx < totalSections).length,
    totalSections
  );

  return {
    doneSectionsCount: uniqueValidCount,
    totalSections,
    percentage: Math.round((uniqueValidCount / totalSections) * 100),
  };
}

/**
 * Calcula o progresso real de uma trilha com base nos cursos efetivamente concluídos.
 */
export function calculateTrackProgress(
  track: Track,
  quizResults: QuizResultsMap,
  completedModules: CompletedModulesMap,
  catalog: CourseCatalogRef = EMPTY_CATALOG
): TrackProgressInfo {
  const stepCourseIds = track.steps?.length
    ? track.steps.map((s) => s.courseId)
    : track.courseIds || [];

  const total = stepCourseIds.length || track.coursesCount || 0;
  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0, isCompleted: false };
  }

  const completed = stepCourseIds.filter((id) =>
    isCourseCompleted(id, quizResults, completedModules, catalog)
  ).length;
  const percentage = Math.round((completed / total) * 100);

  return {
    completed,
    total,
    percentage,
    isCompleted: percentage === 100 && completed > 0,
  };
}

/**
 * Retorna a lista única e canônica de cursos concluídos pelo usuário.
 */
export function getCompletedCourses(
  quizResults: QuizResultsMap,
  cursosInscritos: UserCourseItem[],
  completedModules: CompletedModulesMap = {},
  catalog: CourseCatalogRef = EMPTY_CATALOG
): Course[] {
  const resolveAlias = catalog.resolveAlias || ((id: string) => id);
  const passedFromQuiz = Object.keys(quizResults || {}).filter((id) => quizResults[id]?.passed);
  const passedFromInscritos = (cursosInscritos || [])
    .filter((c) => c.status === 'concluido' || c.progress === 100)
    .map((c) => c.courseId);
  const completedFromModules = Object.keys(completedModules || {}).filter((id) =>
    isCourseCompleted(id, quizResults, completedModules, catalog)
  );

  const allPassedRawIds = Array.from(
    new Set([...passedFromQuiz, ...passedFromInscritos, ...completedFromModules])
  );
  const resolvedSet = new Set<string>();

  allPassedRawIds.forEach((rawId) => {
    resolvedSet.add(resolveAlias(rawId));
    resolvedSet.add(rawId);
  });

  const seenIds = new Set<string>();
  const list: Course[] = [];

  catalog.courses.forEach((course) => {
    if (resolvedSet.has(course.id) && !seenIds.has(course.id)) {
      seenIds.add(course.id);
      list.push(course);
    }
  });

  return list;
}
