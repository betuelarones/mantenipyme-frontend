import {
  ArrowRight,
  CalendarClock,
  CircleAlert,
  ClipboardCheck,
  PackageOpen,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { formatDate } from '../../../lib/format';
import type { Incident, MaintenancePlan } from '../../../types';
import { useIncidents } from '../../incidents/hooks';
import { useMaintenancePlans } from '../../maintenance-plans/hooks';
import { MetricCard } from '../components/MetricCard';
import { useMetricsSummary } from '../hooks';

function getUpcomingPlans(plans: MaintenancePlan[] | undefined) {
  return [...(plans ?? [])]
    .filter((plan) => new Date(plan.dueAt).getTime() >= Date.now())
    .sort(
      (first, second) =>
        new Date(first.dueAt).getTime() - new Date(second.dueAt).getTime(),
    )
    .slice(0, 4);
}

function getRecentIncidents(incidents: Incident[] | undefined) {
  return [...(incidents ?? [])]
    .sort(
      (first, second) =>
        new Date(second.createdAt).getTime() -
        new Date(first.createdAt).getTime(),
    )
    .slice(0, 4);
}

export function DashboardPage() {
  const metricsQuery = useMetricsSummary();
  const incidentsQuery = useIncidents();
  const plansQuery = useMaintenancePlans();
  const upcomingPlans = getUpcomingPlans(plansQuery.data);
  const recentIncidents = getRecentIncidents(incidentsQuery.data);

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Vista general
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
            Buenos días
          </h1>
          <p className="mt-2 text-sm text-muted">
            Así marcha el mantenimiento de tu operación.
          </p>
        </div>
        <p className="text-xs font-medium text-muted">
          {new Intl.DateTimeFormat('es-CL', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          }).format(new Date())}
        </p>
      </div>

      {metricsQuery.isPending ? (
        <Spinner />
      ) : metricsQuery.isError ? (
        <div className="mt-7">
          <ErrorState
            message="No se pudieron cargar los indicadores del panel."
            onRetry={() => void metricsQuery.refetch()}
          />
        </div>
      ) : (
        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            accent
            icon={PackageOpen}
            label="Equipos activos"
            note="En tu inventario"
            value={metricsQuery.data.equipmentCount}
          />
          <MetricCard
            accent
            icon={CircleAlert}
            label="Incidencias abiertas"
            note="Requieren seguimiento"
            value={metricsQuery.data.openIncidentCount}
          />
          <MetricCard
            icon={CalendarClock}
            label="Preventivos atrasados"
            note="Conviene programarlos"
            value={metricsQuery.data.overdueMaintenanceCount}
          />
          <MetricCard
            icon={ClipboardCheck}
            label="Intervenciones cerradas"
            note="Trabajo completado"
            value={metricsQuery.data.completedInterventionCount}
          />
        </div>
      )}

      <div className="mt-5 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-0">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                Atención requerida
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-slate">
                Incidencias recientes
              </h2>
            </div>
            <Link
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
              to="/incidents"
            >
              Ver todas
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
          {incidentsQuery.isPending ? (
            <Spinner compact />
          ) : incidentsQuery.isError ? (
            <div className="p-5">
              <ErrorState
                message="No se pudieron cargar las incidencias."
                onRetry={() => void incidentsQuery.refetch()}
              />
            </div>
          ) : recentIncidents.length === 0 ? (
            <div className="p-5">
              <EmptyState
                description="Las incidencias reportadas aparecerán en este panel."
                title="Todo tranquilo por ahora"
              />
            </div>
          ) : (
            <div className="divide-y divide-line px-5 sm:px-6">
              {recentIncidents.map((incident) => (
                <article
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between"
                  key={incident.id}
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate">
                      {incident.symptom}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {incident.equipmentName ?? 'Equipo'} ·{' '}
                      {formatDate(incident.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge value={incident.priority} />
                    <Badge value={incident.status} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-0">
          <div className="border-b border-line px-5 py-4 sm:px-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              Próximas tareas
            </p>
            <h2 className="mt-1 font-display text-lg font-semibold text-slate">
              Mantenimiento preventivo
            </h2>
          </div>
          {plansQuery.isPending ? (
            <Spinner compact />
          ) : plansQuery.isError ? (
            <div className="p-5">
              <ErrorState
                message="No se pudieron cargar los planes preventivos."
                onRetry={() => void plansQuery.refetch()}
              />
            </div>
          ) : upcomingPlans.length === 0 ? (
            <div className="p-5">
              <EmptyState
                description="Las próximas tareas preventivas se mostrarán aquí."
                title="Sin tareas programadas"
              />
            </div>
          ) : (
            <div className="divide-y divide-line px-5 sm:px-6">
              {upcomingPlans.map((plan) => (
                <article className="flex gap-3 py-4" key={plan.id}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cream text-terracotta">
                    <CalendarClock aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate">
                      {plan.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted">
                      {plan.equipmentName ?? 'Equipo'} · {plan.responsibleName}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold text-terracotta">
                      {formatDate(plan.dueAt)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
