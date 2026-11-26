import { ArrowUpRight, CircleAlert, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { formatDateTime } from '../../../lib/format';
import { useAuthStore } from '../../../store/auth.store';
import { useIncidents } from '../../incidents/hooks';

export function MyIncidentsPage() {
  const user = useAuthStore((state) => state.user);
  const incidentsQuery = useIncidents({
    assignedToId: user?.id,
    status: 'ASSIGNED',
  });

  return (
    <section>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
          Bandeja técnica
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
          Mis incidencias
        </h1>
        <p className="mt-2 text-sm text-muted">
          Revisa tus asignaciones y registra cada intervención.
        </p>
      </div>

      {incidentsQuery.isPending ? (
        <Spinner />
      ) : incidentsQuery.isError ? (
        <div className="mt-7">
          <ErrorState
            message="No se pudieron cargar tus incidencias asignadas."
            onRetry={() => void incidentsQuery.refetch()}
          />
        </div>
      ) : incidentsQuery.data.length === 0 ? (
        <div className="mt-7">
          <EmptyState
            description="Cuando te asignen una incidencia, aparecerá en esta bandeja."
            title="No tienes incidencias pendientes"
          />
        </div>
      ) : (
        <div className="mt-7 grid gap-4 xl:grid-cols-2">
          {incidentsQuery.data.map((incident) => (
            <Link
              className="group rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              key={incident.id}
              to={`/my-incidents/${incident.id}`}
            >
              <Card
                as="article"
                className="transition group-hover:-translate-y-0.5 group-hover:border-[#d3b7a9]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-[#f7ede8] text-terracotta">
                    <Wrench aria-hidden="true" className="size-5" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-muted transition group-hover:text-terracotta"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <Badge value={incident.status} />
                  <Badge value={incident.priority} />
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold text-slate">
                  {incident.symptom}
                </h2>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-xs text-muted">
                  <span>{incident.equipmentName ?? 'Equipo'}</span>
                  <span className="flex items-center gap-1.5">
                    <CircleAlert aria-hidden="true" className="size-3.5" />
                    {formatDateTime(incident.createdAt)}
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
