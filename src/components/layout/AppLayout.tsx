import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Briefcase,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  Target,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { cn } from '../../utils/cn';
import { Button, Logo, Modal } from '../common/UI';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/resume-analysis', label: 'Resume Analysis', icon: FileText },
  { to: '/skill-gap', label: 'Skill Gap Analysis', icon: Target },
  { to: '/careers', label: 'Career Explorer', icon: Briefcase },
  { to: '/roadmap', label: 'Learning Roadmap', icon: MapIcon },
  { to: '/assessments', label: 'Assessments', icon: ClipboardCheck },
  { to: '/progress', label: 'My Progress', icon: TrendingUp },
];

const SECONDARY_ITEMS = [
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export const AppLayout: React.FC = () => {
  const {
    user,
    targetCareer,
    overallMatch,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    settings,
    updateSettings,
    logout,
    careers,
  } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const pages = [...NAV_ITEMS, ...SECONDARY_ITEMS].map((p) => ({
      title: p.label,
      subtitle: 'Page',
      to: p.to,
    }));
    const roleItems = careers.map((c) => ({
      title: c.title,
      subtitle: c.domain,
      to: `/careers?role=${c.id}`,
    }));
    const pool = [...pages, ...roleItems];
    if (!q) return pool.slice(0, 7);
    return pool.filter(
      (i) => i.title.toLowerCase().includes(q) || i.subtitle.toLowerCase().includes(q)
    );
  }, [careers, searchQuery]);

  const sidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          'flex h-16 items-center border-b border-border-subtle px-4',
          collapsed && !isMobile ? 'justify-center' : 'justify-between'
        )}
      >
        <Link to="/" className="focus:outline-none">
          <Logo compact={collapsed && !isMobile} />
        </Link>
        {isMobile && (
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-text-secondary hover:bg-bg-hover hover:text-text-primary"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div>
          {(!collapsed || isMobile) && (
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-text-muted">
              Workspace
            </p>
          )}
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  title={collapsed && !isMobile ? item.label : undefined}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                      collapsed && !isMobile && 'justify-center px-2',
                      isActive
                        ? 'bg-[#8B5CF6]/15 text-text-primary border border-[#8B5CF6]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                        : 'text-text-secondary border border-transparent hover:bg-bg-hover hover:text-text-primary'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={cn(
                          'h-[18px] w-[18px] shrink-0 transition-colors',
                          isActive
                            ? 'text-[#A78BFA]'
                            : 'text-text-muted group-hover:text-text-primary'
                        )}
                      />
                      {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>

        <div>
          {(!collapsed || isMobile) && (
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-text-muted">
              Account
            </p>
          )}
          <div className="space-y-1">
            {SECONDARY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  title={collapsed && !isMobile ? item.label : undefined}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150',
                      collapsed && !isMobile && 'justify-center px-2',
                      isActive
                        ? 'bg-[#8B5CF6]/15 text-text-primary border border-[#8B5CF6]/30'
                        : 'text-text-secondary border border-transparent hover:bg-bg-hover hover:text-text-primary'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={cn(
                          'h-[18px] w-[18px] shrink-0',
                          isActive
                            ? 'text-[#A78BFA]'
                            : 'text-text-muted group-hover:text-text-primary'
                        )}
                      />
                      {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Target role mini-card */}
      {(!collapsed || isMobile) && (
        <div className="border-t border-border-subtle p-3">
          <Link
            to="/skill-gap"
            className="block rounded-xl border border-border-subtle bg-bg-primary/60 p-3 transition-colors hover:border-[#8B5CF6]/40"
          >
            <div className="flex items-center justify-between text-[11px] text-text-muted">
              <span>Target Role</span>
              <span className="font-semibold text-[#06B6D4]">{overallMatch}% match</span>
            </div>
            <p className="mt-1 truncate text-xs font-semibold text-text-primary">
              {targetCareer.title}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-bg-elevated">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]"
                style={{ width: `${overallMatch}%` }}
              />
            </div>
          </Link>
        </div>
      )}

      {!isMobile && (
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex h-10 items-center justify-center gap-2 border-t border-border-subtle text-xs text-text-muted hover:bg-bg-hover hover:text-text-primary transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block border-r border-border-subtle bg-bg-secondary transition-all duration-200',
          collapsed ? 'lg:w-[74px]' : 'lg:w-[252px]'
        )}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -270 }}
              animate={{ x: 0 }}
              exit={{ x: -270 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 w-[264px] border-r border-border-subtle bg-bg-secondary"
            >
              {sidebarContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main area */}
      <div
        className={cn(
          'flex min-h-screen flex-1 flex-col transition-all duration-200 min-w-0',
          collapsed ? 'lg:pl-[74px]' : 'lg:pl-[252px]'
        )}
      >
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border-subtle bg-bg-secondary/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-text-secondary hover:bg-bg-hover hover:text-text-primary lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-full max-w-xs items-center gap-2 rounded-xl border border-border-subtle bg-bg-primary/60 px-3 text-xs text-text-muted transition-colors hover:border-border-strong sm:w-64 md:w-72"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Search skills, roles, pages…</span>
              <kbd className="ml-auto hidden rounded bg-bg-elevated px-1.5 py-0.5 text-[10px] font-medium text-text-muted sm:inline">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() =>
                updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })
              }
              title={`Switch to ${settings.theme === 'dark' ? 'light' : 'dark'} theme`}
              className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
              aria-label="Toggle theme"
            >
              {settings.theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              onClick={() => setHelpOpen(true)}
              className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
              aria-label="Help"
            >
              <HelpCircle className="h-[18px] w-[18px]" />
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-lg p-2 text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
                aria-label="Notifications"
              >
                <Bell className="h-[18px] w-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-[#8B5CF6] ring-2 ring-bg-secondary" />
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-[14px] border border-border-subtle bg-bg-card shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3">
                      <span className="text-sm font-semibold">Notifications</span>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllNotificationsRead}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#A78BFA] hover:underline"
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 divide-y divide-border-subtle overflow-y-auto">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={cn(
                            'flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-bg-hover',
                            !n.read && 'bg-[#8B5CF6]/[0.06]'
                          )}
                        >
                          <span
                            className={cn(
                              'mt-1.5 h-2 w-2 shrink-0 rounded-full',
                              n.type === 'warning'
                                ? 'bg-[#F59E0B]'
                                : n.type === 'success'
                                  ? 'bg-[#22C55E]'
                                  : 'bg-[#06B6D4]',
                              n.read && 'opacity-35'
                            )}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-text-primary truncate">
                                {n.title}
                              </p>
                              <span className="text-[10px] text-text-muted shrink-0">{n.time}</span>
                            </div>
                            <p className="mt-0.5 text-xs text-text-secondary leading-relaxed">
                              {n.message}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((o) => !o)}
                className="flex items-center gap-2.5 rounded-xl border border-transparent py-1 pl-1 pr-2 transition-colors hover:border-border-subtle hover:bg-bg-hover"
              >
                <div
                  className={cn(
                    'flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-white',
                    user.avatarAccent
                  )}
                >
                  {user.avatarInitials}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold leading-none text-text-primary">
                    {user.fullName}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-none text-text-muted">
                    {user.degree} · {user.graduationYear}
                  </p>
                </div>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    className="absolute right-0 mt-2 w-52 overflow-hidden rounded-[14px] border border-border-subtle bg-bg-card p-1.5 shadow-2xl"
                  >
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                    >
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                    <Link
                      to="/onboarding"
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-text-secondary hover:bg-bg-hover hover:text-text-primary"
                    >
                      <Target className="h-4 w-4" />
                      Redo Onboarding
                    </Link>
                    <div className="my-1 border-t border-border-subtle" />
                    <button
                      onClick={() => {
                        logout();
                        navigate('/login');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#F87171] hover:bg-[#EF4444]/10"
                    >
                      <LogOut className="h-4 w-4" />
                      Log out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main page content */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>

      {/* Quick Search Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Quick Jump"
        subtitle="Navigate to any workspace page or career path"
        maxWidth="max-w-lg"
      >
        <div className="relative mb-4">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a page or career role…"
            className="h-11 w-full rounded-xl border border-border-subtle bg-bg-primary pl-10 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
          />
        </div>
        <div className="space-y-1">
          {searchResults.length === 0 ? (
            <p className="py-6 text-center text-xs text-text-muted">No matching pages or roles.</p>
          ) : (
            searchResults.map((item) => (
              <button
                key={`${item.to}-${item.title}`}
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                  navigate(item.to);
                }}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-bg-hover"
              >
                <span className="text-sm font-medium text-text-primary">{item.title}</span>
                <span className="text-xs text-text-muted">{item.subtitle}</span>
              </button>
            ))
          )}
        </div>
      </Modal>

      {/* Help Modal */}
      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="SkillBridge AI Help Center"
        subtitle="Frontend preview · Ready for Spring Boot & Python AI integration"
      >
        <div className="space-y-4 text-sm text-text-secondary leading-relaxed">
          <p>
            Use the sidebar to move between <strong className="text-text-primary">Resume Analysis</strong>,{' '}
            <strong className="text-text-primary">Skill Gap Analysis</strong>,{' '}
            <strong className="text-text-primary">Career Explorer</strong>,{' '}
            <strong className="text-text-primary">Learning Roadmap</strong>, and timed{' '}
            <strong className="text-text-primary">Assessments</strong>.
          </p>
          <div className="rounded-xl border border-border-subtle bg-bg-primary/60 p-3.5 text-xs space-y-1.5">
            <p className="font-semibold text-text-primary">Keyboard shortcuts</p>
            <p>Press <kbd className="rounded bg-bg-elevated px-1.5 py-0.5">⌘K</kbd> or <kbd className="rounded bg-bg-elevated px-1.5 py-0.5">Ctrl+K</kbd> to open Quick Jump.</p>
            <p>Changes you make (skills, target career, roadmap status, theme) persist locally in your browser.</p>
          </div>
          <div className="flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setHelpOpen(false)}>
              Got it
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
