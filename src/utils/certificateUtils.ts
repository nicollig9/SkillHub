import { COURSES, resolveCourseAlias } from '@/data/coursesData';
import {
  CertificateValidationResult,
  generateCertificateCodePure,
  getLinkedInShareUrl,
  validateCertificateCodePure,
} from '@/domain/certificate';
import { generateQrCodeDataUrl } from '@/infrastructure/qrCode';

export type { CertificateValidationResult };
export { getLinkedInShareUrl, generateQrCodeDataUrl };

export function generateCertificateCode(courseId: string, studentName: string): string {
  return generateCertificateCodePure(courseId, studentName, COURSES, resolveCourseAlias);
}

export function validateCertificateCode(
  code: string,
  origin = ''
): CertificateValidationResult {
  return validateCertificateCodePure(code, COURSES, origin);
}
