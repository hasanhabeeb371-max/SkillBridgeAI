import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock, Flame, Target, TrendingUp } from 'lucide-react';
import { Badge, Card, PageHeader, ProgressBar } from '../../components/common/UI';
import {
  AssessmentScoresChart,
  LearningProgressAreaChart,
  WeeklyActivityBarChart,
} from '../../components/charts/Charts';
import { useApp } from '../../context/AppContext';
import { LEARNING_PROGRESS_SERIES, WEEKLY_ACTIVITY_DATA } from '../../data/mockData';

export const ProgressPage: React.FC = () => {
  const { user, skillGaps, overallMatch, roadmap, assessmentResults } = useApp();

  const completedSkills = skillGaps.filter((s) => s.status === 'Good').length;
  const remainingSkills = skillGaps.length - completedSkills;
  const completedMilestones = roadmap.filter((m) => m.status === 'completed');
  const roadmapPct = Math.round((completedMilestones.length / Math.max(1, roadmap.length)) * 100);
  const avgAssessment = assessmentResults.length
    ? Math.round(
        assessmentResults.reduce((sum, r) => sum + r.score, 0) / assessmentResults.length
      )
    : 0;
  const weeklyHours = WEEKLY_ACTIVITY_DATA.reduce((sum, d) => sum + d.hours, 0);

  const scoreChartData = assessmentResults
    .slice(0, 6)
    .reverse()
    .map((r) => ({
      name: r.assessmentTitle.split(' ').slice(0, 2).join(' '),
      score: r.score,
    }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Learning Progress & Analytics"
        description="Track study consistency, assessment scores, completed milestones, and career readiness growth."
      />

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Career Readiness</span>
            <Target className="h-4 w-4 text-[#A78BFA]" />
          </div>
          <p className="mt-2.5 text-2xl font-bold">{overallMatch}%</p>
          <ProgressBar value={overallMatch} className="mt-2.5" heightClass="h-1.5" />
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Skills Completed</span>
            <CheckCircle2 className="h-4 w-4 text-[#4ADE80]" />
          </div>
          <p className="mt-2.5 text-2xl font-bold">
            {completedSkills}{' '}
            <span className="text-sm font-normal text-text-muted">/ {skillGaps.length}</span>
          </p>
          <p className="mt-1 text-xs text-text-muted">{remainingSkills} remaining to benchmark</p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Weekly Study Time</span>
            <Clock className="h-4 w-4 text-[#06B6D4]" />
          </div>
          <p className="mt-2.5 text-2xl font-bold">
            {weeklyHours.toFixed(1)} <span className="text-sm font-normal text-text-muted">hrs</span>
          </p>
          <p className="mt-1 text-xs text-text-muted">
            Goal: {user.weeklyHoursGoal} hrs / week
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Avg. Assessment Score</span>
            <Award className="h-4 w-4 text-[#FBBF24]" />
          </div>
          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{avgAssessment}%</span>
            <span className="inline-flex items-center gap-1 text-xs text-[#4ADE80]">
              <Flame className="h-3.5 w-3.5" /> 7-day streak
            </span>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            Across {assessmentResults.length} attempt{assessmentResults.length === 1 ? '' : 's'}
          </p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">
                Monthly Career Readiness Trend
              </h2>
              <p className="text-xs text-text-muted">Steady growth over the last 6 months</p>
            </div>
            <Badge variant="success">
              <TrendingUp className="h-3 w-3" /> +31 pts since Jul
            </Badge>
          </div>
          <LearningProgressAreaChart data={LEARNING_PROGRESS_SERIES} height={280} />
        </Card>

        <Card className="p-5 lg:col-span-5">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-text-primary">Weekly Learning Time</h2>
            <p className="text-xs text-text-muted">Hours invested by day this week</p>
          </div>
          <WeeklyActivityBarChart data={WEEKLY_ACTIVITY_DATA} height={280} />
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 lg:col-span-6">
          <div className="mb-3">
            <h2 className="text-sm font-semibold text-text-primary">Assessment Score History</h2>
            <p className="text-xs text-text-muted">Performance across recent timed tests</p>
          </div>
          {scoreChartData.length > 0 ? (
            <AssessmentScoresChart data={scoreChartData} height={250} />
          ) : (
            <p className="py-12 text-center text-xs text-text-muted">
              Complete an assessment to view score trends.
            </p>
          )}
        </Card>

        <Card className="p-5 lg:col-span-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-text-primary">
                Completed Learning Milestones
              </h2>
              <p className="text-xs text-text-muted">{roadmapPct}% of active roadmap complete</p>
            </div>
            <Badge variant="purple">
              {completedMilestones.length}/{roadmap.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {completedMilestones.length === 0 ? (
              <p className="py-8 text-center text-xs text-text-muted">
                Mark roadmap milestones complete to see them logged here.
              </p>
            ) : (
              completedMilestones.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/[0.06] px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-text-primary">{m.title}</p>
                      <p className="text-[11px] text-text-muted">
                        {m.phase} · {m.duration}
                      </p>
                    </div>
                  </div>
                  <Badge variant="success">Done</Badge>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};
