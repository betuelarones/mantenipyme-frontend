import { ArrowUpRight, Wrench } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Card } from '../../../components/ui/Card';
import { useAuthStore } from '../../../store/auth.store';
import { LoginForm } from '../components/LoginForm';
import type { UserRole } from '../../../types';

const roleHome: Record<UserRole, string> = {
  MANAGER: '/dashboard',
  OPERATOR: '/report-incident',
  TECHNICIAN: '/my-incidents',
};

export function LoginPage() {
  const navigate = useNavigate();
  const { token, role } = useAuthStore();

  if (token && role) {
    return <Navigate to={roleHome[role]} replace />;
  }

  return (
    <main className="grid min-h-screen bg-cream lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-slate px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-32 -top-32 size-[520px] rounded-full border border-white/8" />
        <div className="absolute -right-8 -top-8 size-[360px] rounded-full border border-white/8" />
        <div className="relative flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-terracotta">
            <Wrench aria-hidden="true" className="size-5" />
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            ManteniPyme
          </span>
        </div>
        <div className="relative max-w-xl pb-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#d7b49c]">
            Operación bajo control
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-[-0.045em] xl:text-6xl">
            El cuidado de tus equipos, sin complicaciones.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/55">
            Organiza mantenimiento preventivo, atiende incidencias y mantén a tu
            equipo en movimiento.
          </p>
          <div className="mt-12 flex items-center gap-3 text-xs font-medium text-white/45">
            <span className="grid size-9 place-items-center rounded-full border border-white/15">
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
            Una operación más clara empieza aquí.
          </div>
        </div>
        <p className="relative text-xs text-white/35">
          © {new Date().getFullYear()} ManteniPyme
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-[420px]">
          <div className="mb-9 flex items-center gap-3 lg:hidden">
            <span className="grid size-10 place-items-center rounded-xl bg-slate text-white">
              <Wrench aria-hidden="true" className="size-5" />
            </span>
            <span className="font-display text-sm font-bold text-slate">
              ManteniPyme
            </span>
          </div>
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
              Acceso a la plataforma
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
              Qué bueno tenerte de vuelta.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Ingresa tus datos para continuar con la operación.
            </p>
          </div>
          <Card className="p-5 sm:p-7">
            <LoginForm
              onSuccess={() => {
                const session = useAuthStore.getState();
                if (session.role) {
                  navigate(roleHome[session.role], { replace: true });
                }
              }}
            />
          </Card>
          <p className="mt-5 text-center text-xs leading-5 text-muted">
            ¿Necesitas ayuda para ingresar? Contacta a tu administrador.
          </p>
        </div>
      </section>
    </main>
  );
}
