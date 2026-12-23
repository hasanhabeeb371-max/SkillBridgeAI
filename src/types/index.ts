export type ThemeMode = 'dark' | 'light';

export type SkillStatus = 'Good' | 'Improving' | 'Needs work' | 'Missing';

export type MilestoneStatus = 'completed' | 'in_progress' | 'upcoming';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CareerDomain =
  | 'Full Stack Development'
  | 'Software Engineering'
  | 'AI and Machine Learning'
  | 'Data Science'
  | 'Cloud Computing'
  | 'Cybersecurity'
  | 'DevOps and MLOps';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  avatarInitials: string;
  avatarAccent: string;
  college: string;
  degree: string;
  course: string;
  graduationYear: string;
  cgpa: string;
  bio: string;
  experienceLevel: ExperienceLevel;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  learningGoals: string[];
  weeklyHoursGoal: number;
  onboardingCompleted: boolean;
}

export interface StudentSkill {
  id: string;
  name: string;
  category: string;
  proficiency: number; // 0 - 100
  lastUpdated: string;
}

export interface CareerRequiredSkill {
  name: string;
  category: string;
  required: number; // 0 - 100
  priority: 'Critical' | 'High' | 'Medium';
}

export interface CareerRole {
  id: string;
  title: string;
  domain: CareerDomain;
  shortDescription: string;
  description: string;
  avgSalary: string;
  demandLevel: 'Very High' | 'High' | 'Growing';
  openRolesCount: string;
  timeToReady: string;
  requiredSkills: CareerRequiredSkill[];
  responsibilities: string[];
  sampleCompanies: string[];
}

export interface SkillGapItem {
  skill: string;
  category: string;
  current: number;
  required: number;
  gap: number;
  priority: 'Critical' | 'High' | 'Medium';
  status: SkillStatus;
  recommendedAction: string;
}

export interface RoadmapResource {
  id: string;
  title: string;
  provider: string;
  type: 'Course' | 'Docs' | 'Project' | 'Practice';
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  url: string;
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  skill: string;
  phase: string;
  duration: string;
  description: string;
  status: MilestoneStatus;
  topics: string[];
  resources: RoadmapResource[];
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Assessment {
  id: string;
  title: string;
  category: string;
  skill: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  description: string;
  questions: AssessmentQuestion[];
}

export interface AssessmentResult {
  id: string;
  assessmentId: string;
  assessmentTitle: string;
  category: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  timeTakenSeconds: number;
  completedAt: string;
  answers: Record<string, number>;
}

export interface ResumeData {
  fileName: string;
  fileSize: string;
  fileType: 'PDF' | 'DOCX';
  uploadedAt: string;
  completeness: number;
  atsScore: number;
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    links: string[];
  };
  education: {
    institution: string;
    degree: string;
    year: string;
    gpa: string;
  }[];
  technicalSkills: string[];
  softSkills: string[];
  projects: {
    name: string;
    techStack: string[];
    summary: string;
  }[];
  experience: {
    role: string;
    company: string;
    duration: string;
    highlights: string[];
  }[];
  suggestions: string[];
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'milestone' | 'assessment' | 'resume' | 'career' | 'skill';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface AppSettings {
  theme: ThemeMode;
  emailNotifications: boolean;
  weeklyDigest: boolean;
  assessmentReminders: boolean;
  roadmapTips: boolean;
  profilePublic: boolean;
  shareProgressWithMentors: boolean;
  analyticsOptIn: boolean;
}
