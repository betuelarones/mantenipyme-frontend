import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Pencil,
  Tag,
  UserRound,
  Wrench,
} from 'lucide-react';
import type { ReactElement } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { EquipmentForm } from '../components/EquipmentForm';
import { useAuthStore } from '../../../store/auth.store';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { formatDate, formatDateTime } from '../../../lib/format';
import type { Incident, Intervention } from '../../../types';
import { useIncidents } from '../../incidents/hooks';
import { useInterventions } from '../../interventions/hooks';
import { useEquipment } from '../hooks';

function getLatestIncident(incidents: Incident[] | undefined) {
  return [...(incidents ?? [])].sort(
    (first, second) =>
      new Date(second.createdAt).getTime() -
      new Date(first.createdAt).getTime(),
  )[0];
}

function getLatestInterventions(interventions: Intervention[] | undefined) {
  return [...(interventions ?? [])].sort(
    (first, second) =>
      new Date(second.occurredAt).getTime() -
      new Date(first.occurredAt).getTime(),
  );
}

export function EquipmentDetailPage() {
  const { id = '' } = useParams();
  const [formOpen, setFormOpen] = useState(false);
  const role = useAuthStore((state) => state.role);
  const equipmentQuery = useEquipment(id);
  const incidentsQuery = useIncidents({ equipmentId: id });
  const interventionsQuery = useInterventions({ equipmentId: id });

  if (equipmentQuery.isPending) {
    return <Spinner />;
  }

  if (equipmentQuery.isError || !equipmentQuery.data) {
    return (
      <ErrorState
        message="No se pudo cargar el detalle del equipo."
        onRetry={() => void equipmentQuery.refetch()}
      />
    );
  }

  const equipment = equipmentQuery.data;
  const upcomingPlan = equipment.nextMaintenance ?? undefined;
  const latestIncident = getLatestIncident(incidentsQuery.data);
  const interventionHistory = getLatestInterventions(interventionsQuery.data);

  return (
    <section>
      <Link
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-terracotta"
        to="/equipment"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Volver a equipos
      </Link>

      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Ficha del activo
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
            {equipment.name}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-fit rounded-xl bg-slate px-3.5 py-2 text-xs font-semibold text-white">{equipment.code}</span>
          {role === 'MANAGER' && <Button variant="secondary" onClick={() => setFormOpen(true)}><Pencil aria-hidden="true" className="size-4" />Editar equipo</Button>}
        </div>
      </div>

      <div className="mt-7 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card>
          <div className="flex items-start gap-4">
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#f7ede8] text-terracotta">
              <Wrench aria-hidden="true" className="size-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Información del equipo
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-slate">
                {equipment.name}
              </h2>
            </div>
          </div>
          <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
            <DetailItem icon={<MapPin />} label="Área" value={equipment.area} />
            <DetailItem icon={<Tag />} label="Código" value={equipment.code} />
            <DetailItem icon={<UserRound />} label="Responsable" value={equipment.responsibleName ?? 'Sin asignar'} />
            {equipment.manufacturer && (
              <DetailItem
                icon={<Wrench />}
                label="Fabricante"
                value={equipment.manufacturer}
              />
            )}
            {equipment.model && (
              <DetailItem icon={<Tag />} label="Modelo" value={equipment.model} />
            )}
          </div>
        </Card>

        <Card className="bg-[#f0ece4]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                Próximo preventivo
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-slate">
                {upcomingPlan?.name ?? 'Sin programación'}
              </h2>
            </div>
            <span className="grid size-11 place-items-center rounded-xl bg-white text-terracotta">
              <CalendarDays aria-hidden="true" className="size-5" />
            </span>
          </div>
          {upcomingPlan ? (
            <div className="mt-5 grid gap-3 border-t border-slate/10 pt-4 text-sm">
              <DetailItem
                icon={<CalendarDays />}
                label="Fecha programada"
                value={formatDate(upcomingPlan.dueAt)}
              />
              <DetailItem
                icon={<UserRound />}
                label="Responsable"
                value={upcomingPlan.responsibleName}
              />
            </div>
          ) : (
            <p className="mt-5 border-t border-slate/10 pt-4 text-sm leading-6 text-muted">
              No hay mantenimientos próximos registrados para este equipo.
            </p>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <SectionHeading
            icon={<Clock3 />}
            label="Actividad reciente"
            title="Última incidencia"
          />
          {latestIncident ? (
            <div className="mt-5 rounded-xl border border-line bg-cream/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Badge value={latestIncident.status} />
                <span className="text-xs text-muted">
                  {formatDate(latestIncident.createdAt)}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold leading-6 text-slate">
                {latestIncident.symptom}
              </p>
              <p className="mt-2 text-xs text-muted">
                Prioridad: <Badge value={latestIncident.priority} />
              </p>
            </div>
          ) : (
            <div className="mt-5">
              <EmptyState
                description="Todavía no hay incidencias asociadas a este activo."
                title="Sin incidencias recientes"
              />
            </div>
          )}
          {incidentsQuery.isError && (
            <p className="mt-3 text-xs text-[#8c2f25]">
              No fue posible cargar toda la información relacionada.
            </p>
          )}
        </Card>

        <Card>
          <SectionHeading
            icon={<Wrench />}
            label="Registro de trabajo"
            title="Historial de intervenciones"
          />
          {interventionsQuery.isPending ? (
            <Spinner compact />
          ) : interventionsQuery.isError ? (
            <div className="mt-5">
              <ErrorState
                message="No se pudo cargar el historial de intervenciones."
                onRetry={() => void interventionsQuery.refetch()}
              />
            </div>
          ) : interventionHistory.length === 0 ? (
            <div className="mt-5">
              <EmptyState
                description="Las intervenciones realizadas aparecerán en esta sección."
                title="Aún no hay intervenciones"
              />
            </div>
          ) : (
            <div className="mt-5 divide-y divide-line">
              {interventionHistory.map((intervention) => (
                <article className="flex gap-3 py-4 first:pt-0" key={intervention.id}>
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-[#f7ede8] text-terracotta">
                    <Wrench aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-slate">
                        {intervention.summary}
                      </p>
                      <span className="text-[11px] text-muted">
                        {formatDateTime(intervention.occurredAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {intervention.technicianName}
                    </p>
                    {intervention.actions && (
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {intervention.actions}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </Card>
      </div>
      {formOpen && <EquipmentForm equipment={equipment} onClose={() => setFormOpen(false)} />}
    </section>
  );
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: ReactElement;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 text-muted [&>svg]:size-4">{icon}</span>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-slate">{value}</p>
      </div>
    </div>
  );
}

function SectionHeading({
  icon,
  label,
  title,
}: {
  icon: ReactElement;
  label: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-cream text-terracotta [&>svg]:size-4">
        {icon}
      </span>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        <h2 className="mt-0.5 font-display text-lg font-semibold text-slate">
          {title}
        </h2>
      </div>
    </div>
  );
}
