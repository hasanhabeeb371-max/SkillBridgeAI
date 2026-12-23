import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Lock, LogOut, Moon, RotateCcw, Shield, Sun, User } from 'lucide-react';
import { Button, Card, DemoBanner, PageHeader } from '../../components/common/UI';
import { useApp } from '../../context/AppContext';

const ToggleRow: React.FC<{
  title: string;
  desc: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}> = ({ title, desc, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-3.5">
    <div>
      <p className="text-sm font-medium text-text-primary">{title}</p>
      <p className="text-xs text-text-secondary">{desc}</p>
    </div>
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border border-transparent transition-colors ${
        checked ? 'bg-[#8B5CF6]' : 'bg-bg-elevated'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform mt-[1px] ${
          checked ? 'translate-x-[21px]' : 'translate-x-[1px]'
        }`}
      />
    </button>
  </div>
);

export const SettingsPage: React.FC = () => {
  const { user, updateUser, settings, updateSettings, resetDemoData, logout, addToast } = useApp();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passError, setPassError] = useState('');

  const handleAccountSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ fullName, email });
    addToast({
      title: 'Account updated',
      description: 'Changes saved locally.',
      type: 'success',
    });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    if (newPass.length < 8) {
      setPassError('New password must be at least 8 characters.');
      return;
    }
    if (newPass !== confirmPass) {
      setPassError('New passwords do not match.');
      return;
    }
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    addToast({
      title: 'Password update simulated',
      description: 'Will persist once Spring Boot authentication is connected.',
      type: 'info',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6 max-w-4xl"
    >
      <PageHeader
        title="Settings"
        description="Configure your account, appearance, notifications, and privacy preferences."
      />

      <DemoBanner text="All settings persist in browser localStorage for this frontend preview." />

      {/* Appearance */}
      <Card className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Theme Appearance</h2>
            <p className="mt-0.5 text-xs text-text-secondary">
              Switch between SkillBridge AI dark navy mode and crisp light mode.
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-border-subtle bg-bg-primary p-1">
            <button
              onClick={() => updateSettings({ theme: 'dark' })}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                settings.theme === 'dark'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              Dark
            </button>
            <button
              onClick={() => updateSettings({ theme: 'light' })}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                settings.theme === 'light'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              Light
            </button>
          </div>
        </div>
      </Card>

      {/* Account details */}
      <Card className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <User className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-sm font-semibold text-text-primary">Account Details</h2>
        </div>
        <form onSubmit={handleAccountSave} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">Full name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit" variant="primary" size="sm">
              Update Account
            </Button>
          </div>
        </form>
      </Card>

      {/* Password */}
      <Card className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <Lock className="h-4 w-4 text-[#06B6D4]" />
          <h2 className="text-sm font-semibold text-text-primary">Change Password</h2>
        </div>
        <form onSubmit={handlePasswordChange} className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              Current password
            </label>
            <input
              type="password"
              value={currentPass}
              onChange={(e) => setCurrentPass(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              New password
            </label>
            <input
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              Confirm new
            </label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>
          {passError && (
            <p className="sm:col-span-3 text-xs text-[#F87171]">{passError}</p>
          )}
          <div className="sm:col-span-3 flex justify-end">
            <Button type="submit" variant="secondary" size="sm">
              Update Password
            </Button>
          </div>
        </form>
      </Card>

      {/* Notifications */}
      <Card className="p-6">
        <div className="mb-2 flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#A78BFA]" />
          <h2 className="text-sm font-semibold text-text-primary">Notification Preferences</h2>
        </div>
        <div className="divide-y divide-border-subtle">
          <ToggleRow
            title="Email notifications"
            desc="Receive updates when resume analyses or assessments finish."
            checked={settings.emailNotifications}
            onChange={(v) => updateSettings({ emailNotifications: v })}
          />
          <ToggleRow
            title="Weekly progress digest"
            desc="Summary of hours studied, streak status, and next roadmap priorities."
            checked={settings.weeklyDigest}
            onChange={(v) => updateSettings({ weeklyDigest: v })}
          />
          <ToggleRow
            title="Assessment reminders"
            desc="Gentle nudges to validate newly studied skills with a quick quiz."
            checked={settings.assessmentReminders}
            onChange={(v) => updateSettings({ assessmentReminders: v })}
          />
          <ToggleRow
            title="AI roadmap tips"
            desc="Suggestions when industry requirements shift for your target role."
            checked={settings.roadmapTips}
            onChange={(v) => updateSettings({ roadmapTips: v })}
          />
        </div>
      </Card>

      {/* Privacy */}
      <Card className="p-6">
        <div className="mb-2 flex items-center gap-2">
          <Shield className="h-4 w-4 text-[#4ADE80]" />
          <h2 className="text-sm font-semibold text-text-primary">Privacy &amp; Data</h2>
        </div>
        <div className="divide-y divide-border-subtle">
          <ToggleRow
            title="Public student profile"
            desc="Allow recruiters with your link to view verified skill scores."
            checked={settings.profilePublic}
            onChange={(v) => updateSettings({ profilePublic: v })}
          />
          <ToggleRow
            title="Share progress with mentors"
            desc="Let faculty advisors view milestone completion status."
            checked={settings.shareProgressWithMentors}
            onChange={(v) => updateSettings({ shareProgressWithMentors: v })}
          />
          <ToggleRow
            title="Anonymous learning analytics"
            desc="Help improve recommended roadmap pacing."
            checked={settings.analyticsOptIn}
            onChange={(v) => updateSettings({ analyticsOptIn: v })}
          />
        </div>
      </Card>

      {/* Danger / Session Actions */}
      <Card className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-text-primary">Session &amp; Demo Data</h2>
          <p className="text-xs text-text-secondary">
            Restore initial sample data or sign out of the current session.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={resetDemoData}
            iconLeft={<RotateCcw className="h-4 w-4" />}
          >
            Reset Demo Data
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            iconLeft={<LogOut className="h-4 w-4" />}
          >
            Log out
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
