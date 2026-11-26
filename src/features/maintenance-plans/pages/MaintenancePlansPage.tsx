import { CalendarClock } from 'lucide-react';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { PlanCard } from '../components/PlanCard';
import { useMaintenancePlans } from '../hooks';

export function MaintenancePlansPage() {
  const plansQuery = useMaintenancePlans();

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Prevención
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
            Planes de mantenimiento
          </h1>
          <p className="mt-2 text-sm text-muted">
            Anticípate a las fallas con tareas programadas.
          </p>
        </div>
        {plansQuery.data && (
          <span className="flex w-fit items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-slate">
            <CalendarClock aria-hidden="true" className="size-4 text-terracotta" />
            {plansQuery.data.length} planes
          </span>
        )}
      </div>

      {plansQuery.isPending ? (
        <Spinner />
      ) : plansQuery.isError ? (
        <div className="mt-7">
          <ErrorState
            message="No se pudieron cargar los planes de mantenimiento."
            onRetry={() => void plansQuery.refetch()}
          />
        </div>
      ) : plansQuery.data.length === 0 ? (
        <div className="mt-7">
          <EmptyState
            description="Cuando se registren planes preventivos, podrás revisar aquí sus fechas y responsables."
            title="Sin planes de mantenimiento"
          />
        </div>
      ) : (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {plansQuery.data.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </section>
  );
}
