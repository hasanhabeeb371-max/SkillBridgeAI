import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, CheckCircle2, Radar, Target } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CircularProgress,
  PageHeader,
  ProgressBar,
  StatusBadge,
} from '../../components/common/UI';
import { SkillComparisonBarChart, SkillRadarChart } from '../../components/charts/Charts';
import { useApp } from '../../context/AppContext';
import { SkillStatus } from '../../types';

const STATUS_FILTERS: ('All' | SkillStatus)[] = [
  'All',
  'Missing',
  'Needs work',
  'Improving',
  'Good',
];

export const SkillGapPage: React.FC = () => {
  const { careers, targetCareer, setTargetCareer, skillGaps, overallMatch } = useApp();
  const [chartView, setChartView] = useState<'bar' | 'radar'>('bar');
  const [filter, setFilter] = useState<'All' | SkillStatus>('All');

  const counts = useMemo(
    () => ({
      good: skillGaps.filter((s) => s.status === 'Good').length,
      improving: skillGaps.filter((s) => s.status === 'Improving').length,
      needsWork: skillGaps.filter((s) => s.status === 'Needs work').length,
      missing: skillGaps.filter((s) => s.status === 'Missing').length,
    }),
    [skillGaps]
  );

  const filtered = useMemo(
    () => (filter === 'All' ? skillGaps : skillGaps.filter((s) => s.status === filter)),
    [filter, skillGaps]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Skill Gap Analysis"
        description="Compare your current technical proficiency against industry benchmarks for your target career."
        actions={
          <div className="flex items-center gap-2">
            <select
              aria-label="Select target career role"
              value={targetCareer.id}
              onChange={(e) => setTargetCareer(e.target.value)}
              className="h-9 rounded-xl border border-border-subtle bg-bg-card px-3 text-xs font-medium text-text-primary focus:border-[#8B5CF6] focus:outline-none"
            >
              {careers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
            <Link to="/roadmap">
              <Button variant="primary" size="sm" iconRight={<ArrowRight className="h-3.5 w-3.5" />}>
                Open Roadmap
              </Button>
            </Link>
          </div>
        }
      />

      {/* Match Overview */}
      <div className="grid gap-4 lg:grid-cols-12">
        <Card className="flex items-center gap-6 p-6 lg:col-span-4">
          <CircularProgress
            value={overallMatch}
            size={118}
            strokeWidth={10}
            color={overallMatch >= 75 ? '#22C55E' : overallMatch >= 55 ? '#8B5CF6' : '#F59E0B'}
            sublabel="Match"
          />
          <div>
            <Badge variant="cyan" className="mb-1.5">
              {targetCareer.domain}
            </Badge>
            <h2 className="text-base font-bold text-text-primary">{targetCareer.title}</h2>
            <p className="mt-1 text-xs text-text-secondary">
              Estimated prep time: <strong className="text-text-primary">{targetCareer.timeToReady}</strong>
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
          <Card className="p-4 flex flex-col justify-between">
            <span className="text-xs text-text-secondary">Good</span>
            <span className="mt-2 text-2xl font-bold text-[#4ADE80]">{counts.good}</span>
            <span className="text-[11px] text-text-muted">Ready for interviews</span>
          </Card>
          <Card className="p-4 flex flex-col justify-between">
            <span className="text-xs text-text-secondary">Improving</span>
            <span className="mt-2 text-2xl font-bold text-[#67E8F9]">{counts.improving}</span>
            <span className="text-[11px] text-text-muted">Close to target</span>
          </Card>
          <Card className="p-4 flex flex-col justify-between">
            <span className="text-xs text-text-secondary">Needs work</span>
            <span className="mt-2 text-2xl font-bold text-[#FBBF24]">{counts.needsWork}</span>
            <span className="text-[11px] text-text-muted">Practice recommended</span>
          </Card>
          <Card className="p-4 flex flex-col justify-between">
            <span className="text-xs text-text-secondary">Missing</span>
            <span className="mt-2 text-2xl font-bold text-[#F87171]">{counts.missing}</span>
            <span className="text-[11px] text-text-muted">Start fundamentals</span>
          </Card>
        </div>
      </div>

      {/* Interactive Chart */}
      <Card className="p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Skill Comparison Chart</h2>
            <p className="text-xs text-text-muted">
              Current score (purple) vs required industry score (cyan)
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-border-subtle bg-bg-primary p-1">
            <button
              onClick={() => setChartView('bar')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                chartView === 'bar'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Bar Chart
            </button>
            <button
              onClick={() => setChartView('radar')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                chartView === 'radar'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Radar className="h-3.5 w-3.5" />
              Radar Chart
            </button>
          </div>
        </div>
        {chartView === 'bar' ? (
          <SkillComparisonBarChart data={skillGaps} height={310} />
        ) : (
          <SkillRadarChart data={skillGaps} height={330} />
        )}
      </Card>

      {/* Detailed Skill Breakdown Table */}
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border-subtle px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Skill-by-Skill Breakdown</h2>
            <p className="text-xs text-text-muted">
              Vertical marker on each progress bar indicates the industry benchmark
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  filter === s
                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-text-primary'
                    : 'border-border-subtle bg-bg-primary text-text-secondary hover:border-border-strong'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border-subtle bg-bg-primary/40 text-[11px] uppercase tracking-wider text-text-muted">
                <th className="px-5 py-3 font-medium">Skill</th>
                <th className="px-5 py-3 font-medium">Comparison</th>
                <th className="px-5 py-3 font-medium">Current</th>
                <th className="px-5 py-3 font-medium">Required</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-xs text-text-muted">
                    <CheckCircle2 className="mx-auto mb-2 h-5 w-5 text-[#4ADE80]" />
                    No skills match the &ldquo;{filter}&rdquo; filter.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr
                    key={item.skill}
                    className="transition-colors hover:bg-bg-hover/70"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-text-primary text-xs sm:text-sm">
                        {item.skill}
                      </p>
                      <p className="text-[11px] text-text-muted">{item.category}</p>
                    </td>
                    <td className="px-5 py-4 min-w-[160px]">
                      <ProgressBar
                        value={item.current}
                        target={item.required}
                        colorClass={
                          item.status === 'Good'
                            ? 'bg-[#22C55E]'
                            : item.status === 'Improving'
                              ? 'bg-[#06B6D4]'
                              : item.status === 'Needs work'
                                ? 'bg-[#F59E0B]'
                                : 'bg-[#EF4444]'
                        }
                      />
                    </td>
                    <td className="px-5 py-4 text-xs font-semibold tabular-nums text-text-primary">
                      {item.current}%
                    </td>
                    <td className="px-5 py-4 text-xs tabular-nums text-text-secondary">
                      {item.required}%
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
                        <span>{item.recommendedAction}</span>
                        {item.gap > 0 && (
                          <Link
                            to="/assessments"
                            className="shrink-0 text-[#A78BFA] hover:underline font-medium"
                          >
                            Test →
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Priority Callout */}
      <Card className="flex flex-col gap-4 border-[#8B5CF6]/30 bg-gradient-to-r from-[#8B5CF6]/[0.08] to-[#06B6D4]/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8B5CF6]/20 text-[#C4B5FD]">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              Turn your gaps into a week-by-week plan
            </h3>
            <p className="mt-0.5 text-xs text-text-secondary">
              Jump to your roadmap to mark milestones complete, or verify proficiency with a timed quiz.
            </p>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Link to="/assessments">
            <Button variant="secondary" size="sm">
              Take Assessment
            </Button>
          </Link>
          <Link to="/roadmap">
            <Button variant="primary" size="sm">
              Go to Roadmap
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
};
