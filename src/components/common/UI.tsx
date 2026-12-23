import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, Sparkles, X, AlertTriangle } from 'lucide-react';
import { cn } from '../../utils/cn';
import { SkillStatus, ToastMessage } from '../../types';

export const Logo: React.FC<{ compact?: boolean; className?: string }> = ({
  compact = false,
  className,
}) => (
  <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
    <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] shadow-glow">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-white"
        aria-hidden="true"
      >
        <path
          d="M4 17C6.2 10.8 9.2 8 12 8C14.8 8 17.8 10.8 20 17"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M7 17L12 12L17 17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
        <circle cx="12" cy="7.5" r="2" fill="currentColor" />
      </svg>
    </div>
    {!compact && (
      <div className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-tight text-text-primary">
          SkillBridge <span className="text-[#8B5CF6]">AI</span>
        </span>
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-text-muted">
          Career Intelligence
        </span>
      </div>
    )}
  </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'cyan';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  iconLeft,
  iconRight,
  className,
  children,
  disabled,
  ...props
}) => {
  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#8B5CF6] text-white hover:bg-[#7C3AED] active:scale-[0.99] shadow-[0_1px_2px_rgba(0,0,0,0.35),0_8px_20px_-8px_rgba(139,92,246,0.65)]',
    cyan: 'bg-[#06B6D4] text-[#082F49] font-semibold hover:bg-[#22D3EE] active:scale-[0.99]',
    secondary:
      'bg-bg-elevated text-text-primary border border-border-subtle hover:bg-bg-hover hover:border-border-strong',
    outline:
      'bg-transparent text-text-primary border border-border-subtle hover:bg-bg-hover hover:border-border-strong',
    ghost: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-hover',
    danger: 'bg-[#EF4444]/15 text-[#F87171] border border-[#EF4444]/30 hover:bg-[#EF4444]/25',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
    md: 'h-10 px-4 text-sm rounded-xl gap-2',
    lg: 'h-11 px-5 text-sm rounded-xl gap-2',
  };

  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        iconLeft
      )}
      {children}
      {!loading && iconRight}
    </button>
  );
};

export const Card: React.FC<
  React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }
> = ({ className, interactive = false, children, ...props }) => (
  <div
    className={cn(
      'rounded-[14px] border border-border-subtle bg-bg-card shadow-card',
      interactive &&
        'transition-all duration-200 hover:border-[#8B5CF6]/40 hover:-translate-y-0.5',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const Badge: React.FC<{
  children: React.ReactNode;
  variant?: 'default' | 'purple' | 'cyan' | 'success' | 'warning' | 'danger';
  className?: string;
}> = ({ children, variant = 'default', className }) => {
  const styles = {
    default: 'bg-bg-elevated text-text-secondary border-border-subtle',
    purple: 'bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/30',
    cyan: 'bg-[#06B6D4]/15 text-[#67E8F9] border-[#06B6D4]/30',
    success: 'bg-[#22C55E]/15 text-[#4ADE80] border-[#22C55E]/30',
    warning: 'bg-[#F59E0B]/15 text-[#FBBF24] border-[#F59E0B]/30',
    danger: 'bg-[#EF4444]/15 text-[#F87171] border-[#EF4444]/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: SkillStatus }> = ({ status }) => {
  const variant =
    status === 'Good'
      ? 'success'
      : status === 'Improving'
        ? 'cyan'
        : status === 'Needs work'
          ? 'warning'
          : 'danger';

  const dotColor =
    status === 'Good'
      ? 'bg-[#22C55E]'
      : status === 'Improving'
        ? 'bg-[#06B6D4]'
        : status === 'Needs work'
          ? 'bg-[#F59E0B]'
          : 'bg-[#EF4444]';

  return (
    <Badge variant={variant}>
      <span className={cn('h-1.5 w-1.5 rounded-full', dotColor)} />
      {status}
    </Badge>
  );
};

export const ProgressBar: React.FC<{
  value: number;
  max?: number;
  target?: number;
  colorClass?: string;
  heightClass?: string;
  className?: string;
}> = ({
  value,
  max = 100,
  target,
  colorClass = 'bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]',
  heightClass = 'h-2',
  className,
}) => {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const targetPct = target !== undefined ? Math.max(0, Math.min(100, (target / max) * 100)) : null;

  return (
    <div
      className={cn(
        'relative w-full overflow-visible rounded-full bg-bg-elevated',
        heightClass,
        className
      )}
    >
      <div
        className={cn('h-full rounded-full transition-all duration-500 ease-out', colorClass)}
        style={{ width: `${pct}%` }}
      />
      {targetPct !== null && (
        <div
          title={`Target: ${target}%`}
          className="absolute -top-0.5 bottom-[-2px] w-[2px] rounded-full bg-text-primary/80"
          style={{ left: `${targetPct}%` }}
        />
      )}
    </div>
  );
};

export const CircularProgress: React.FC<{
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  color?: string;
}> = ({
  value,
  size = 112,
  strokeWidth = 9,
  label,
  sublabel,
  color = '#8B5CF6',
}) => {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.max(0, Math.min(100, value)) / 100) * circ;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-bg-elevated"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-bold text-text-primary leading-none">
          {label ?? `${value}%`}
        </span>
        {sublabel && <span className="mt-1 text-[11px] text-text-secondary">{sublabel}</span>}
      </div>
    </div>
  );
};

export const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('skeleton rounded-xl', className)} />
);

export const EmptyState: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-border-strong bg-bg-card/50 px-6 py-14 text-center">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B5CF6]/10 text-[#A78BFA]">
      {icon}
    </div>
    <h3 className="text-base font-semibold text-text-primary">{title}</h3>
    <p className="mt-1.5 max-w-sm text-sm text-text-secondary">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const PageHeader: React.FC<{
  title: string;
  description: string;
  actions?: React.ReactNode;
  badge?: React.ReactNode;
}> = ({ title, description, actions, badge }) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      {badge && <div className="mb-2">{badge}</div>}
      <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-[26px]">
        {title}
      </h1>
      <p className="mt-1 text-sm text-text-secondary">{description}</p>
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
  </div>
);

export const DemoBanner: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => (
  <div
    className={cn(
      'flex items-center gap-2.5 rounded-xl border border-[#06B6D4]/25 bg-[#06B6D4]/10 px-3.5 py-2.5 text-xs text-text-secondary',
      className
    )}
  >
    <Sparkles className="h-4 w-4 shrink-0 text-[#06B6D4]" />
    <span>{text}</span>
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}> = ({ open, onClose, title, subtitle, maxWidth = 'max-w-xl', children }) => (
  <AnimatePresence>
    {open && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.18 }}
          className={cn(
            'relative z-10 w-full rounded-[16px] border border-border-subtle bg-bg-card shadow-2xl overflow-hidden',
            maxWidth
          )}
        >
          <div className="flex items-start justify-between border-b border-border-subtle px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-text-primary">{title}</h2>
              {subtitle && <p className="mt-0.5 text-xs text-text-secondary">{subtitle}</p>}
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg p-1.5 text-text-secondary transition-colors hover:bg-bg-hover hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-[80vh] overflow-y-auto p-5">{children}</div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const ToastContainer: React.FC<{
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}> = ({ toasts, onDismiss }) => (
  <div className="fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0 pointer-events-none">
    <AnimatePresence>
      {toasts.map((toast) => {
        const icon =
          toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />
          ) : toast.type === 'error' ? (
            <AlertCircle className="h-4 w-4 text-[#EF4444]" />
          ) : toast.type === 'warning' ? (
            <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
          ) : (
            <Info className="h-4 w-4 text-[#06B6D4]" />
          );

        return (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-border-strong bg-bg-card px-4 py-3 shadow-2xl"
          >
            <div className="mt-0.5 shrink-0">{icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text-primary">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-text-secondary">{toast.description}</p>
              )}
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="rounded-md p-1 text-text-muted hover:bg-bg-hover hover:text-text-primary"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        );
      })}
    </AnimatePresence>
  </div>
);
