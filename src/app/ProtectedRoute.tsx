import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';
import type { UserRole } from '../types';

const roleHome: Record<UserRole, string> = {
  MANAGER: '/dashboard',
  OPERATOR: '/report-incident',
  TECHNICIAN: '/my-incidents',
};

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const location = useLocation();
  const { token, role } = useAuthStore();

  if (!token || !role) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={roleHome[role]} replace />;
  }

  return <Outlet />;
}
