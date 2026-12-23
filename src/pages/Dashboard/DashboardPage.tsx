import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  FileText,
  Map as MapIcon,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ProgressBar,
  Skeleton,
  StatusBadge,
} from '../../components/common/UI';
import {
  LearningProgressAreaChart,
  SkillRadarChart,
  WeeklyActivityBarChart,
} from '../../components/charts/Charts';
import { useApp } from '../../context/AppContext';
import {
  ASSESSMENTS,
  LEARNING_PROGRESS_SERIES,
  WEEKLY_ACTIVITY_DATA,
} from '../../data/mockData';

export const DashboardPage: React.FC = () => {
  const { user, targetCareer, skillGaps, overallMatch, roadmap, activities, assessmentResults } =
    useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(t);
  }, []);

  const masteredCount = skillGaps.filter((g) => g.status === 'Good').length;
  const missingOrWeak = skillGaps.filter(
    (g) => g.status === 'Missing' || g.status === 'Needs work'
  );
  const completedMilestones = roadmap.filter((m) => m.status === 'completed').length;
  const roadmapPct = Math.round((completedMilestones / Math.max(1, roadmap.length)) * 100);
  const recommendedResources = roadmap.flatMap((m) => m.resources).slice(0, 3);
  const firstName = user.fullName.split(' ')[0] || 'Student';

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <Skeleton className="h-80 lg:col-span-5" />
          <Skeleton className="h-80 lg:col-span-7" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Welcome Banner + Career Target */}
      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="relative overflow-hidden p-6 lg:col-span-8">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #8B5CF6, #06B6D4)' }}
          />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Badge variant="purple" className="mb-2.5">
                <Sparkles className="h-3 w-3" />
                {user.experienceLevel} Track · Class of {user.graduationYear}
              </Badge>
              <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-[28px]">
                Welcome back, {firstName}
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-text-secondary">
                You are <strong className="text-text-primary">{overallMatch}% ready</strong> for{' '}
                {targetCareer.title}. Focusing on{' '}
                <strong className="text-[#FBBF24]">
                  {missingOrWeak[0]?.skill ?? 'next roadmap milestones'}
                </strong>{' '}
                gives you the highest impact this week.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/resume-analysis">
                <Button variant="secondary" size="sm" iconLeft={<FileText className="h-4 w-4" />}>
                  Resume Scan
                </Button>
              </Link>
              <Link to="/skill-gap">
                <Button variant="primary" size="sm" iconRight={<ArrowRight className="h-4 w-4" />}>
                  View Gaps
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-5 lg:col-span-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                Career Target
              </p>
              <h2 className="mt-1 text-base font-bold text-text-primary">{targetCareer.title}</h2>
              <p className="text-xs text-text-secondary">{targetCareer.domain}</p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#06B6D4]/15 text-[#06B6D4]">
              <Target className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-text-secondary">Role match score</span>
              <span className="font-semibold text-[#06B6D4]">{overallMatch}%</span>
            </div>
            <ProgressBar value={overallMatch} />
            <div className="mt-3 flex items-center justify-between text-xs text-text-muted">
              <span>Est. ready: {targetCareer.timeToReady}</span>
              <Link to="/careers" className="font-medium text-[#A78BFA] hover:underline">
                Change role
              </Link>
            </div>
          </div>
        </Card>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card interactive className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">Overall Skill Score</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA]">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">{overallMatch}%</span>
            <span className="text-xs font-medium text-[#22C55E]">+6.4% MoM</span>
          </div>
          <p className="mt-1 text-xs text-text-muted">Benchmarked against {skillGaps.length} skills</p>
        </Card>

        <Card interactive className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">Skills Mastered</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#22C55E]/15 text-[#4ADE80]">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">
              {masteredCount} <span className="text-sm font-medium text-text-muted">/ {skillGaps.length}</span>
            </span>
          </div>
          <p className="mt-1 text-xs text-text-muted">Meeting target proficiency</p>
        </Card>

        <Card interactive className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">Skills Needing Work</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#FBBF24]">
              <AlertTriangle className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">{missingOrWeak.length}</span>
            <span className="text-xs text-[#FBBF24]">High priority</span>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            {missingOrWeak.slice(0, 2).map((s) => s.skill).join(', ') || 'All on track'}
          </p>
        </Card>

        <Card interactive className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-secondary">Learning Progress</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#06B6D4]/15 text-[#67E8F9]">
              <MapIcon className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold tabular-nums">{roadmapPct}%</span>
            <span className="text-xs text-text-muted">
              {completedMilestones}/{roadmap.length} milestones
            </span>
          </div>
          <ProgressBar value={roadmapPct} className="mt-2.5" heightClass="h-1.5" />
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">Skill Proficiency Radar</h2>
              <p className="text-xs text-text-muted">Current vs target role expectations</p>
            </div>
            <Link to="/skill-gap" className="text-xs font-medium text-[#A78BFA] hover:underline">
              Details
            </Link>
          </div>
          <SkillRadarChart data={skillGaps} height={280} />
        </Card>

        <Card className="p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">Learning Progress Trend</h2>
              <p className="text-xs text-text-muted">6-month career readiness trajectory</p>
            </div>
            <Link to="/progress" className="text-xs font-medium text-[#06B6D4] hover:underline">
              Analytics
            </Link>
          </div>
          <LearningProgressAreaChart data={LEARNING_PROGRESS_SERIES} height={280} />
        </Card>
      </div>

      {/* Middle Row: Weekly Activity + Recommended Skills */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">Weekly Learning Activity</h2>
              <p className="text-xs text-text-muted">12.5 hrs logged · Goal: {user.weeklyHoursGoal} hrs</p>
            </div>
            <Badge variant="success">
              <TrendingUp className="h-3 w-3" />
              7-day streak
            </Badge>
          </div>
          <WeeklyActivityBarChart data={WEEKLY_ACTIVITY_DATA} height={230} />
        </Card>

        <Card className="p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">Recommended Focus Skills</h2>
              <p className="text-xs text-text-muted">Largest gap reduction opportunities</p>
            </div>
          </div>
          <div className="space-y-3">
            {skillGaps
              .slice()
              .sort((a, b) => b.gap - a.gap)
              .slice(0, 4)
              .map((g) => (
                <div
                  key={g.skill}
                  className="rounded-xl border border-border-subtle bg-bg-primary/50 p-3"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-text-primary">{g.skill}</span>
                    <StatusBadge status={g.status} />
                  </div>
                  <div className="flex items-center gap-3">
                    <ProgressBar
                      value={g.current}
                      target={g.required}
                      colorClass={
                        g.status === 'Missing'
                          ? 'bg-[#EF4444]'
                          : g.status === 'Needs work'
                            ? 'bg-[#F59E0B]'
                            : g.status === 'Improving'
                              ? 'bg-[#06B6D4]'
                              : 'bg-[#22C55E]'
                      }
                      heightClass="h-1.5"
                    />
                    <span className="w-16 text-right text-[11px] font-medium tabular-nums text-text-secondary">
                      {g.current}/{g.required}%
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      {/* Bottom Row: Recent Activity, Upcoming Assessments, Recommended Resources */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-text-primary">Recent Activity</h2>
            <span className="text-[11px] text-text-muted">{activities.length} logged</span>
          </div>
          <div className="space-y-3.5">
            {activities.slice(0, 4).map((act) => (
              <div key={act.id} className="flex items-start gap-3">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-bg-elevated text-[#A78BFA]">
                  {act.type === 'assessment' ? (
                    <ClipboardCheck className="h-3.5 w-3.5" />
                  ) : act.type === 'resume' ? (
                    <FileText className="h-3.5 w-3.5" />
                  ) : act.type === 'career' ? (
                    <Target className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-text-primary truncate">{act.title}</p>
                  <p className="text-[11px] text-text-secondary truncate">{act.description}</p>
                  <p className="mt-0.5 text-[10px] text-text-muted">{act.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-text-primary">Upcoming Assessments</h2>
            <Link to="/assessments" className="text-xs font-medium text-[#A78BFA] hover:underline">
              See all
            </Link>
          </div>
          <div className="space-y-3">
            {ASSESSMENTS.slice(0, 3).map((a) => {
              const taken = assessmentResults.find((r) => r.assessmentId === a.id);
              return (
                <Link
                  key={a.id}
                  to={`/assessments?start=${a.id}`}
                  className="block rounded-xl border border-border-subtle bg-bg-primary/50 p-3 transition-colors hover:border-[#8B5CF6]/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-semibold text-text-primary">{a.title}</p>
                    <Badge variant={taken ? 'success' : 'purple'}>
                      {taken ? `${taken.score}%` : a.difficulty}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {a.durationMinutes} min
                    </span>
                    <span>{a.questions.length} questions</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>

        {/* Recommended Resources */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-text-primary">Recommended Resources</h2>
            <Link to="/roadmap" className="text-xs font-medium text-[#06B6D4] hover:underline">
              Roadmap
            </Link>
          </div>
          <div className="space-y-3">
            {recommendedResources.map((res) => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-3 rounded-xl border border-border-subtle bg-bg-primary/50 p-3 transition-colors hover:border-[#06B6D4]/40"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#06B6D4]/15 text-[#67E8F9]">
                    <BookOpen className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-text-primary group-hover:text-[#67E8F9]">
                      {res.title}
                    </p>
                    <p className="text-[11px] text-text-muted">
                      {res.provider} · {res.duration}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-text-muted group-hover:text-[#67E8F9]" />
              </a>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};
