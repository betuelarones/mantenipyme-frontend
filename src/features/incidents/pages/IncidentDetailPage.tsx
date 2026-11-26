import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, UserRound, Wrench } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { getErrorMessage } from '../../../lib/api';
import { formatDateTime } from '../../../lib/format';
import { useAuthStore } from '../../../store/auth.store';
import { useUsers } from '../../users/hooks';
import { useAssignIncident, useIncident } from '../hooks';
import { useInterventions } from '../../interventions/hooks';

export function IncidentDetailPage() {
  const { id = '' } = useParams();
  const role = useAuthStore((state) => state.role);
  const incidentQuery = useIncident(id);
  const interventionsQuery = useInterventions({ incidentId: id });
  const usersQuery = useUsers(role === 'MANAGER');
  const assignIncident = useAssignIncident();
  const [technicianId, setTechnicianId] = useState('');

  if (incidentQuery.isPending) return <Spinner />;
  if (incidentQuery.isError || !incidentQuery.data) {
    return <ErrorState message="No se pudo cargar el detalle de la incidencia." onRetry={() => void incidentQuery.refetch()} />;
  }

  const incident = incidentQuery.data;
  const technicians = (usersQuery.data ?? []).filter((user) => user.active && user.role === 'TECHNICIAN');
  const selectedTechnician = technicianId || incident.assignedToId || '';

  return (
    <section className="mx-auto max-w-5xl">
      <Link className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-terracotta" to="/incidents">
        <ArrowLeft aria-hidden="true" className="size-4" /> Volver a incidencias
      </Link>
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Detalle del reporte</p>
          <h1 className="mt-2 max-w-3xl font-display text-3xl font-semibold tracking-[-0.04em] text-slate">{incident.symptom}</h1>
          <p className="mt-2 text-sm text-muted">{incident.equipmentName} · {formatDateTime(incident.createdAt)}</p>
        </div>
        <div className="flex gap-2"><Badge value={incident.priority} /><Badge value={incident.status} /></div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <h2 className="font-display text-lg font-semibold text-slate">Información</h2>
          <dl className="mt-4 grid gap-4 border-t border-line pt-4 text-sm">
            <div><dt className="text-xs text-muted">Equipo</dt><dd className="mt-1 font-semibold text-slate">{incident.equipmentName}</dd></div>
            <div className="flex items-center gap-2 text-muted"><CalendarDays aria-hidden="true" className="size-4" />{formatDateTime(incident.createdAt)}</div>
            <div className="flex items-center gap-2 text-muted"><UserRound aria-hidden="true" className="size-4" />Reportada por {incident.reporterName ?? '—'}</div>
            <div><dt className="text-xs text-muted">Técnico asignado</dt><dd className="mt-1 font-semibold text-slate">{incident.assignedToName ?? 'Sin asignar'}</dd></div>
          </dl>
          {role === 'MANAGER' && incident.status !== 'CLOSED' && (
            <div className="mt-5 border-t border-line pt-5">
              <label className="grid gap-2 text-sm font-semibold text-slate" htmlFor="technician-assignment">Asignar técnico</label>
              <div className="mt-2 flex gap-2">
                <select id="technician-assignment" className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-sm" value={selectedTechnician} onChange={(event) => setTechnicianId(event.target.value)}>
                  <option value="">Selecciona un técnico</option>
                  {technicians.map((user) => <option key={user.id} value={user.id}>{user.fullName}</option>)}
                </select>
                <Button disabled={!selectedTechnician} loading={assignIncident.isPending} onClick={() => void assignIncident.mutateAsync({ id: incident.id, assignedToId: selectedTechnician })}>Asignar</Button>
              </div>
              {usersQuery.isError && <p className="mt-2 text-xs text-[#8c2f25]">No se pudo cargar la lista de técnicos.</p>}
              {assignIncident.isError && <p className="mt-2 text-xs text-[#8c2f25]" role="alert">{getErrorMessage(assignIncident.error)}</p>}
              {assignIncident.isSuccess && <p className="mt-2 text-xs text-[#42684b]" role="status">La incidencia quedó asignada.</p>}
            </div>
          )}
        </Card>

        <Card>
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate"><Wrench aria-hidden="true" className="size-4 text-terracotta" />Intervenciones</h2>
          {interventionsQuery.isPending ? <Spinner compact /> : interventionsQuery.isError ? (
            <div className="mt-4"><ErrorState message="No se pudo cargar el historial técnico." onRetry={() => void interventionsQuery.refetch()} /></div>
          ) : interventionsQuery.data.length === 0 ? (
            <div className="mt-4"><EmptyState title="Aún sin intervenciones" description="El historial aparecerá cuando el técnico registre trabajo realizado." /></div>
          ) : (
            <div className="mt-4 divide-y divide-line">
              {interventionsQuery.data.map((item) => (
                <article key={item.id} className="py-4 first:pt-0">
                  <p className="text-sm leading-6 text-slate">{item.action ?? item.actions}</p>
                  <p className="mt-2 text-xs text-muted">{item.technicianName} · {formatDateTime(item.occurredAt)}</p>
                  {item.durationMinutes && <p className="mt-1 text-xs text-muted">Duración: {item.durationMinutes} min</p>}
                </article>
              ))}
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
