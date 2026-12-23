import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Clock,
  GitCompare,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Modal,
  PageHeader,
  ProgressBar,
} from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { CareerDomain, CareerRole } from '../../types';
import { computeCareerMatch } from '../../utils/helpers';

const DOMAINS: ('All' | CareerDomain)[] = [
  'All',
  'Full Stack Development',
  'Software Engineering',
  'AI and Machine Learning',
  'Data Science',
  'Cloud Computing',
  'Cybersecurity',
  'DevOps and MLOps',
];

export const CareersPage: React.FC = () => {
  const { careers, skills, targetCareer, setTargetCareer, addToast } = useApp();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role');

  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState<'All' | CareerDomain>('All');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [detailRole, setDetailRole] = useState<CareerRole | null>(() =>
    initialRole ? careers.find((c) => c.id === initialRole) ?? null : null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return careers.filter((c) => {
      const matchesDomain = domain === 'All' || c.domain === domain;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.domain.toLowerCase().includes(q) ||
        c.requiredSkills.some((s) => s.name.toLowerCase().includes(q));
      return matchesDomain && matchesQuery;
    });
  }, [careers, domain, search]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        addToast({
          title: 'Comparison limit reached',
          description: 'You can compare up to 3 career roles at once.',
          type: 'warning',
        });
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedRoles = careers.filter((c) => compareIds.includes(c.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      <PageHeader
        title="Career Explorer"
        description="Discover high-growth roles, inspect required skills, compare paths side-by-side, and set your target career."
        actions={
          <Button
            variant={compareIds.length >= 2 ? 'primary' : 'secondary'}
            size="sm"
            disabled={compareIds.length < 2}
            onClick={() => setCompareOpen(true)}
            iconLeft={<GitCompare className="h-4 w-4" />}
          >
            Compare Roles ({compareIds.length}/3)
          </Button>
        }
      />

      {/* Search & Domain Filters */}
      <Card className="p-4 space-y-4">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles, domains, or skills (e.g. Docker, Python)…"
            className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map((d) => (
            <button
              key={d}
              onClick={() => setDomain(d)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                domain === d
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/20 text-text-primary'
                  : 'border-border-subtle bg-bg-primary text-text-secondary hover:border-border-strong'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </Card>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title="No career roles found"
          description="Try clearing your search keyword or switching to another domain filter."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearch('');
                setDomain('All');
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((role) => {
            const match = computeCareerMatch(skills, role);
            const isTarget = role.id === targetCareer.id;
            const inCompare = compareIds.includes(role.id);

            return (
              <Card
                key={role.id}
                interactive
                className={`flex flex-col justify-between p-5 ${
                  isTarget ? 'border-[#8B5CF6]/55 shadow-glow' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Badge variant={isTarget ? 'purple' : 'cyan'}>{role.domain}</Badge>
                    <button
                      onClick={() => toggleCompare(role.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors ${
                        inCompare
                          ? 'border-[#06B6D4] bg-[#06B6D4]/20 text-[#67E8F9]'
                          : 'border-border-subtle text-text-muted hover:text-text-primary'
                      }`}
                    >
                      {inCompare ? <Check className="h-3 w-3" /> : <GitCompare className="h-3 w-3" />}
                      {inCompare ? 'Selected' : 'Compare'}
                    </button>
                  </div>

                  <h2 className="mt-3 text-base font-bold text-text-primary">{role.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                    {role.shortDescription}
                  </p>

                  {/* Match Bar */}
                  <div className="mt-4 rounded-xl border border-border-subtle bg-bg-primary/50 p-3">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-text-secondary">Your current match</span>
                      <span className="font-bold text-text-primary">{match}%</span>
                    </div>
                    <ProgressBar value={match} heightClass="h-1.5" />
                  </div>

                  {/* Quick Stats */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-text-secondary">
                    <span className="inline-flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5 text-[#4ADE80]" />
                      {role.demandLevel} demand
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#06B6D4]" />
                      {role.timeToReady}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-text-primary">{role.avgSalary}</p>

                  {/* Skills chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {role.requiredSkills.slice(0, 5).map((s) => (
                      <Badge key={s.name}>{s.name}</Badge>
                    ))}
                    {role.requiredSkills.length > 5 && (
                      <Badge>+{role.requiredSkills.length - 5} more</Badge>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-border-subtle pt-4">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => setDetailRole(role)}
                  >
                    Details
                  </Button>
                  <Button
                    variant={isTarget ? 'outline' : 'primary'}
                    size="sm"
                    className="flex-1"
                    disabled={isTarget}
                    onClick={() => setTargetCareer(role.id)}
                    iconLeft={
                      isTarget ? (
                        <Check className="h-3.5 w-3.5 text-[#4ADE80]" />
                      ) : (
                        <Target className="h-3.5 w-3.5" />
                      )
                    }
                  >
                    {isTarget ? 'Target Role' : 'Set Target'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Role Detail Modal */}
      <Modal
        open={!!detailRole}
        onClose={() => setDetailRole(null)}
        title={detailRole?.title ?? ''}
        subtitle={detailRole?.domain}
        maxWidth="max-w-2xl"
      >
        {detailRole && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-text-secondary">
              {detailRole.description}
            </p>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-border-subtle bg-bg-primary/60 p-3">
                <p className="text-[11px] text-text-muted">Avg. Compensation</p>
                <p className="mt-1 text-xs font-bold text-text-primary">{detailRole.avgSalary}</p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-bg-primary/60 p-3">
                <p className="text-[11px] text-text-muted">Open Roles</p>
                <p className="mt-1 text-xs font-bold text-[#4ADE80]">{detailRole.openRolesCount}</p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-bg-primary/60 p-3">
                <p className="text-[11px] text-text-muted">Prep Estimate</p>
                <p className="mt-1 text-xs font-bold text-[#67E8F9]">{detailRole.timeToReady}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                Required Skill Benchmarks
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {detailRole.requiredSkills.map((sk) => (
                  <div
                    key={sk.name}
                    className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/50 px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-text-primary">{sk.name}</span>
                    <span className="text-[#06B6D4] font-semibold">{sk.required}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                Key Responsibilities
              </h3>
              <ul className="space-y-1.5 text-xs text-text-secondary list-disc pl-4">
                {detailRole.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                Sample Hiring Companies
              </h3>
              <div className="flex flex-wrap gap-2">
                {detailRole.sampleCompanies.map((comp) => (
                  <Badge key={comp} variant="default">
                    {comp}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-border-subtle pt-4">
              <Button variant="ghost" size="sm" onClick={() => setDetailRole(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setTargetCareer(detailRole.id);
                  setDetailRole(null);
                }}
                iconLeft={<Sparkles className="h-4 w-4" />}
              >
                Select as Target Career
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Compare Roles Modal */}
      <Modal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Compare Career Roles"
        subtitle="Side-by-side comparison against your current skill profile"
        maxWidth="max-w-4xl"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="py-3 pr-4 text-text-muted font-medium">Attribute</th>
                {comparedRoles.map((r) => (
                  <th key={r.id} className="px-4 py-3 text-sm font-bold text-text-primary min-w-[190px]">
                    {r.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              <tr>
                <td className="py-3 pr-4 text-text-muted">Your Match</td>
                {comparedRoles.map((r) => {
                  const m = computeCareerMatch(skills, r);
                  return (
                    <td key={r.id} className="px-4 py-3">
                      <span className="font-bold text-[#06B6D4]">{m}%</span>
                      <ProgressBar value={m} heightClass="h-1.5" className="mt-1.5" />
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-text-muted">Domain</td>
                {comparedRoles.map((r) => (
                  <td key={r.id} className="px-4 py-3 text-text-secondary">
                    {r.domain}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-text-muted">Salary Range</td>
                {comparedRoles.map((r) => (
                  <td key={r.id} className="px-4 py-3 font-medium text-text-primary">
                    {r.avgSalary}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-text-muted">Time to Ready</td>
                {comparedRoles.map((r) => (
                  <td key={r.id} className="px-4 py-3 text-text-secondary">
                    {r.timeToReady}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-text-muted">Demand</td>
                {comparedRoles.map((r) => (
                  <td key={r.id} className="px-4 py-3">
                    <Badge variant="success">{r.demandLevel}</Badge>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 text-text-muted align-top">Top Skills</td>
                {comparedRoles.map((r) => (
                  <td key={r.id} className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {r.requiredSkills.map((sk) => (
                        <Badge key={sk.name}>{sk.name}</Badge>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-4 pr-4" />
                {comparedRoles.map((r) => (
                  <td key={r.id} className="px-4 py-4">
                    <Button
                      variant={r.id === targetCareer.id ? 'outline' : 'primary'}
                      size="sm"
                      disabled={r.id === targetCareer.id}
                      onClick={() => {
                        setTargetCareer(r.id);
                        setCompareOpen(false);
                      }}
                    >
                      {r.id === targetCareer.id ? 'Current Target' : 'Choose Role'}
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Modal>
    </motion.div>
  );
};
