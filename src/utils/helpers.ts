import { CareerRole, SkillGapItem, SkillStatus, StudentSkill } from '../types';

export function getSkillStatus(current: number, required: number): SkillStatus {
  if (current <= 25 && required - current >= 40) return 'Missing';
  const ratio = required > 0 ? current / required : 1;
  if (ratio >= 0.9 || current >= required) return 'Good';
  if (ratio >= 0.7) return 'Improving';
  if (current >= 30) return 'Needs work';
  return 'Missing';
}

export function computeSkillGaps(
  studentSkills: StudentSkill[],
  career: CareerRole
): SkillGapItem[] {
  const skillMap = new Map<string, number>();
  for (const s of studentSkills) {
    skillMap.set(s.name.toLowerCase(), s.proficiency);
  }

  return career.requiredSkills.map((req) => {
    const current = skillMap.get(req.name.toLowerCase()) ?? 0;
    const gap = Math.max(0, req.required - current);
    const status = getSkillStatus(current, req.required);

    let recommendedAction = 'Maintain with periodic practice';
    if (status === 'Missing') {
      recommendedAction = `Start ${req.name} fundamentals on your roadmap`;
    } else if (status === 'Needs work') {
      recommendedAction = `Complete guided labs & take the ${req.name} assessment`;
    } else if (status === 'Improving') {
      recommendedAction = `Build a mini-project applying ${req.name}`;
    }

    return {
      skill: req.name,
      category: req.category,
      current,
      required: req.required,
      gap,
      priority: req.priority,
      status,
      recommendedAction,
    };
  });
}

export function computeCareerMatch(
  studentSkills: StudentSkill[],
  career: CareerRole
): number {
  if (career.requiredSkills.length === 0) return 0;
  const gaps = computeSkillGaps(studentSkills, career);
  const totalRequired = gaps.reduce((sum, g) => sum + g.required, 0);
  const totalAchieved = gaps.reduce((sum, g) => sum + Math.min(g.current, g.required), 0);
  if (totalRequired === 0) return 0;
  return Math.round((totalAchieved / totalRequired) * 100);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
