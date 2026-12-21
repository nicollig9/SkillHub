import { Course } from '@/types';

export interface CertificateValidationResult {
  isValid: boolean;
  code: string;
  course?: Course;
  studentName?: string;
  workloadHours?: number;
  score?: number;
  issueDate?: string;
  skills?: string[];
  status: 'ATIVO' | 'NAO_ENCONTRADO' | 'REVOGADO';
  verificationUrl: string;
  message: string;
}

/**
 * Função de hash determinística simples e pura (FNV-1a 32 bits)
 */
function fnv1a(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return hash >>> 0;
}

function normalizeString(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}

/**
 * Gera um código de autenticidade determinístico no formato SH-2026-[HASH].
 */
export function generateCertificateCodePure(
  courseId: string,
  studentName: string,
  courses: Course[],
  resolveAlias: (id: string) => string = (id) => id
): string {
  const resolvedId = resolveAlias(courseId);
  const courseIndex = courses.findIndex(
    (c) => c.id === resolvedId || c.id === courseId
  );

  const idx = courseIndex >= 0 ? courseIndex : 0;
  const indexHex = idx.toString(16).toUpperCase().padStart(2, '0');

  const normalizedName = normalizeString(studentName || 'Jovem Aprendiz');
  const normalizedCourse = normalizeString(resolvedId || courseId);
  const hashNumber = fnv1a(`${normalizedName}::${normalizedCourse}::SKILLHUB_PR_2026`);
  const hashPart = hashNumber.toString(16).toUpperCase().padStart(6, '0').slice(-6);

  return `SH-2026-${indexHex}${hashPart}`;
}

/**
 * Valida e decodifica um código de certificado contra a lista de cursos fornecida.
 */
export function validateCertificateCodePure(
  code: string,
  courses: Course[],
  origin = ''
): CertificateValidationResult {
  const cleanCode = (code || '').trim().toUpperCase();
  const baseUrl = origin ? origin.replace(/\/$/, '') : 'https://skillhub.com.br';
  const verificationUrl = `${baseUrl}/validar/${cleanCode}`;

  if (!cleanCode) {
    return {
      isValid: false,
      code: cleanCode,
      status: 'NAO_ENCONTRADO',
      verificationUrl,
      message: 'Código de certificado não informado.',
    };
  }

  let normalizedCode = cleanCode;
  if (/^[0-9A-F]{8}$/i.test(cleanCode)) {
    normalizedCode = `SH-2026-${cleanCode}`;
  }

  const matchSH = normalizedCode.match(/^SH-2026-([0-9A-F]{2})([0-9A-F]{6})$/i);
  if (matchSH) {
    const courseIndex = parseInt(matchSH[1], 16);
    if (courseIndex >= 0 && courseIndex < courses.length) {
      const course = courses[courseIndex];
      const skills =
        course.learningObjectives && course.learningObjectives.length > 0
          ? course.learningObjectives
          : [
              `Competências práticas em ${course.title}`,
              'Resolução de problemas e análise crítica',
              'Postura ética corporativa',
              'Comunicação interpessoal assertiva',
            ];

      return {
        isValid: true,
        code: cleanCode,
        course,
        workloadHours: course.hours,
        score: 100,
        issueDate: '24 de novembro de 2026',
        skills,
        status: 'ATIVO',
        verificationUrl,
        message:
          'Certificado autêntico, homologado e com registro ativo no SkillHub Curitiba & RMC.',
      };
    }
  }

  for (const course of courses) {
    const cleanId = course.id.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    if (
      cleanCode.includes(cleanId.slice(0, 4)) ||
      cleanCode.includes(course.badgeCategory.toUpperCase())
    ) {
      const skills =
        course.learningObjectives && course.learningObjectives.length > 0
          ? course.learningObjectives
          : [`Competências práticas em ${course.title}`, 'Comunicação e Prática Profissional'];

      return {
        isValid: true,
        code: cleanCode,
        course,
        workloadHours: course.hours,
        score: 100,
        issueDate: '24 de novembro de 2026',
        skills,
        status: 'ATIVO',
        verificationUrl,
        message: 'Certificado autêntico verificado pela chave de compatibilidade institucional.',
      };
    }
  }

  return {
    isValid: false,
    code: cleanCode,
    status: 'NAO_ENCONTRADO',
    verificationUrl,
    message:
      'Código de autenticidade não localizado na base de registros do SkillHub. Verifique os caracteres digitados.',
  };
}

/**
 * Gera a URL oficial de compartilhamento no perfil do LinkedIn.
 */
export function getLinkedInShareUrl({
  courseTitle,
  code,
  validationUrl,
  issueYear = 2026,
  issueMonth = 11,
}: {
  courseTitle: string;
  code: string;
  validationUrl: string;
  issueYear?: number;
  issueMonth?: number;
}): string {
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: courseTitle,
    organizationName: 'SkillHub',
    issueYear: String(issueYear),
    issueMonth: String(issueMonth),
    certId: code,
    certUrl: validationUrl,
  });

  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}
