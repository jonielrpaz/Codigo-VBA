import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { ProjectFormPage } from '../features/projects/ProjectFormPage';
import { TechnicalBasePage } from '../features/technical-base/TechnicalBasePage';
import { ResultsPage } from '../features/results/ResultsPage';
import { ReportPage } from '../features/report/ReportPage';
import { ImportPage } from '../features/import/ImportPage';
import { LoginPage } from '../features/login/LoginPage';
import { useAuthStore } from '../store/authStore';

const Protected = ({ children }: { children: JSX.Element }) => {
  const token = useAuthStore((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
};

export const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      element={
        <Protected>
          <AppLayout />
        </Protected>
      }
    >
      <Route path="/" element={<DashboardPage />} />
      <Route path="/projects" element={<ProjectFormPage />} />
      <Route path="/technical-base" element={<TechnicalBasePage />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/report" element={<ReportPage />} />
      <Route path="/import" element={<ImportPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
