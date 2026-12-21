import {
  COURSES,
  CURSO_ANALISE_DADOS_POWER_BI,
  CURSO_EQUILIBRIO_EMOCIONAL,
  CURSO_EXCEL_AVANCADO_ANALISE_DADOS,
  resolveCourseAlias,
} from '@/data/coursesData';
import { CourseCatalogRef } from '@/domain/courseProgress';
import { CourseVideoCatalogInput } from '@/domain/courseVideoConfig';

export const COURSE_CATALOG_REF: CourseCatalogRef = {
  courses: COURSES,
  resolveAlias: resolveCourseAlias,
};

export const COURSE_VIDEO_CATALOG_INPUT: CourseVideoCatalogInput = {
  courses: COURSES,
  fallbackCourses: {
    equilibrio: CURSO_EQUILIBRIO_EMOCIONAL,
    excelAvancado: CURSO_EXCEL_AVANCADO_ANALISE_DADOS,
    powerBi: CURSO_ANALISE_DADOS_POWER_BI,
  },
};
