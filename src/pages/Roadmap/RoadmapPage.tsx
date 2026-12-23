import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  ExternalLink,
  PlayCircle,
  Target,
} from 'lucide-react';
import { Badge, Button, Card, PageHeader, ProgressBar } from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { MilestoneStatus } from '../../types';

export const RoadmapPage: React.FC = () => {
  const { targetCareer, roadmap, toggleMilestoneStatus, addToast } = useApp();
  const [expandedId, setExpandedId] = useState<string>(
    roadmap.find((m) => m.status === 'in_progress')?.id ?? roadmap[0]?.id ?? ''
  );

  const completed = roadmap.filter((m) => m.status === 'completed').length;
  const inProgress = roadmap.filter((m) => m.status === 'in_progress').length;
  const pct = Math.round((completed / Math.max(1, roadmap.length)) * 100);

  const handleToggle = (id: string, title: string, current: MilestoneStatus) => {
    const next: MilestoneStatus = current === 'completed' ? 'in_progress' : 'completed';
    toggleMilestoneStatus(id, next);
    addToast({
      title: next === 'completed' ? 'Milestone completed!' : 'Marked in progress',
      description: title,
      type: next === 'completed' ? 'success' : 'info',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Personalized Learning Roadmap"
        description="Structured milestone journey with curated courses, docs, and capstone projects tailored to your target role."
      />

      {/* Roadmap Summary Card */}
      <Card className="p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="purple">
                <Target className="h-3 w-3" />
                {targetCareer.title}
              </Badge>
              <Badge variant="cyan">
                <Clock className="h-3 w-3" />
                Est. {targetCareer.timeToReady}
              </Badge>
            </div>
            <h2 className="text-lg font-bold text-text-primary">
              {completed} of {roadmap.length} milestones completed
            </h2>
            <p className="text-xs text-text-secondary">
              {inProgress} currently in progress · Progress updates automatically on your dashboard.
            </p>
          </div>
          <div className="w-full max-w-sm">
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-text-secondary">Roadmap completion</span>
              <span className="font-bold text-[#06B6D4]">{pct}%</span>
            </div>
            <ProgressBar value={pct} heightClass="h-2.5" />
          </div>
        </div>
      </Card>

      {/* Vertical Timeline */}
      <div className="relative space-y-4">
        <div className="pointer-events-none absolute left-[23px] top-6 bottom-6 hidden w-[2px] bg-border-subtle sm:block" />

        {roadmap.map((m, idx) => {
          const isExpanded = expandedId === m.id;
          const isCompleted = m.status === 'completed';
          const isInProgress = m.status === 'in_progress';

          return (
            <div key={m.id} className="relative flex gap-4 sm:gap-5">
              {/* Timeline node */}
              <div className="relative z-10 hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border-subtle bg-bg-card shadow-card">
                {isCompleted ? (
                  <CheckCircle2 className="h-5 w-5 text-[#22C55E]" />
                ) : isInProgress ? (
                  <PlayCircle className="h-5 w-5 text-[#8B5CF6]" />
                ) : (
                  <Circle className="h-4 w-4 text-text-muted" />
                )}
              </div>

              {/* Milestone Card */}
              <Card
                className={`flex-1 overflow-hidden transition-colors ${
                  isInProgress ? 'border-[#8B5CF6]/45' : isCompleted ? 'border-[#22C55E]/30' : ''
                }`}
              >
                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    onClick={() => setExpandedId(isExpanded ? '' : m.id)}
                    className="flex flex-1 items-start justify-between gap-3 text-left"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                          {idx + 1}. {m.phase}
                        </span>
                        <Badge
                          variant={
                            isCompleted ? 'success' : isInProgress ? 'purple' : 'default'
                          }
                        >
                          {isCompleted
                            ? 'Completed'
                            : isInProgress
                              ? 'In progress'
                              : 'Upcoming'}
                        </Badge>
                      </div>
                      <h3 className="text-base font-bold text-text-primary">{m.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {m.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {m.duration}
                        </span>
                        <span>Skill: {m.skill}</span>
                        <span>{m.resources.length} resources</span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      variant={isCompleted ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => handleToggle(m.id, m.title, m.status)}
                      iconLeft={<CheckCircle2 className="h-3.5 w-3.5" />}
                    >
                      {isCompleted ? 'Completed' : 'Mark Complete'}
                    </Button>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border-subtle bg-bg-primary/40 p-5 space-y-5">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                            Key Topics to Cover
                          </p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {m.topics.map((topic) => (
                              <div
                                key={topic}
                                className="flex items-center gap-2 rounded-lg border border-border-subtle bg-bg-card px-3 py-2 text-xs text-text-primary"
                              >
                                <CheckCircle2
                                  className={`h-3.5 w-3.5 shrink-0 ${
                                    isCompleted ? 'text-[#22C55E]' : 'text-text-muted'
                                  }`}
                                />
                                <span>{topic}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                            Curated Courses &amp; Resources
                          </p>
                          <div className="grid gap-3 md:grid-cols-2">
                            {m.resources.map((res) => (
                              <a
                                key={res.id}
                                href={res.url}
                                target="_blank"
                                rel="noreferrer"
                                className="group flex items-start justify-between gap-3 rounded-xl border border-border-subtle bg-bg-card p-3.5 transition-colors hover:border-[#06B6D4]/50"
                              >
                                <div className="flex items-start gap-3 min-w-0">
                                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#06B6D4]/15 text-[#67E8F9]">
                                    <BookOpen className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="truncate text-xs font-semibold text-text-primary group-hover:text-[#67E8F9]">
                                      {res.title}
                                    </p>
                                    <p className="text-[11px] text-text-muted">
                                      {res.provider} · {res.duration}
                                    </p>
                                    <div className="mt-1.5 flex gap-1.5">
                                      <Badge>{res.type}</Badge>
                                      <Badge variant="cyan">{res.difficulty}</Badge>
                                    </div>
                                  </div>
                                </div>
                                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-text-muted group-hover:text-[#67E8F9]" />
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
