import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { Button, Card, DemoBanner, Logo, Modal } from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { mockLogin } from '../../services/apiClient';

interface LoginForm {
  email: string;
  password: string;
  remember: boolean;
}

export const LoginPage: React.FC = () => {
  const { login, addToast } = useApp();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: {
      email: 'aarav.sharma@student.edu',
      password: 'Password123',
      remember: true,
    },
  });

  const onSubmit = async (data: LoginForm) => {
    setServerError('');
    setLoading(true);
    try {
      await mockLogin(data.email, data.password);
      login(data.email);
      addToast({
        title: 'Welcome back!',
        description: 'Signed in to your SkillBridge AI preview workspace.',
        type: 'success',
      });
      navigate('/dashboard');
    } catch {
      setServerError('Unable to sign in right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-bg-primary px-4 py-12">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-45" />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full opacity-20 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #8B5CF6, #06B6D4 60%, transparent)' }}
      />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link to="/">
            <Logo />
          </Link>
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-text-primary">
            Sign in to your account
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            Continue closing your skill gaps and tracking your roadmap.
          </p>
        </div>

        <Card className="p-6 sm:p-7">
          <DemoBanner
            text="Frontend demo mode: authentication is simulated locally until the Spring Boot backend is connected."
            className="mb-5"
          />

          {serverError && (
            <div className="mb-4 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/10 px-3.5 py-2.5 text-xs text-[#F87171]">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Email address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type="email"
                  placeholder="you@university.edu"
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email address',
                    },
                  })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary pl-10 pr-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-[#F87171]">{errors.email.message}</p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-text-secondary">Password</label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-xs font-medium text-[#A78BFA] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Minimum 6 characters' },
                  })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary pl-10 pr-10 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-[#F87171]">{errors.password.message}</p>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer">
              <input
                type="checkbox"
                {...register('remember')}
                className="h-4 w-4 rounded border-border-strong bg-bg-primary accent-[#8B5CF6]"
              />
              Remember me on this device
            </label>

            <Button
              type="submit"
              loading={loading}
              className="w-full"
              size="lg"
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Sign in
            </Button>
          </form>

          <div className="mt-6 border-t border-border-subtle pt-5 text-center text-xs text-text-secondary">
            New to SkillBridge AI?{' '}
            <Link to="/register" className="font-semibold text-[#A78BFA] hover:underline">
              Create an account
            </Link>
          </div>
        </Card>

        <p className="mt-5 text-center text-xs text-text-muted">
          <Sparkles className="mr-1 inline h-3.5 w-3.5 text-[#06B6D4]" />
          <Link to="/" className="hover:text-text-primary">
            Back to landing page
          </Link>
        </p>
      </div>

      <Modal
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset your password"
        subtitle="We will simulate sending a password reset link"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <input
            type="email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="you@university.edu"
            className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary focus:border-[#8B5CF6] focus:outline-none"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setForgotOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setForgotOpen(false);
                addToast({
                  title: 'Reset flow simulated',
                  description: resetEmail
                    ? `Password reset email would be sent to ${resetEmail}.`
                    : 'Enter a valid email to receive a reset link once connected.',
                  type: 'info',
                });
                setResetEmail('');
              }}
            >
              Send reset link
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
