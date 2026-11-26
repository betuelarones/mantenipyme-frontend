import { NavLink } from 'react-router-dom';
import { navigationByRole } from './Sidebar';
import { useAuthStore } from '../../store/auth.store';

export function BottomNav() {
  const role = useAuthStore((state) => state.role);

  if (!role) {
    return null;
  }

  const items = navigationByRole[role].slice(0, 4);

  return (
    <nav
      aria-label="Navegación móvil"
      className="fixed inset-x-0 bottom-0 z-30 grid border-t border-line bg-cream/95 px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur lg:hidden"
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map(({ icon: Icon, label, path }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-semibold transition ${isActive ? 'text-terracotta' : 'text-muted'}`
          }
        >
          <Icon aria-hidden="true" className="size-[18px]" />
          <span className="max-w-full truncate">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
