import { Course } from '@/types';

export function extractUniqueSkills(courses: Course[]): string[] {
  const skillsSet = new Set<string>();
  courses.forEach((course) => {
    if (course.learningObjectives && course.learningObjectives.length > 0) {
      course.learningObjectives.forEach((s) => skillsSet.add(s));
    } else {
      skillsSet.add(`Competências práticas em ${course.title}`);
    }
  });
  return Array.from(skillsSet);
}

export function groupCompletedCategories(courses: Course[]): [string, number][] {
  const catMap = new Map<string, number>();
  courses.forEach((c) => {
    const cat = c.category || 'Qualificação Geral';
    catMap.set(cat, (catMap.get(cat) || 0) + 1);
  });
  return Array.from(catMap.entries());
}

export function buildProfessionalAboutText(params: {
  completedCourses: Course[];
  completedCategories: [string, number][];
  totalHours: number;
}): string {
  const { completedCourses, completedCategories, totalHours } = params;
  const totalCursosConcluidos = completedCourses.length;

  const categoriesText =
    completedCategories.length > 0
      ? completedCategories
          .map(([cat]) => cat)
          .slice(0, 3)
          .join(', ')
      : 'Administração, Tecnologia e Desenvolvimento Pessoal';

  const coursesNames =
    completedCourses.length > 0
      ? completedCourses
          .map((c) => c.title)
          .slice(0, 3)
          .join('; ')
      : 'Formações preparatórias para o mercado corporativo';

  return `Jovem talento em desenvolvimento profissional com foco em ${categoriesText}, qualificado pela plataforma SkillHub — Polo Curitiba & RMC. Possuo ${totalCursosConcluidos} certificações práticas concluídas com ${totalHours}h de carga horária oficial em ${coursesNames}, alinhadas às diretrizes da Lei da Aprendizagem (Lei nº 10.097/00) e Estágio (Lei nº 11.788/08). Competências desenvolvidas em comunicação assertiva, resolução de problemas, ética e ferramentas digitais. Disponível para oportunidades profissionais em Curitiba e Região Metropolitana.`;
}

export function formatCourseResumeLine(
  courseTitle: string,
  hours: number,
  validationCode: string
): string {
  return `Certificação em ${courseTitle} (${hours}h) — SkillHub | Validação: ${validationCode}`;
}
