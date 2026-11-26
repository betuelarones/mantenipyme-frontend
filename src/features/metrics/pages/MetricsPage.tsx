import {
  Activity,
  CalendarClock,
  CircleCheck,
  CircleDashed,
  PackageOpen,
  Wrench,
} from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { MetricCard } from '../components/MetricCard';
import { useMetricsSummary } from '../hooks';

export function MetricsPage() {
  const metricsQuery = useMetricsSummary();

  if (metricsQuery.isPending) {
    return <Spinner />;
  }

  if (metricsQuery.isError) {
    return (
      <ErrorState
        message="No se pudieron cargar los indicadores."
        onRetry={() => void metricsQuery.refetch()}
      />
    );
  }

  const metrics = metricsQuery.data;
  const activityTotal =
    metrics.openIncidentCount +
    metrics.assignedIncidentCount +
    metrics.closedIncidentCount;
  const denominator = Math.max(activityTotal, 1);
  const statusRows = [
    {
      label: 'Abiertas',
      value: metrics.openIncidentCount,
      icon: CircleDashed,
      color: 'bg-terracotta',
    },
    {
      label: 'Asignadas',
      value: metrics.assignedIncidentCount,
      icon: Activity,
      color: 'bg-[#66808a]',
    },
    {
      label: 'Cerradas',
      value: metrics.closedIncidentCount,
      icon: CircleCheck,
      color: 'bg-[#68856c]',
    },
  ];

  return (
    <section>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
          Rendimiento
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
          Indicadores
        </h1>
        <p className="mt-2 text-sm text-muted">
          Una lectura rápida del estado de mantenimiento.
        </p>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard
          accent
          icon={PackageOpen}
          label="Equipos"
          note="Registrados en el sistema"
          value={metrics.equipmentCount}
        />
        <MetricCard
          accent
          icon={Wrench}
          label="Incidencias abiertas"
          note="Pendientes de resolución"
          value={metrics.openIncidentCount}
        />
        <MetricCard
          icon={CalendarClock}
          label="Preventivos atrasados"
          note="Requieren programación"
          value={metrics.overdueMaintenanceCount}
        />
        <MetricCard
          icon={CircleCheck}
          label="Intervenciones completadas"
          note="Registradas por el equipo"
          value={metrics.completedInterventionCount}
        />
        <MetricCard
          icon={Activity}
          label="Incidencias asignadas"
          note="En atención técnica"
          value={metrics.assignedIncidentCount}
        />
        <MetricCard
          icon={CircleDashed}
          label="Incidencias cerradas"
          note="Resueltas y finalizadas"
          value={metrics.closedIncidentCount}
        />
      </div>

      <Card className="mt-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              Distribución
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-slate">
              Estado de incidencias
            </h2>
          </div>
          <p className="text-xs text-muted">{activityTotal} en total</p>
        </div>
        <div className="mt-7 grid gap-5">
          {statusRows.map(({ color, icon: Icon, label, value }) => (
            <div className="grid gap-2" key={label}>
              <div className="flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate">
                  <Icon aria-hidden="true" className="size-4 text-muted" />
                  {label}
                </p>
                <span className="text-sm font-bold tabular-nums text-slate">
                  {value}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-cream">
                <div
                  className={`h-full rounded-full ${color}`}
                  style={{ width: `${(value / denominator) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}
