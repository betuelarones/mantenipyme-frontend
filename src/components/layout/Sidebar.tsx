import {
  ClipboardList,
  Gauge,
  LayoutDashboard,
  LogOut,
  PackageOpen,
  UsersRound,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';
import type { UserRole } from '../../types';

export interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const navigationByRole: Record<UserRole, NavigationItem[]> = {
  MANAGER: [
    { label: 'Resumen', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Equipos', path: '/equipment', icon: PackageOpen },
    { label: 'Planes preventivos', path: '/maintenance-plans', icon: ClipboardList },
    { label: 'Incidencias', path: '/incidents', icon: Wrench },
    { label: 'Indicadores', path: '/metrics', icon: Gauge },
    { label: 'Usuarios', path: '/users', icon: UsersRound },
  ],
  OPERATOR: [
    { label: 'Equipos', path: '/equipment', icon: PackageOpen },
    { label: 'Reportar incidencia', path: '/report-incident', icon: ClipboardList },
    { label: 'Mis reportes', path: '/incidents', icon: Wrench },
  ],
  TECHNICIAN: [
    { label: 'Equipos', path: '/equipment', icon: PackageOpen },
    { label: 'Mis incidencias', path: '/my-incidents', icon: Wrench },
  ],
};

const roleLabels: Record<UserRole, string> = {
  MANAGER: 'Gestor',
  OPERATOR: 'Operador',
  TECHNICIAN: 'Técnico',
};

interface SidebarProps {
  onSignOut: () => void;
}

export function Sidebar({ onSignOut }: SidebarProps) {
  const { user, role } = useAuthStore();

  if (!user || !role) {
    return null;
  }

  return (
    <aside className="hidden w-[260px] shrink-0 flex-col bg-slate px-4 py-5 text-white lg:flex">
      <div className="flex items-center gap-3 px-3">
        <span className="grid size-10 place-items-center rounded-xl bg-terracotta text-white">
          <Wrench aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="font-display text-sm font-bold tracking-tight">ManteniPyme</p>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-white/45">
            Gestión operativa
          </p>
        </div>
      </div>

      <div className="mt-12 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">
        Menú principal
      </div>
      <nav aria-label="Navegación principal" className="mt-3 grid gap-1">
        {navigationByRole[role].map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition ${isActive ? 'bg-white/12 text-white' : 'text-white/65 hover:bg-white/7 hover:text-white'}`
            }
          >
            <Icon aria-hidden="true" className="size-[18px]" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-3.5">
        <div className="flex items-center gap-3">
          <div className="grid size-9 shrink-0 place-items-center rounded-full bg-industrial text-sm font-bold text-white">
            {user.fullName.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.fullName}</p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/45">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              {roleLabels[role]}
            </p>
          </div>
        </div>
        <button
          className="mt-4 flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs font-medium text-white/60 transition hover:bg-white/8 hover:text-white"
          onClick={onSignOut}
          type="button"
        >
          <LogOut aria-hidden="true" className="size-3.5" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
