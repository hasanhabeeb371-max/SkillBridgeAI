import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileSearch,
  Layers,
  Map as MapIcon,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { Badge, Button, Card, Logo, ProgressBar, StatusBadge } from '../../components/common/UI';
import { FAQS, TESTIMONIALS } from '../../data/mockData';

const BENEFITS = [
  {
    icon: Target,
    title: 'Zero guesswork on what to learn',
    desc: 'Benchmark your exact technical proficiency against real industry expectations for your target role.',
  },
  {
    icon: Zap,
    title: 'Built for modern student workflows',
    desc: 'Go from uploading your resume to an actionable week-by-week roadmap in under two minutes.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent, verifiable progress',
    desc: 'Validate skills through timed assessments and watch your career readiness climb over time.',
  },
];

const HOW_STEPS = [
  {
    step: '01',
    title: 'Upload your resume & profile',
    desc: 'Share your education, projects, and current skills—or drop in a PDF/DOCX resume for instant structured parsing.',
    icon: FileSearch,
  },
  {
    step: '02',
    title: 'Select your target career',
    desc: 'Explore Full Stack, AI/ML, Data Science, Cloud, DevOps, and Cybersecurity paths with clear skill bars.',
    icon: Briefcase,
  },
  {
    step: '03',
    title: 'Inspect your skill gap matrix',
    desc: 'See mastered skills, improving areas, and missing competencies prioritized by interview impact.',
    icon: BarChart3,
  },
  {
    step: '04',
    title: 'Follow your roadmap & test',
    desc: 'Complete curated milestones, take timed assessments, and track readiness analytics every week.',
    icon: TrendingUp,
  },
];

const FEATURES = [
  {
    icon: FileSearch,
    title: 'AI Resume Analysis',
    desc: 'Extract education, technical skills, projects, and ATS completeness tips from PDF or DOCX uploads.',
    accent: 'text-[#A78BFA] bg-[#8B5CF6]/15',
  },
  {
    icon: Target,
    title: 'Skill Gap Matrix',
    desc: 'Side-by-side radar and bar charts comparing your current scores against role-specific benchmarks.',
    accent: 'text-[#67E8F9] bg-[#06B6D4]/15',
  },
  {
    icon: Briefcase,
    title: 'Career Explorer',
    desc: 'Search by domain, inspect responsibilities and salary bands, and compare up to three roles side-by-side.',
    accent: 'text-[#4ADE80] bg-[#22C55E]/15',
  },
  {
    icon: MapIcon,
    title: 'Personalized Roadmap',
    desc: 'Structured timeline of phases, topics, and hand-picked learning resources with persistent completion.',
    accent: 'text-[#FBBF24] bg-[#F59E0B]/15',
  },
  {
    icon: ClipboardCheck,
    title: 'Timed Skill Assessments',
    desc: 'Interactive quiz engine with live countdown, question navigation, instant scoring, and explanations.',
    accent: 'text-[#A78BFA] bg-[#8B5CF6]/15',
  },
  {
    icon: Layers,
    title: 'Progress Analytics',
    desc: 'Weekly study cadence, monthly readiness trends, assessment history, and completed milestone logs.',
    accent: 'text-[#67E8F9] bg-[#06B6D4]/15',
  },
];

const SAMPLE_GAP_PREVIEW = [
  { skill: 'Java', current: 85, required: 90, status: 'Good' as const },
  { skill: 'DSA', current: 45, required: 90, status: 'Needs work' as const },
  { skill: 'SQL', current: 70, required: 80, status: 'Improving' as const },
  { skill: 'Spring Boot', current: 20, required: 85, status: 'Missing' as const },
  { skill: 'React', current: 60, required: 80, status: 'Improving' as const },
];

const SAMPLE_ROADMAP_PREVIEW = [
  { title: 'Java Fundamentals', state: 'Completed', duration: '2 wks' },
  { title: 'Object-Oriented Programming', state: 'Completed', duration: '2 wks' },
  { title: 'Data Structures & Algorithms', state: 'In progress', duration: '4 wks' },
  { title: 'Spring Boot & REST APIs', state: 'Upcoming', duration: '3 wks' },
  { title: 'React & Full Stack Projects', state: 'Upcoming', duration: '3 wks' },
];

export const LandingPage: React.FC = () => {
  const [mobileNav, setMobileNav] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div id="home" className="min-h-screen bg-bg-primary text-text-primary">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-text-secondary md:flex">
            <a href="#home" className="hover:text-text-primary transition-colors">
              Home
            </a>
            <a href="#features" className="hover:text-text-primary transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-text-primary transition-colors">
              How It Works
            </a>
            <a href="#about" className="hover:text-text-primary transition-colors">
              About
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm" iconRight={<ArrowRight className="h-3.5 w-3.5" />}>
                Get Started
              </Button>
            </Link>
          </div>

          <button
            onClick={() => setMobileNav((v) => !v)}
            className="rounded-lg p-2 text-text-secondary hover:bg-bg-hover md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileNav && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-border-subtle bg-bg-secondary md:hidden"
            >
              <div className="flex flex-col gap-2 px-4 py-4">
                <a href="#home" onClick={() => setMobileNav(false)} className="rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-bg-hover hover:text-text-primary">
                  Home
                </a>
                <a href="#features" onClick={() => setMobileNav(false)} className="rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-bg-hover hover:text-text-primary">
                  Features
                </a>
                <a href="#how-it-works" onClick={() => setMobileNav(false)} className="rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-bg-hover hover:text-text-primary">
                  How It Works
                </a>
                <a href="#about" onClick={() => setMobileNav(false)} className="rounded-lg px-3 py-2 text-sm text-text-secondary hover:bg-bg-hover hover:text-text-primary">
                  About
                </a>
                <div className="mt-2 flex gap-2">
                  <Link to="/login" className="flex-1">
                    <Button variant="outline" className="w-full" size="sm">
                      Login
                    </Button>
                  </Link>
                  <Link to="/register" className="flex-1">
                    <Button variant="primary" className="w-full" size="sm">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border-subtle">
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-70" />
        <div
          className="pointer-events-none absolute left-1/2 top-[-120px] h-[460px] w-[780px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, #8B5CF6 0%, #06B6D4 55%, transparent 75%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center"
          >
            <Badge variant="purple" className="mb-5 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" />
              AI Career Intelligence · Version 1.0
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[58px] lg:leading-[1.08]">
              Your Skills Are Your Future.{' '}
              <span className="text-gradient">Let&apos;s Build Them.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Bridge Your Skills. Build Your Future. SkillBridge AI helps students uncover the exact
              gap between classroom learning and industry expectations—with resume analysis, smart
              roadmaps, and interactive assessments.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/dashboard">
                <Button
                  size="lg"
                  variant="primary"
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Analyze My Skills
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="secondary">
                  Explore Features
                </Button>
              </a>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              Instant interactive workspace · Explore all 13 pages with realistic demo data
            </p>
          </motion.div>

          {/* Interactive Dashboard Preview Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mx-auto mt-14 max-w-5xl"
          >
            <div className="overflow-hidden rounded-[18px] border border-border-strong bg-bg-secondary shadow-[0_32px_80px_-24px_rgba(0,0,0,0.75)]">
              <div className="flex items-center justify-between border-b border-border-subtle bg-bg-card/80 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/80" />
                  <span className="ml-3 text-[11px] font-medium text-text-muted">
                    app.skillbridge.ai / dashboard
                  </span>
                </div>
                <Badge variant="cyan" className="text-[10px]">
                  Full Stack Java Developer
                </Badge>
              </div>

              <div className="grid gap-4 p-5 md:grid-cols-12">
                <div className="md:col-span-4 space-y-3">
                  <div className="rounded-xl border border-border-subtle bg-bg-card p-4">
                    <p className="text-[11px] uppercase tracking-wider text-text-muted">
                      Career Readiness
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-3xl font-bold text-text-primary">73%</span>
                      <span className="text-xs font-medium text-[#22C55E]">+12% this month</span>
                    </div>
                    <ProgressBar value={73} className="mt-3" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-border-subtle bg-bg-card p-3.5">
                      <p className="text-[11px] text-text-muted">Mastered</p>
                      <p className="mt-1 text-xl font-bold text-text-primary">6</p>
                    </div>
                    <div className="rounded-xl border border-border-subtle bg-bg-card p-3.5">
                      <p className="text-[11px] text-text-muted">Missing</p>
                      <p className="mt-1 text-xl font-bold text-[#F59E0B]">2</p>
                    </div>
                  </div>
                  <div className="rounded-xl border border-border-subtle bg-bg-card p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-text-primary">Next Milestone</span>
                      <span className="text-[#A78BFA]">In progress</span>
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">
                      Data Structures &amp; Algorithms · Week 2 of 4
                    </p>
                  </div>
                </div>

                <div className="md:col-span-8 rounded-xl border border-border-subtle bg-bg-card p-4">
                  <div className="flex items-center justify-between mb-3.5">
                    <div>
                      <p className="text-xs font-semibold text-text-primary">
                        Skill Gap Benchmark Preview
                      </p>
                      <p className="text-[11px] text-text-muted">
                        Your current score vs industry target
                      </p>
                    </div>
                    <Link
                      to="/skill-gap"
                      className="text-xs font-medium text-[#06B6D4] hover:underline"
                    >
                      Open live view →
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {SAMPLE_GAP_PREVIEW.map((item) => (
                      <div key={item.skill} className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-3 font-medium text-text-primary truncate">
                          {item.skill}
                        </span>
                        <div className="col-span-5">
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
                        </div>
                        <span className="col-span-2 text-right font-medium tabular-nums text-text-secondary">
                          {item.current}% / {item.required}%
                        </span>
                        <div className="col-span-2 flex justify-end">
                          <StatusBadge status={item.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <Card key={b.title} className="p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#8B5CF6]/15 text-[#A78BFA]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-text-primary">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{b.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-border-subtle bg-bg-secondary/50 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="cyan" className="mb-3">
              How It Works
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              From scattered courses to interview-ready clarity
            </h2>
            <p className="mt-3 text-sm text-text-secondary sm:text-base">
              Four focused steps turn your current coursework into a targeted career launchpad.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.step} interactive className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-[#8B5CF6]">
                      STEP {s.step}
                    </span>
                    <Icon className="h-4 w-4 text-text-muted" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-text-primary">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{s.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="purple" className="mb-3">
            Platform Modules
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to close your skill gap
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Designed with the precision of modern SaaS products so you stay focused on learning.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} interactive className="p-6">
                <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${f.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-text-primary">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Roadmap Preview */}
      <section className="border-y border-border-subtle bg-bg-secondary/40 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <Badge variant="cyan" className="mb-3">
              Adaptive Roadmap
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight">
              A personalized learning timeline you can actually finish
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              Every missing or weak skill maps directly to curated milestones, practice labs, and
              portfolio projects. Mark tasks complete to recalculate your readiness score live.
            </p>
            <div className="mt-6">
              <Link to="/roadmap">
                <Button variant="secondary" iconRight={<ArrowRight className="h-4 w-4" />}>
                  Preview Roadmap
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 space-y-3">
              {SAMPLE_ROADMAP_PREVIEW.map((m, i) => (
                <div
                  key={m.title}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border-subtle bg-bg-primary/60 px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        m.state === 'Completed'
                          ? 'bg-[#22C55E]/20 text-[#4ADE80]'
                          : m.state === 'In progress'
                            ? 'bg-[#8B5CF6]/20 text-[#C4B5FD]'
                            : 'bg-bg-elevated text-text-muted'
                      }`}
                    >
                      {m.state === 'Completed' ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        i + 1
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-text-primary">{m.title}</p>
                      <p className="text-xs text-text-muted">{m.duration}</p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      m.state === 'Completed'
                        ? 'success'
                        : m.state === 'In progress'
                          ? 'purple'
                          : 'default'
                    }
                  >
                    {m.state}
                  </Badge>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by ambitious CS &amp; engineering students
          </h2>
          <p className="mt-3 text-sm text-text-secondary">
            Sample student outcomes illustrating the SkillBridge AI workflow.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Card key={t.author} className="flex flex-col justify-between p-6">
              <p className="text-sm leading-relaxed text-text-secondary">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] text-xs font-bold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary">{t.author}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Card key={item.q} className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-text-primary"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-text-muted transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-border-subtle px-5 py-4 text-sm leading-relaxed text-text-secondary">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[20px] border border-[#8B5CF6]/30 bg-gradient-to-br from-[#172033] via-[#131a2e] to-[#0e172a] px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to map your path to day-one readiness?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-text-secondary sm:text-base">
            Jump straight into the interactive dashboard or start with guided student onboarding.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/register">
              <Button size="lg" variant="primary" iconRight={<ArrowRight className="h-4 w-4" />}>
                Create Free Account
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="secondary">
                Explore Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-subtle bg-bg-secondary/60 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-text-secondary">
              Bridge Your Skills. Build Your Future. An AI-powered career development platform built
              for ambitious students.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Platform
            </p>
            <ul className="mt-3 space-y-2 text-sm text-text-secondary">
              <li><Link to="/dashboard" className="hover:text-text-primary">Dashboard</Link></li>
              <li><Link to="/resume-analysis" className="hover:text-text-primary">Resume Analysis</Link></li>
              <li><Link to="/skill-gap" className="hover:text-text-primary">Skill Gap Analysis</Link></li>
              <li><Link to="/careers" className="hover:text-text-primary">Career Explorer</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Account &amp; Contact
            </p>
            <ul className="mt-3 space-y-2 text-sm text-text-secondary">
              <li><Link to="/login" className="hover:text-text-primary">Login</Link></li>
              <li><Link to="/register" className="hover:text-text-primary">Register</Link></li>
              <li><Link to="/onboarding" className="hover:text-text-primary">Onboarding</Link></li>
              <li className="text-text-muted">hello@skillbridge.ai</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-border-subtle px-4 pt-6 text-xs text-text-muted sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 SkillBridge AI. Frontend preview build.</span>
          <span>Prepared for Java Spring Boot, MySQL &amp; Python AI integration</span>
        </div>
      </footer>
    </div>
  );
};
