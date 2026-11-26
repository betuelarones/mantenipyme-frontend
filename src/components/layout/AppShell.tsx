import { LogOut, Wrench } from 'lucide-react';
import { Outlet, useNavigate } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';
import { useAuthStore } from '../../store/auth.store';
import { queryClient } from '../../lib/queryClient';

const roleGreetings = {
  MANAGER: 'Panel de gestión',
  OPERATOR: 'Área de operaciones',
  TECHNICIAN: 'Espacio técnico',
} as const;

export function AppShell() {
  const navigate = useNavigate();
  const { user, role, clearSession } = useAuthStore();

  function signOut() {
    clearSession();
    queryClient.clear();
    navigate('/login', { replace: true });
  }

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar onSignOut={signOut} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-line bg-cream/95 px-4 backdrop-blur sm:px-7 lg:px-10">
          <div className="flex items-center gap-3 lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl bg-slate text-white">
              <Wrench aria-hidden="true" className="size-4" />
            </span>
            <span className="text-sm font-bold tracking-tight text-slate">
              ManteniPyme
            </span>
          </div>
          <div className="hidden lg:block">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
              {role ? roleGreetings[role] : 'Gestión de mantenimiento'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate">{user?.fullName}</p>
              <p className="text-xs text-muted">{user?.email}</p>
            </div>
            <button
              aria-label="Cerrar sesión"
              className="grid size-10 place-items-center rounded-xl border border-line bg-white text-muted transition hover:text-terracotta lg:hidden"
              onClick={signOut}
              type="button"
            >
              <LogOut aria-hidden="true" className="size-4" />
            </button>
            <div className="grid size-9 place-items-center rounded-full bg-[#d7b49c] text-sm font-bold text-slate sm:hidden">
              {user?.fullName.slice(0, 1).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 pb-28 pt-7 sm:px-7 sm:pt-9 lg:px-10 lg:pb-10">
          <div className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
