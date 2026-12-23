import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CircularProgress,
  PageHeader,
  ProgressBar,
} from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { ASSESSMENTS } from '../../data/mockData';
import { Assessment, AssessmentResult } from '../../types';
import { formatDuration } from '../../utils/helpers';

export const AssessmentsPage: React.FC = () => {
  const { assessmentResults, addAssessmentResult, addToast } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [activeAssessment, setActiveAssessment] = useState<Assessment | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [finishedResult, setFinishedResult] = useState<AssessmentResult | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(ASSESSMENTS.map((a) => a.category)))],
    []
  );

  const startAssessment = useCallback((asm: Assessment) => {
    setActiveAssessment(asm);
    setFinishedResult(null);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged([]);
    setTimeLeft(asm.durationMinutes * 60);
  }, []);

  useEffect(() => {
    const startId = searchParams.get('start');
    if (startId) {
      const found = ASSESSMENTS.find((a) => a.id === startId);
      if (found) startAssessment(found);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, startAssessment]);

  const submitAssessment = useCallback(() => {
    if (!activeAssessment) return;
    let correct = 0;
    activeAssessment.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / activeAssessment.questions.length) * 100);
    const totalSecs = activeAssessment.durationMinutes * 60;
    const result: AssessmentResult = {
      id: `res-${Date.now()}`,
      assessmentId: activeAssessment.id,
      assessmentTitle: activeAssessment.title,
      category: activeAssessment.category,
      score,
      totalQuestions: activeAssessment.questions.length,
      correctCount: correct,
      timeTakenSeconds: Math.max(12, totalSecs - timeLeft),
      completedAt: 'Just now',
      answers: { ...answers },
    };
    addAssessmentResult(result, activeAssessment.skill);
    setFinishedResult(result);
    addToast({
      title: `Assessment submitted: ${score}%`,
      description: `You answered ${correct}/${activeAssessment.questions.length} correctly.`,
      type: score >= 70 ? 'success' : 'info',
    });
  }, [activeAssessment, addAssessmentResult, addToast, answers, timeLeft]);

  useEffect(() => {
    if (!activeAssessment || finishedResult) return;
    if (timeLeft <= 0) {
      submitAssessment();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeAssessment, finishedResult, submitAssessment, timeLeft]);

  const filtered =
    categoryFilter === 'All'
      ? ASSESSMENTS
      : ASSESSMENTS.filter((a) => a.category === categoryFilter);

  // Results View
  if (activeAssessment && finishedResult) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-6">
              <CircularProgress
                value={finishedResult.score}
                size={120}
                strokeWidth={10}
                color={
                  finishedResult.score >= 75
                    ? '#22C55E'
                    : finishedResult.score >= 50
                      ? '#F59E0B'
                      : '#EF4444'
                }
                sublabel="Score"
              />
              <div>
                <Badge variant={finishedResult.score >= 75 ? 'success' : 'warning'} className="mb-2">
                  <Award className="h-3.5 w-3.5" />
                  {finishedResult.score >= 75
                    ? 'Strong Performance'
                    : finishedResult.score >= 50
                      ? 'Solid Progress'
                      : 'Needs Practice'}
                </Badge>
                <h1 className="text-2xl font-bold text-text-primary">{activeAssessment.title}</h1>
                <p className="mt-1 text-sm text-text-secondary">
                  {finishedResult.correctCount} of {finishedResult.totalQuestions} correct · Completed
                  in {formatDuration(finishedResult.timeTakenSeconds)}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => startAssessment(activeAssessment)}
                iconLeft={<RotateCcw className="h-4 w-4" />}
              >
                Retake Quiz
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setActiveAssessment(null);
                  setFinishedResult(null);
                }}
              >
                All Assessments
              </Button>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-text-primary">Answer Review</h2>
          {activeAssessment.questions.map((q, i) => {
            const chosen = finishedResult.answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <Card key={q.id} className="p-5">
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-text-primary">
                      Q{i + 1}. {q.question}
                    </p>
                    {q.code && (
                      <pre className="mt-2.5 overflow-x-auto rounded-lg border border-border-subtle bg-bg-primary p-3 text-xs text-[#E2E8F0]">
                        {q.code}
                      </pre>
                    )}
                    <div className="mt-3 space-y-1 text-xs">
                      <p className="text-text-secondary">
                        Your answer:{' '}
                        <span className={isCorrect ? 'text-[#4ADE80] font-semibold' : 'text-[#F87171] font-semibold'}>
                          {chosen !== undefined ? q.options[chosen] : 'Unanswered'}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-text-secondary">
                          Correct answer:{' '}
                          <span className="text-[#4ADE80] font-semibold">
                            {q.options[q.correctIndex]}
                          </span>
                        </p>
                      )}
                      <p className="mt-2 rounded-lg bg-bg-primary/60 p-2.5 text-text-secondary leading-relaxed">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // Active Quiz Runner
  if (activeAssessment) {
    const q = activeAssessment.questions[currentIdx];
    const total = activeAssessment.questions.length;
    const answeredCount = Object.keys(answers).length;
    const isFlagged = flagged.includes(q.id);
    const lowTime = timeLeft < 60;

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
        {/* Top bar */}
        <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-base font-bold text-text-primary">{activeAssessment.title}</h1>
            <p className="text-xs text-text-secondary">
              Question {currentIdx + 1} of {total} · {answeredCount} answered
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-bold tabular-nums ${
                lowTime
                  ? 'border-[#EF4444]/40 bg-[#EF4444]/15 text-[#F87171]'
                  : 'border-border-subtle bg-bg-primary text-[#06B6D4]'
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatDuration(timeLeft)}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setActiveAssessment(null)}
            >
              Exit
            </Button>
          </div>
        </Card>

        <ProgressBar value={Math.round(((currentIdx + 1) / total) * 100)} heightClass="h-2" />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Question Card */}
          <Card className="p-6 lg:col-span-9">
            <div className="flex items-start justify-between gap-3">
              <Badge variant="purple">Question {currentIdx + 1}</Badge>
              <button
                onClick={() =>
                  setFlagged((prev) =>
                    prev.includes(q.id) ? prev.filter((id) => id !== q.id) : [...prev, q.id]
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isFlagged
                    ? 'border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]'
                    : 'border-border-subtle text-text-muted hover:text-text-primary'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {isFlagged ? 'Flagged' : 'Flag'}
              </button>
            </div>

            <h2 className="mt-4 text-lg font-semibold leading-snug text-text-primary">
              {q.question}
            </h2>
            {q.code && (
              <pre className="mt-4 overflow-x-auto rounded-xl border border-border-subtle bg-bg-primary p-4 text-xs leading-relaxed text-[#E2E8F0]">
                {q.code}
              </pre>
            )}

            <div className="mt-5 space-y-2.5">
              {q.options.map((opt, idx) => {
                const selected = answers[q.id] === idx;
                return (
                  <button
                    key={opt}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all ${
                      selected
                        ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-text-primary shadow-[inset_0_0_0_1px_rgba(139,92,246,0.3)]'
                        : 'border-border-subtle bg-bg-primary/50 text-text-secondary hover:border-border-strong hover:text-text-primary'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                        selected
                          ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                          : 'border-border-strong text-text-muted'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-5">
              <Button
                variant="secondary"
                size="sm"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                iconLeft={<ArrowLeft className="h-4 w-4" />}
              >
                Previous
              </Button>
              {currentIdx < total - 1 ? (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Next Question
                </Button>
              ) : (
                <Button variant="cyan" size="sm" onClick={submitAssessment}>
                  Submit Assessment
                </Button>
              )}
            </div>
          </Card>

          {/* Question Navigator */}
          <Card className="p-5 lg:col-span-3 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-text-primary mb-3">Question Navigator</p>
              <div className="grid grid-cols-5 gap-2">
                {activeAssessment.questions.map((item, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAns = answers[item.id] !== undefined;
                  const isFlg = flagged.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-lg border text-xs font-semibold transition-colors ${
                        isCurrent
                          ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white'
                          : isFlg
                            ? 'border-[#F59E0B]/60 bg-[#F59E0B]/15 text-[#FBBF24]'
                            : isAns
                              ? 'border-[#22C55E]/40 bg-[#22C55E]/15 text-[#4ADE80]'
                              : 'border-border-subtle bg-bg-primary text-text-secondary hover:border-border-strong'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-border-subtle pt-4">
              <div className="flex justify-between text-xs text-text-muted">
                <span>Answered</span>
                <span className="font-semibold text-text-primary">
                  {answeredCount} / {total}
                </span>
              </div>
              <Button variant="primary" className="w-full" size="sm" onClick={submitAssessment}>
                Submit Assessment
              </Button>
            </div>
          </Card>
        </div>
      </motion.div>
    );
  }

  // Catalog View
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Skill Assessments"
        description="Validate your knowledge with timed interactive quizzes and feed results directly into your skill profile."
      />

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              categoryFilter === cat
                ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-text-primary'
                : 'border-border-subtle bg-bg-card text-text-secondary hover:border-border-strong'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((asm) => {
          const best = assessmentResults
            .filter((r) => r.assessmentId === asm.id)
            .sort((a, b) => b.score - a.score)[0];

          return (
            <Card key={asm.id} interactive className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="cyan">{asm.category}</Badge>
                  <Badge
                    variant={
                      asm.difficulty === 'Beginner'
                        ? 'success'
                        : asm.difficulty === 'Intermediate'
                          ? 'warning'
                          : 'danger'
                    }
                  >
                    {asm.difficulty}
                  </Badge>
                </div>
                <h2 className="mt-3 text-base font-bold text-text-primary">{asm.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                  {asm.description}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1">
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    {asm.questions.length} questions
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {asm.durationMinutes} min
                  </span>
                </div>

                {best && (
                  <div className="mt-4 rounded-xl border border-[#22C55E]/25 bg-[#22C55E]/10 px-3 py-2 text-xs text-[#4ADE80] flex items-center justify-between">
                    <span>Best score</span>
                    <span className="font-bold">{best.score}%</span>
                  </div>
                )}
              </div>

              <Button
                variant="primary"
                size="sm"
                className="mt-5 w-full"
                onClick={() => startAssessment(asm)}
                iconLeft={<Play className="h-3.5 w-3.5" />}
              >
                {best ? 'Retake Assessment' : 'Start Assessment'}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Recent Attempts Table */}
      <Card className="overflow-hidden">
        <div className="border-b border-border-subtle px-5 py-4">
          <h2 className="text-sm font-semibold text-text-primary">Recent Assessment History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border-subtle bg-bg-primary/40 text-[11px] uppercase tracking-wider text-text-muted">
                <th className="px-5 py-3 font-medium">Assessment</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Score</th>
                <th className="px-5 py-3 font-medium">Accuracy</th>
                <th className="px-5 py-3 font-medium">Duration</th>
                <th className="px-5 py-3 font-medium">Completed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {assessmentResults.map((r) => (
                <tr key={r.id} className="hover:bg-bg-hover/60">
                  <td className="px-5 py-3.5 font-semibold text-text-primary">
                    {r.assessmentTitle}
                  </td>
                  <td className="px-5 py-3.5 text-text-secondary">{r.category}</td>
                  <td className="px-5 py-3.5">
                    <Badge variant={r.score >= 75 ? 'success' : r.score >= 55 ? 'warning' : 'danger'}>
                      {r.score}%
                    </Badge>
                  </td>
                  <td className="px-5 py-3.5 text-text-secondary">
                    {r.correctCount}/{r.totalQuestions}
                  </td>
                  <td className="px-5 py-3.5 text-text-secondary">
                    {formatDuration(r.timeTakenSeconds)}
                  </td>
                  <td className="px-5 py-3.5 text-text-muted">{r.completedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
};
