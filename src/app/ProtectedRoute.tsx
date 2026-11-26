import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { Spinner } from '../components/ui/Spinner';
import { authApi } from '../features/auth/api';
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
  const { token, role, setSession, clearSession } = useAuthStore();
  const sessionQuery = useQuery({
    queryKey: ['session', token],
    queryFn: authApi.me,
    enabled: Boolean(token),
    retry: false,
  });

  useEffect(() => {
    if (token && sessionQuery.data) setSession(token, sessionQuery.data);
    if (sessionQuery.isError) clearSession();
  }, [clearSession, sessionQuery.data, sessionQuery.isError, setSession, token]);

  if (!token || !role) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (sessionQuery.isPending) return <Spinner />;
  if (sessionQuery.isError || !sessionQuery.data) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const currentRole = sessionQuery.data.role;

  if (allowedRoles && !allowedRoles.includes(currentRole)) {
    return <Navigate to={roleHome[currentRole]} replace />;
  }

  return <Outlet />;
}
