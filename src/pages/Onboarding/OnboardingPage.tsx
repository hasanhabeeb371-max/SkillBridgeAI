import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  GraduationCap,
  Sparkles,
  Target,
  User,
} from 'lucide-react';
import { Badge, Button, Card, Logo, ProgressBar } from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { ExperienceLevel } from '../../types';

const STEPS = [
  { id: 1, title: 'Personal Info', icon: User },
  { id: 2, title: 'Education', icon: GraduationCap },
  { id: 3, title: 'Skills', icon: Code2 },
  { id: 4, title: 'Career Role', icon: Briefcase },
  { id: 5, title: 'Experience', icon: Sparkles },
  { id: 6, title: 'Goals', icon: Target },
];

const SUGGESTED_SKILLS = [
  { name: 'Java', category: 'Languages' },
  { name: 'Python', category: 'Languages' },
  { name: 'TypeScript', category: 'Languages' },
  { name: 'DSA', category: 'Core CS' },
  { name: 'SQL', category: 'Databases' },
  { name: 'Spring Boot', category: 'Backend' },
  { name: 'React', category: 'Frontend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Git & GitHub', category: 'Tooling' },
  { name: 'Machine Learning', category: 'AI/ML' },
  { name: 'AWS / Cloud', category: 'Cloud' },
];

const GOAL_OPTIONS = [
  'Land my first software engineering internship',
  'Master Data Structures & Algorithms',
  'Build 2–3 production portfolio projects',
  'Prepare for campus placement interviews',
  'Earn a cloud or backend certification',
  'Transition into AI / ML engineering',
];

export const OnboardingPage: React.FC = () => {
  const { user, updateUser, skills, upsertSkill, careers, targetCareer, setTargetCareer, addToast } =
    useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [location, setLocation] = useState(user.location);
  const [bio, setBio] = useState(user.bio);

  const [college, setCollege] = useState(user.college);
  const [degree, setDegree] = useState(user.degree);
  const [course, setCourse] = useState(user.course);
  const [graduationYear, setGraduationYear] = useState(user.graduationYear);
  const [cgpa, setCgpa] = useState(user.cgpa);

  const [selectedSkills, setSelectedSkills] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    skills.slice(0, 6).forEach((s) => {
      initial[s.name] = s.proficiency;
    });
    return initial;
  });

  const [chosenCareerId, setChosenCareerId] = useState(targetCareer.id);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(user.experienceLevel);
  const [goals, setGoals] = useState<string[]>(user.learningGoals);
  const [weeklyHours, setWeeklyHours] = useState(user.weeklyHoursGoal);

  const progress = Math.round((step / STEPS.length) * 100);

  const toggleSkillChip = (name: string) => {
    setSelectedSkills((prev) => {
      const next = { ...prev };
      if (next[name] !== undefined) {
        delete next[name];
      } else {
        next[name] = 55;
      }
      return next;
    });
  };

  const toggleGoal = (goal: string) => {
    setGoals((prev) => (prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]));
  };

  const finishOnboarding = () => {
    updateUser({
      fullName: fullName.trim() || user.fullName,
      phone,
      location,
      bio,
      college,
      degree,
      course,
      graduationYear,
      cgpa,
      experienceLevel,
      learningGoals: goals,
      weeklyHoursGoal: weeklyHours,
      onboardingCompleted: true,
    });
    Object.entries(selectedSkills).forEach(([name, prof]) => {
      const meta = SUGGESTED_SKILLS.find((s) => s.name === name);
      upsertSkill(name, meta?.category ?? 'General', prof);
    });
    setTargetCareer(chosenCareerId);
    addToast({
      title: 'Profile personalized!',
      description: 'Your dashboard and skill gap analysis are ready.',
      type: 'success',
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-border-subtle bg-bg-secondary/80 px-4 py-4 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            Skip for now
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-text-secondary mb-2.5">
            <span>
              Step <strong className="text-text-primary">{step}</strong> of {STEPS.length} —{' '}
              {STEPS[step - 1].title}
            </span>
            <span className="font-semibold text-[#06B6D4]">{progress}% complete</span>
          </div>
          <ProgressBar value={progress} />

          <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {STEPS.map((s) => {
              const Icon = s.icon;
              const active = s.id === step;
              const done = s.id < step;
              return (
                <button
                  key={s.id}
                  onClick={() => setStep(s.id)}
                  className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs transition-colors ${
                    active
                      ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-text-primary font-medium'
                      : done
                        ? 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#4ADE80]'
                        : 'border-border-subtle bg-bg-card/50 text-text-muted'
                  }`}
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <Card className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
            >
              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold">Tell us about yourself</h2>
                    <p className="mt-1 text-sm text-text-secondary">
                      Basic details to personalize your SkillBridge AI profile.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        Full name
                      </label>
                      <input
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        Phone number
                      </label>
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        City / Location
                      </label>
                      <input
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        Short bio
                      </label>
                      <textarea
                        rows={3}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full rounded-xl border border-border-subtle bg-bg-primary p-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold">Education details</h2>
                    <p className="mt-1 text-sm text-text-secondary">
                      Helps tailor timeline pacing to your graduation window.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        College / University
                      </label>
                      <input
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        Degree
                      </label>
                      <input
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        Course / Branch
                      </label>
                      <input
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        Graduation year
                      </label>
                      <select
                        value={graduationYear}
                        onChange={(e) => setGraduationYear(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      >
                        {['2025', '2026', '2027', '2028', '2029', '2030'].map((y) => (
                          <option key={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                        CGPA / Percentage (optional)
                      </label>
                      <input
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                        className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold">Your current technical skills</h2>
                    <p className="mt-1 text-sm text-text-secondary">
                      Select skills you have worked with and estimate your current confidence.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_SKILLS.map((s) => {
                      const active = selectedSkills[s.name] !== undefined;
                      return (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => toggleSkillChip(s.name)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-text-primary'
                              : 'border-border-subtle bg-bg-primary text-text-secondary hover:border-border-strong'
                          }`}
                        >
                          {active && <Check className="mr-1 inline h-3 w-3 text-[#A78BFA]" />}
                          {s.name}
                        </button>
                      );
                    })}
                  </div>

                  {Object.keys(selectedSkills).length > 0 && (
                    <div className="mt-4 space-y-3 rounded-xl border border-border-subtle bg-bg-primary/50 p-4">
                      {Object.entries(selectedSkills).map(([name, val]) => (
                        <div key={name} className="grid grid-cols-12 items-center gap-3">
                          <span className="col-span-4 text-xs font-medium text-text-primary truncate">
                            {name}
                          </span>
                          <input
                            type="range"
                            min={10}
                            max={100}
                            step={5}
                            value={val}
                            onChange={(e) =>
                              setSelectedSkills((prev) => ({
                                ...prev,
                                [name]: Number(e.target.value),
                              }))
                            }
                            className="col-span-6 accent-[#8B5CF6]"
                          />
                          <span className="col-span-2 text-right text-xs font-semibold tabular-nums text-[#06B6D4]">
                            {val}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold">Preferred career role</h2>
                    <p className="mt-1 text-sm text-text-secondary">
                      Your skill gap benchmarks and roadmap adapt to the role you pick.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {careers.map((role) => {
                      const active = chosenCareerId === role.id;
                      return (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setChosenCareerId(role.id)}
                          className={`rounded-xl border p-4 text-left transition-all ${
                            active
                              ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 shadow-glow'
                              : 'border-border-subtle bg-bg-primary/60 hover:border-border-strong'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-text-primary">{role.title}</p>
                            {active && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                            )}
                          </div>
                          <p className="mt-1 text-xs text-text-muted">{role.domain}</p>
                          <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                            {role.shortDescription}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-xl font-bold">Experience level</h2>
                    <p className="mt-1 text-sm text-text-secondary">
                      Helps calibrate recommended project difficulty and assessment starting points.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {(
                      [
                        {
                          lvl: 'Beginner',
                          desc: 'Learning core programming syntax and foundational CS concepts.',
                        },
                        {
                          lvl: 'Intermediate',
                          desc: 'Built coursework or personal projects; ready for deeper architecture & DSA.',
                        },
                        {
                          lvl: 'Advanced',
                          desc: 'Internship or production experience; targeting top-tier interview readiness.',
                        },
                      ] as { lvl: ExperienceLevel; desc: string }[]
                    ).map((item) => {
                      const active = experienceLevel === item.lvl;
                      return (
                        <button
                          key={item.lvl}
                          type="button"
                          onClick={() => setExperienceLevel(item.lvl)}
                          className={`rounded-xl border p-5 text-left transition-all ${
                            active
                              ? 'border-[#06B6D4] bg-[#06B6D4]/15 shadow-glow-cyan'
                              : 'border-border-subtle bg-bg-primary/60 hover:border-border-strong'
                          }`}
                        >
                          <Badge variant={active ? 'cyan' : 'default'}>{item.lvl}</Badge>
                          <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                            {item.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold">Set your learning goals</h2>
                    <p className="mt-1 text-sm text-text-secondary">
                      Pick what matters most right now and set a realistic weekly study target.
                    </p>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {GOAL_OPTIONS.map((goal) => {
                      const active = goals.includes(goal);
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => toggleGoal(goal)}
                          className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-text-primary'
                              : 'border-border-subtle bg-bg-primary/60 text-text-secondary hover:border-border-strong'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              active
                                ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                                : 'border-border-strong'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                          </span>
                          <span>{goal}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-border-subtle bg-bg-primary/60 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">
                        Weekly study target
                      </span>
                      <span className="text-base font-bold text-[#06B6D4]">
                        {weeklyHours} hrs / week
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={35}
                      step={1}
                      value={weeklyHours}
                      onChange={(e) => setWeeklyHours(Number(e.target.value))}
                      className="mt-3 w-full accent-[#06B6D4]"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-text-muted">
                      <span>Light (4h)</span>
                      <span>Balanced (14h)</span>
                      <span>Intensive (35h)</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div className="mt-8 flex items-center justify-between border-t border-border-subtle pt-5">
            <Button
              variant="secondary"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              iconLeft={<ArrowLeft className="h-4 w-4" />}
            >
              Back
            </Button>

            {step < STEPS.length ? (
              <Button
                variant="primary"
                onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={finishOnboarding}
                iconRight={<CheckCircle2 className="h-4 w-4" />}
              >
                Launch my dashboard
              </Button>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
};
