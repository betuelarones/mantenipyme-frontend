import { ArrowLeft, CalendarDays, CheckCircle2, UserRound } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { getErrorMessage } from '../../../lib/api';
import { formatDateTime } from '../../../lib/format';
import { useCloseIncident, useIncident } from '../../incidents/hooks';
import { InterventionForm } from '../components/InterventionForm';
import { useInterventions } from '../hooks';

export function TechnicianIncidentPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const incidentQuery = useIncident(id);
  const interventionsQuery = useInterventions({ incidentId: id });
  const closeIncident = useCloseIncident();

  if (incidentQuery.isPending) {
    return <Spinner />;
  }

  if (incidentQuery.isError || !incidentQuery.data) {
    return (
      <ErrorState
        message="No se pudo cargar el detalle de la incidencia."
        onRetry={() => void incidentQuery.refetch()}
      />
    );
  }

  const incident = incidentQuery.data;

  async function closeCurrentIncident() {
    await closeIncident.mutateAsync(incident.id);
    navigate('/my-incidents', { replace: true });
  }

  return (
    <section className="mx-auto max-w-4xl">
      <Link
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-terracotta"
        to="/my-incidents"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Volver a mis incidencias
      </Link>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Detalle de atención
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
            {incident.symptom}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {incident.equipmentName ?? 'Equipo'} · Reportada{' '}
            {formatDateTime(incident.createdAt)}
          </p>
        </div>
        <div className="flex gap-2">
          <Badge value={incident.priority} />
          <Badge value={incident.status} />
        </div>
      </div>

      <Card className="mt-6">
        <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-line pb-4 text-xs text-muted">
          <span className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="size-4" />
            {formatDateTime(incident.createdAt)}
          </span>
          <span className="flex items-center gap-2">
            <UserRound aria-hidden="true" className="size-4" />
            {incident.reporterName ?? 'Reportada por operaciones'}
          </span>
        </div>
        <div className="pt-4">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
            Descripción del problema
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate">
            {incident.symptom}
          </p>
        </div>
      </Card>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <div className="mb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
              Registro técnico
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-slate">
              Registrar intervención
            </h2>
          </div>
          {incident.status === 'CLOSED' ? (
            <div className="flex items-start gap-3 rounded-xl bg-[#f1f7f1] p-4 text-sm text-[#42684b]">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              <p>Esta incidencia ya está cerrada.</p>
            </div>
          ) : (
            <InterventionForm incident={incident} />
          )}
        </Card>

        <Card>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
            Historial
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-slate">
            Intervenciones
          </h2>
          {interventionsQuery.isPending ? (
            <Spinner compact />
          ) : interventionsQuery.isError ? (
            <div className="mt-4">
              <ErrorState
                message="No se pudo cargar el historial."
                onRetry={() => void interventionsQuery.refetch()}
              />
            </div>
          ) : interventionsQuery.data.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                description="Registra el primer trabajo realizado para esta incidencia."
                title="Sin intervenciones"
              />
            </div>
          ) : (
            <div className="mt-4 divide-y divide-line">
              {interventionsQuery.data.map((intervention) => (
                <article className="py-3 first:pt-0" key={intervention.id}>
                  <p className="text-sm font-semibold text-slate">
                    {intervention.summary}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {formatDateTime(intervention.occurredAt)} ·{' '}
                    {intervention.technicianName}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {intervention.actions}
                  </p>
                </article>
              ))}
            </div>
          )}

          {incident.status !== 'CLOSED' && (
            <div className="mt-5 border-t border-line pt-5">
              {closeIncident.isError && (
                <p className="mb-3 text-sm text-[#8c2f25]" role="alert">
                  {getErrorMessage(closeIncident.error)}
                </p>
              )}
              <Button
                className="w-full"
                disabled={interventionsQuery.isPending || interventionsQuery.data?.length === 0}
                loading={closeIncident.isPending}
                onClick={() => void closeCurrentIncident()}
                variant="secondary"
              >
                Marcar como cerrada
              </Button>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
