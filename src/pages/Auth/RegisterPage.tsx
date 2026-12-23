import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button, Card, DemoBanner, Logo } from '../../components/common/UI';
import { useApp } from '../../context/AppContext';
import { mockRegister } from '../../services/apiClient';

interface RegisterForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  college: string;
  course: string;
  graduationYear: string;
  acceptTerms: boolean;
}

export const RegisterPage: React.FC = () => {
  const { register: registerUser, addToast } = useApp();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: {
      graduationYear: '2027',
    },
  });

  const passwordVal = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    try {
      await mockRegister(data.fullName, data.email);
      registerUser({
        fullName: data.fullName,
        email: data.email,
        college: data.college,
        course: data.course,
        graduationYear: data.graduationYear,
      });
      addToast({
        title: 'Account created',
        description: "Let's personalize your career profile next.",
        type: 'success',
      });
      navigate('/onboarding');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-bg-primary px-4 py-12">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-45" />
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full opacity-20 blur-[110px]"
        style={{ background: 'radial-gradient(circle, #06B6D4, #8B5CF6 60%, transparent)' }}
      />

      <div className="relative z-10 w-full max-w-lg">
        <div className="mb-7 flex flex-col items-center text-center">
          <Link to="/">
            <Logo />
          </Link>
          <h1 className="mt-5 text-2xl font-bold tracking-tight text-text-primary">
            Create your student account
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary">
            Build your skill profile and unlock a personalized AI learning roadmap.
          </p>
        </div>

        <Card className="p-6 sm:p-7">
          <DemoBanner
            text="Simulated registration: profile data is saved locally in your browser."
            className="mb-5"
          />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Full name
                </label>
                <input
                  placeholder="Riya Patel"
                  {...register('fullName', { required: 'Full name is required' })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#F87171]">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="riya@college.edu"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Invalid email address',
                    },
                  })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#F87171]">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    {...register('password', {
                      required: 'Password is required',
                      minLength: { value: 8, message: 'Use at least 8 characters' },
                    })}
                    className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 pr-10 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                    aria-label="Toggle password visibility"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-[#F87171]">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Confirm password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Repeat password"
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: (v) => v === passwordVal || 'Passwords do not match',
                  })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-[#F87171]">{errors.confirmPassword.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                College / University name
              </label>
              <input
                placeholder="National Institute of Technology"
                {...register('college', { required: 'College name is required' })}
                className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
              />
              {errors.college && (
                <p className="mt-1 text-xs text-[#F87171]">{errors.college.message}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Course / Major
                </label>
                <input
                  placeholder="Computer Science & Engineering"
                  {...register('course', { required: 'Course is required' })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-muted focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.course && (
                  <p className="mt-1 text-xs text-[#F87171]">{errors.course.message}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Graduation year
                </label>
                <select
                  {...register('graduationYear', { required: 'Required' })}
                  className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3 text-sm text-text-primary focus:border-[#8B5CF6] focus:outline-none"
                >
                  {['2025', '2026', '2027', '2028', '2029', '2030'].map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-text-secondary cursor-pointer">
                <input
                  type="checkbox"
                  {...register('acceptTerms', {
                    required: 'Please accept the terms and conditions',
                  })}
                  className="mt-0.5 h-4 w-4 rounded border-border-strong accent-[#8B5CF6]"
                />
                <span>
                  I agree to the{' '}
                  <span className="text-text-primary underline decoration-dotted">
                    Terms of Service
                  </span>{' '}
                  and{' '}
                  <span className="text-text-primary underline decoration-dotted">
                    Privacy Policy
                  </span>
                  .
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1 text-xs text-[#F87171]">{errors.acceptTerms.message}</p>
              )}
            </div>

            <Button
              type="submit"
              loading={loading}
              className="w-full"
              size="lg"
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Continue to onboarding
            </Button>
          </form>

          <div className="mt-6 border-t border-border-subtle pt-5 text-center text-xs text-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#A78BFA] hover:underline">
              Sign in
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
