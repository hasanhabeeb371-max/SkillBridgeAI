import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CAREER_ROLES,
  DEFAULT_USER,
  INITIAL_ACTIVITIES,
  INITIAL_ASSESSMENT_RESULTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ROADMAP,
  INITIAL_SETTINGS,
  INITIAL_SKILLS,
  SAMPLE_RESUME,
} from '../data/mockData';
import {
  ActivityItem,
  AppSettings,
  AssessmentResult,
  CareerRole,
  MilestoneStatus,
  NotificationItem,
  ResumeData,
  RoadmapMilestone,
  SkillGapItem,
  StudentSkill,
  ToastMessage,
  UserProfile,
} from '../types';
import { computeCareerMatch, computeSkillGaps, getInitials } from '../utils/helpers';

const STORAGE_KEY = 'skillbridge_ai_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  user: UserProfile;
  skills: StudentSkill[];
  targetCareerId: string;
  roadmap: RoadmapMilestone[];
  assessmentResults: AssessmentResult[];
  resume: ResumeData | null;
  activities: ActivityItem[];
  notifications: NotificationItem[];
  settings: AppSettings;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        isAuthenticated: parsed.isAuthenticated ?? true,
        user: { ...DEFAULT_USER, ...(parsed.user || {}) },
        skills: parsed.skills ?? INITIAL_SKILLS,
        targetCareerId: parsed.targetCareerId ?? CAREER_ROLES[0].id,
        roadmap: parsed.roadmap ?? INITIAL_ROADMAP,
        assessmentResults: parsed.assessmentResults ?? INITIAL_ASSESSMENT_RESULTS,
        resume: parsed.resume === undefined ? SAMPLE_RESUME : parsed.resume,
        activities: parsed.activities ?? INITIAL_ACTIVITIES,
        notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
        settings: { ...INITIAL_SETTINGS, ...(parsed.settings || {}) },
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    isAuthenticated: true,
    user: DEFAULT_USER,
    skills: INITIAL_SKILLS,
    targetCareerId: CAREER_ROLES[0].id,
    roadmap: INITIAL_ROADMAP,
    assessmentResults: INITIAL_ASSESSMENT_RESULTS,
    resume: SAMPLE_RESUME,
    activities: INITIAL_ACTIVITIES,
    notifications: INITIAL_NOTIFICATIONS,
    settings: INITIAL_SETTINGS,
  };
}

interface AppContextValue {
  isAuthenticated: boolean;
  user: UserProfile;
  skills: StudentSkill[];
  targetCareer: CareerRole;
  careers: CareerRole[];
  skillGaps: SkillGapItem[];
  overallMatch: number;
  roadmap: RoadmapMilestone[];
  assessmentResults: AssessmentResult[];
  resume: ResumeData | null;
  activities: ActivityItem[];
  notifications: NotificationItem[];
  settings: AppSettings;
  toasts: ToastMessage[];
  login: (email: string) => void;
  register: (payload: Partial<UserProfile> & { fullName: string; email: string }) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  setTargetCareer: (careerId: string) => void;
  upsertSkill: (name: string, category: string, proficiency: number) => void;
  removeSkill: (id: string) => void;
  toggleMilestoneStatus: (milestoneId: string, nextStatus?: MilestoneStatus) => void;
  addAssessmentResult: (result: AssessmentResult, skillName?: string) => void;
  setResume: (resume: ResumeData | null) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  addActivity: (item: Omit<ActivityItem, 'id' | 'timestamp'>) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [state.settings.theme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3800);
    },
    [dismissToast]
  );

  const addActivity = useCallback((item: Omit<ActivityItem, 'id' | 'timestamp'>) => {
    const entry: ActivityItem = {
      ...item,
      id: `act-${Date.now()}`,
      timestamp: 'Just now',
    };
    setState((prev) => ({
      ...prev,
      activities: [entry, ...prev.activities].slice(0, 12),
    }));
  }, []);

  const login = useCallback((email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        email: email || prev.user.email,
      },
    }));
  }, []);

  const register = useCallback(
    (payload: Partial<UserProfile> & { fullName: string; email: string }) => {
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        user: {
          ...prev.user,
          ...payload,
          avatarInitials: getInitials(payload.fullName),
          onboardingCompleted: false,
        },
      }));
    },
    []
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    addToast({
      title: 'Signed out',
      description: 'You can sign back in anytime with demo credentials.',
      type: 'info',
    });
  }, [addToast]);

  const updateUser = useCallback((updates: Partial<UserProfile>) => {
    setState((prev) => {
      const fullName = updates.fullName ?? prev.user.fullName;
      return {
        ...prev,
        user: {
          ...prev.user,
          ...updates,
          avatarInitials: getInitials(fullName),
        },
      };
    });
  }, []);

  const setTargetCareer = useCallback(
    (careerId: string) => {
      const role = CAREER_ROLES.find((c) => c.id === careerId);
      if (!role) return;
      setState((prev) => ({ ...prev, targetCareerId: careerId }));
      addActivity({
        title: 'Updated Target Career',
        description: `Switched focus to ${role.title}`,
        type: 'career',
      });
      addToast({
        title: 'Target career updated',
        description: `Skill gap analysis now tracks ${role.title}.`,
        type: 'success',
      });
    },
    [addActivity, addToast]
  );

  const upsertSkill = useCallback((name: string, category: string, proficiency: number) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setState((prev) => {
      const idx = prev.skills.findIndex((s) => s.name.toLowerCase() === trimmed.toLowerCase());
      const next = [...prev.skills];
      if (idx >= 0) {
        next[idx] = {
          ...next[idx],
          category: category || next[idx].category,
          proficiency: Math.max(0, Math.min(100, proficiency)),
          lastUpdated: 'Just now',
        };
      } else {
        next.unshift({
          id: `sk-${Date.now()}`,
          name: trimmed,
          category: category || 'General',
          proficiency: Math.max(0, Math.min(100, proficiency)),
          lastUpdated: 'Just now',
        });
      }
      return { ...prev, skills: next };
    });
  }, []);

  const removeSkill = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  }, []);

  const toggleMilestoneStatus = useCallback(
    (milestoneId: string, nextStatus?: MilestoneStatus) => {
      setState((prev) => {
        let updatedTitle = '';
        let resolved: MilestoneStatus = 'completed';
        const roadmap = prev.roadmap.map((m) => {
          if (m.id !== milestoneId) return m;
          updatedTitle = m.title;
          resolved =
            nextStatus ??
            (m.status === 'completed'
              ? 'in_progress'
              : m.status === 'in_progress'
                ? 'completed'
                : 'completed');
          return { ...m, status: resolved };
        });

        const activity: ActivityItem | null = updatedTitle
          ? {
              id: `act-${Date.now()}`,
              title:
                resolved === 'completed'
                  ? `Completed "${updatedTitle}"`
                  : `Updated "${updatedTitle}" to In Progress`,
              description: 'Roadmap progress recalculated',
              timestamp: 'Just now',
              type: 'milestone',
            }
          : null;

        return {
          ...prev,
          roadmap,
          activities: activity ? [activity, ...prev.activities].slice(0, 12) : prev.activities,
        };
      });
    },
    []
  );

  const addAssessmentResult = useCallback(
    (result: AssessmentResult, skillName?: string) => {
      setState((prev) => {
        const nextSkills = [...prev.skills];
        if (skillName) {
          const idx = nextSkills.findIndex(
            (s) => s.name.toLowerCase() === skillName.toLowerCase()
          );
          if (idx >= 0) {
            const blended = Math.round(nextSkills[idx].proficiency * 0.55 + result.score * 0.45);
            nextSkills[idx] = {
              ...nextSkills[idx],
              proficiency: Math.min(100, Math.max(nextSkills[idx].proficiency, blended)),
              lastUpdated: 'Just now',
            };
          } else {
            nextSkills.unshift({
              id: `sk-${Date.now()}`,
              name: skillName,
              category: result.category,
              proficiency: result.score,
              lastUpdated: 'Just now',
            });
          }
        }
        return {
          ...prev,
          skills: nextSkills,
          assessmentResults: [result, ...prev.assessmentResults],
          activities: [
            {
              id: `act-${Date.now()}`,
              title: `Completed ${result.assessmentTitle}`,
              description: `Scored ${result.score}% (${result.correctCount}/${result.totalQuestions} correct)`,
              timestamp: 'Just now',
              type: 'assessment' as const,
            },
            ...prev.activities,
          ].slice(0, 12),
        };
      });
    },
    []
  );

  const setResume = useCallback(
    (resume: ResumeData | null) => {
      setState((prev) => ({ ...prev, resume }));
      if (resume) {
        addActivity({
          title: 'Analyzed Resume',
          description: `${resume.fileName} · ${resume.completeness}% completeness`,
          type: 'resume',
        });
      }
    },
    [addActivity]
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const updateSettings = useCallback((updates: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      isAuthenticated: true,
      user: DEFAULT_USER,
      skills: INITIAL_SKILLS,
      targetCareerId: CAREER_ROLES[0].id,
      roadmap: INITIAL_ROADMAP,
      assessmentResults: INITIAL_ASSESSMENT_RESULTS,
      resume: SAMPLE_RESUME,
      activities: INITIAL_ACTIVITIES,
      notifications: INITIAL_NOTIFICATIONS,
      settings: INITIAL_SETTINGS,
    });
    addToast({
      title: 'Demo data restored',
      description: 'Workspace reset to initial SkillBridge AI sample profile.',
      type: 'info',
    });
  }, [addToast]);

  const targetCareer = useMemo(
    () => CAREER_ROLES.find((c) => c.id === state.targetCareerId) ?? CAREER_ROLES[0],
    [state.targetCareerId]
  );

  const skillGaps = useMemo(
    () => computeSkillGaps(state.skills, targetCareer),
    [state.skills, targetCareer]
  );

  const overallMatch = useMemo(
    () => computeCareerMatch(state.skills, targetCareer),
    [state.skills, targetCareer]
  );

  const value: AppContextValue = {
    isAuthenticated: state.isAuthenticated,
    user: state.user,
    skills: state.skills,
    targetCareer,
    careers: CAREER_ROLES,
    skillGaps,
    overallMatch,
    roadmap: state.roadmap,
    assessmentResults: state.assessmentResults,
    resume: state.resume,
    activities: state.activities,
    notifications: state.notifications,
    settings: state.settings,
    toasts,
    login,
    register,
    logout,
    updateUser,
    setTargetCareer,
    upsertSkill,
    removeSkill,
    toggleMilestoneStatus,
    addAssessmentResult,
    setResume,
    markNotificationRead,
    markAllNotificationsRead,
    updateSettings,
    addToast,
    dismissToast,
    addActivity,
    resetDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
