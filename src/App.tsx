import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { ToastContainer } from './components/common/UI';
import { LandingPage } from './pages/Landing/LandingPage';
import { LoginPage } from './pages/Auth/LoginPage';
import { RegisterPage } from './pages/Auth/RegisterPage';
import { OnboardingPage } from './pages/Onboarding/OnboardingPage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { ResumeAnalysisPage } from './pages/ResumeAnalysis/ResumeAnalysisPage';
import { SkillGapPage } from './pages/SkillGap/SkillGapPage';
import { CareersPage } from './pages/Careers/CareersPage';
import { RoadmapPage } from './pages/Roadmap/RoadmapPage';
import { AssessmentsPage } from './pages/Assessments/AssessmentsPage';
import { ProgressPage } from './pages/Progress/ProgressPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { SettingsPage } from './pages/Settings/SettingsPage';

const AppRoutes: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/resume-analysis" element={<ResumeAnalysisPage />} />
          <Route path="/skill-gap" element={<SkillGapPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/assessments" element={<AssessmentsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
