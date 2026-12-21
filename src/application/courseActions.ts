import { Badge, GuardrailLog, Student } from '@/types';
import {
  CompletedModulesMap,
  findCanonicalCourse,
  QuizResultsMap,
} from '@/domain/courseProgress';
import { COURSE_CATALOG_REF } from '@/application/courseCatalogAdapter';

export interface CourseEvaluationOutcome {
  found: boolean;
  passed: boolean;
  completedModules: CompletedModulesMap;
  quizResults: QuizResultsMap;
  badges: Badge[];
  student: Student;
  guardrailLog?: GuardrailLog;
  toast?: {
    title: string;
    message: string;
    type: 'success' | 'warning';
  };
}

/**
 * Caso de uso: avaliar quiz de um curso, respeitando o guardrail de nota mínima >= 70%.
 */
export function evaluateCourseQuizUseCase(params: {
  courseId: string;
  scorePercentage: number;
  userAnswers: number[];
  student: Student;
  badges: Badge[];
  completedModules: CompletedModulesMap;
  quizResults: QuizResultsMap;
}): CourseEvaluationOutcome {
  const {
    courseId,
    scorePercentage,
    userAnswers,
    student,
    badges,
    completedModules,
    quizResults,
  } = params;

  const resolveCourseAlias = COURSE_CATALOG_REF.resolveAlias || ((id: string) => id);
  const resolvedId = resolveCourseAlias(courseId);
  const course = findCanonicalCourse(courseId, COURSE_CATALOG_REF);
  if (!course) {
    return {
      found: false,
      passed: false,
      completedModules,
      quizResults,
      badges,
      student,
    };
  }

  const canonicalId = course.id;
  const passed = scorePercentage >= 70;
  const now = new Date().toLocaleDateString('pt-BR');
  const quizEntry = {
    score: scorePercentage,
    passed,
    answers: userAnswers,
    date: now,
  };

  const nextQuizResults: QuizResultsMap = {
    ...quizResults,
    [canonicalId]: quizEntry,
    [courseId]: quizEntry,
    [resolvedId]: quizEntry,
  };

  if (!passed) {
    const blockedLog: GuardrailLog = {
      id: 'glog-' + Date.now(),
      timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
      type: 'BADGE_INTEGRITY',
      status: 'BLOCKED',
      details: `Emissão de Badge para o curso "${course.title}" BLOQUEADA. Nota obtida (${scorePercentage}%) foi inferior ao corte de 70%.`,
      source: 'Guardrail de Gamificação & Certificação',
    };

    return {
      found: true,
      passed: false,
      completedModules,
      quizResults: nextQuizResults,
      badges,
      student,
      guardrailLog: blockedLog,
      toast: {
        title: 'Nota Insuficiente para Badge',
        message: `Você obteve ${scorePercentage}%. A nota mínima de corte é 70%. Revise os módulos e tente novamente!`,
        type: 'warning',
      },
    };
  }

  const allModuleIds = course.modules.map((m) => m.id);
  const nextCompletedModules: CompletedModulesMap = {
    ...completedModules,
    [canonicalId]: allModuleIds,
    [courseId]: allModuleIds,
    [resolvedId]: allModuleIds,
  };

  const badgeCode = `SKILL-PR-2026-${Math.floor(1000 + Math.random() * 9000)}Z`;
  const nextBadges = badges.map((b) =>
    b.title.toLowerCase().includes(course.badgeName.toLowerCase()) ||
    b.id.includes(course.badgeCategory.toLowerCase())
      ? { ...b, dateEarned: now, score: scorePercentage, codeVerificador: badgeCode }
      : b
  );

  const alreadyHasBadge = student.badgesEarned.some((b) =>
    b.badgeId.includes(course.badgeCategory.toLowerCase())
  );
  const nextStudent: Student = alreadyHasBadge
    ? student
    : {
        ...student,
        badgesEarned: [
          ...student.badgesEarned,
          {
            badgeId: 'badge-' + course.badgeCategory.toLowerCase(),
            date: now,
            score: scorePercentage,
            code: badgeCode,
          },
        ],
      };

  const allowedLog: GuardrailLog = {
    id: 'glog-' + Date.now(),
    timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
    type: 'BADGE_INTEGRITY',
    status: 'ALLOWED',
    details: `Badge "${course.badgeName}" emitida com sucesso para o Aluno ${student.nome}. Nota: ${scorePercentage}% (Critério mínimo atendido: >= 70%).`,
    source: 'Serviço de Gamificação (Next.js Back-End)',
  };

  return {
    found: true,
    passed: true,
    completedModules: nextCompletedModules,
    quizResults: nextQuizResults,
    badges: nextBadges,
    student: nextStudent,
    guardrailLog: allowedLog,
    toast: {
      title: '🎉 Parabéns! Badge Conquistada!',
      message: `Você atingiu ${scorePercentage}% e recebeu o selo oficial: ${course.badgeName}`,
      type: 'success',
    },
  };
}

/**
 * Caso de uso: concluir curso integralmente e resgatar badge oficial.
 */
export function claimCourseCompletionUseCase(params: {
  courseId: string;
  student: Student;
  badges: Badge[];
  completedModules: CompletedModulesMap;
  quizResults: QuizResultsMap;
}): CourseEvaluationOutcome {
  const { courseId, student, badges, completedModules, quizResults } = params;
  const resolveCourseAlias = COURSE_CATALOG_REF.resolveAlias || ((id: string) => id);
  const resolvedId = resolveCourseAlias(courseId);
  const course = findCanonicalCourse(courseId, COURSE_CATALOG_REF);
  if (!course) {
    return {
      found: false,
      passed: false,
      completedModules,
      quizResults,
      badges,
      student,
    };
  }

  const allModuleIds = course.modules.map((m) => m.id);
  const now = new Date().toLocaleDateString('pt-BR');
  const badgeCode = `SKILL-PR-2026-${Math.floor(1000 + Math.random() * 9000)}Z`;

  const nextCompletedModules: CompletedModulesMap = {
    ...completedModules,
    [course.id]: allModuleIds,
    [courseId]: allModuleIds,
    [resolvedId]: allModuleIds,
  };

  const quizEntry = {
    score: 100,
    passed: true,
    answers: course.quiz.map((q) => q.correct),
    date: now,
  };

  const nextQuizResults: QuizResultsMap = {
    ...quizResults,
    [course.id]: quizEntry,
    [courseId]: quizEntry,
    [resolvedId]: quizEntry,
  };

  const nextBadges = badges.map((b) =>
    b.title.toLowerCase().includes(course.badgeName.toLowerCase()) ||
    b.id.includes(course.badgeCategory.toLowerCase()) ||
    b.title.toLowerCase().includes(course.title.toLowerCase())
      ? { ...b, dateEarned: now, score: 100, codeVerificador: badgeCode }
      : b
  );

  const alreadyHasBadge = student.badgesEarned.some(
    (b) =>
      b.badgeId === `badge-${course.badgeCategory.toLowerCase()}` ||
      b.badgeId.includes(course.id)
  );
  const nextStudent: Student = alreadyHasBadge
    ? student
    : {
        ...student,
        badgesEarned: [
          ...student.badgesEarned,
          {
            badgeId: `badge-${course.badgeCategory.toLowerCase()}`,
            date: now,
            score: 100,
            code: badgeCode,
          },
        ],
      };

  const newLog: GuardrailLog = {
    id: 'glog-' + Date.now(),
    timestamp: `${now} ${new Date().toLocaleTimeString('pt-BR')}`,
    type: 'BADGE_INTEGRITY',
    status: 'ALLOWED',
    details: `Curso "${course.title}" concluído com 100%. Badge "${course.badgeName}" resgatada e validada.`,
    source: 'Módulo de Visualização de Curso & Gamificação',
  };

  return {
    found: true,
    passed: true,
    completedModules: nextCompletedModules,
    quizResults: nextQuizResults,
    badges: nextBadges,
    student: nextStudent,
    guardrailLog: newLog,
    toast: {
      title: '🎉 Parabéns! Curso Concluído!',
      message: `Você concluiu "${course.title}" e resgatou sua Badge Oficial: "${course.badgeName}"!`,
      type: 'success',
    },
  };
}
