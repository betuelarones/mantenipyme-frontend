import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { AppShell } from '../components/layout/AppShell';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { DashboardPage } from '../features/metrics/pages/DashboardPage';
import { MetricsPage } from '../features/metrics/pages/MetricsPage';
import { EquipmentListPage } from '../features/equipment/pages/EquipmentListPage';
import { EquipmentDetailPage } from '../features/equipment/pages/EquipmentDetailPage';
import { MaintenancePlansPage } from '../features/maintenance-plans/pages/MaintenancePlansPage';
import { IncidentsPage } from '../features/incidents/pages/IncidentsPage';
import { ReportIncidentPage } from '../features/incidents/pages/ReportIncidentPage';
import { MyIncidentsPage } from '../features/interventions/pages/MyIncidentsPage';
import { TechnicianIncidentPage } from '../features/interventions/pages/TechnicianIncidentPage';
import { useAuthStore } from '../store/auth.store';

function HomeRedirect() {
  const { token, role } = useAuthStore();

  if (!token || !role) {
    return <Navigate to="/login" replace />;
  }

  const destinations = {
    MANAGER: '/dashboard',
    OPERATOR: '/report-incident',
    TECHNICIAN: '/my-incidents',
  } as const;

  return <Navigate to={destinations[role]} replace />;
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <HomeRedirect /> },
          {
            element: <ProtectedRoute allowedRoles={['MANAGER']} />,
            children: [
              { path: 'dashboard', element: <DashboardPage /> },
              { path: 'equipment', element: <EquipmentListPage /> },
              { path: 'equipment/:id', element: <EquipmentDetailPage /> },
              {
                path: 'maintenance-plans',
                element: <MaintenancePlansPage />,
              },
              { path: 'incidents', element: <IncidentsPage /> },
              { path: 'metrics', element: <MetricsPage /> },
            ],
          },
          {
            element: <ProtectedRoute allowedRoles={['OPERATOR']} />,
            children: [
              { path: 'report-incident', element: <ReportIncidentPage /> },
            ],
          },
          {
            element: <ProtectedRoute allowedRoles={['TECHNICIAN']} />,
            children: [
              { path: 'my-incidents', element: <MyIncidentsPage /> },
              {
                path: 'my-incidents/:id',
                element: <TechnicianIncidentPage />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
