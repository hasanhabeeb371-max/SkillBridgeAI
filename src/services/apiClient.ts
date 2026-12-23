import { SAMPLE_RESUME } from '../data/mockData';
import { ResumeData } from '../types';
import { formatFileSize } from '../utils/helpers';

/**
 * Service layer prepared for future Java Spring Boot + Python AI integration.
 * Replace the mock implementations below with fetch/axios calls to:
 *   - POST /api/auth/login
 *   - POST /api/auth/register
 *   - POST /api/resume/analyze (Python AI microservice)
 *   - GET  /api/careers
 *   - GET  /api/roadmap/:careerId
 *   - POST /api/assessments/:id/submit
 */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  mockMode: true,
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockLogin(email: string, _password: string): Promise<{ ok: true; email: string }> {
  await delay(650);
  return { ok: true, email };
}

export async function mockRegister(fullName: string, email: string): Promise<{ ok: true; fullName: string; email: string }> {
  await delay(750);
  return { ok: true, fullName, email };
}

export async function mockAnalyzeResume(file: File): Promise<ResumeData> {
  await delay(1400);
  const ext = file.name.toLowerCase().endsWith('.docx') ? 'DOCX' : 'PDF';
  return {
    ...SAMPLE_RESUME,
    fileName: file.name,
    fileSize: formatFileSize(file.size || 245000),
    fileType: ext,
    uploadedAt: 'Just now',
  };
}
