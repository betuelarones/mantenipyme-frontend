import { CalendarClock, Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { Badge } from '../../../components/ui/Badge';
import { formatDate } from '../../../lib/format';
import { getErrorMessage } from '../../../lib/api';
import { Select } from '../../../components/ui/Select';
import { MaintenancePlanForm } from '../components/MaintenancePlanForm';
import { useMaintenancePlans, usePlanAction } from '../hooks';
import { useEquipments } from '../../equipment/hooks';

export function MaintenancePlansPage() {
  const [status, setStatus] = useState('');
  const [formPlanId, setFormPlanId] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [equipmentId, setEquipmentId] = useState('');
  const equipmentsQuery = useEquipments();
  const plansQuery = useMaintenancePlans(equipmentId ? { equipmentId } : {});
  const planAction = usePlanAction();
  const plans = (plansQuery.data ?? []).filter((plan) => !status || plan.status === status);
  const editingPlan = plans.find((plan) => plan.id === formPlanId);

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
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex w-fit items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-slate">
            <CalendarClock aria-hidden="true" className="size-4 text-terracotta" />
            {plansQuery.data?.length ?? 0} planes
          </span>
          <Button onClick={() => setCreateOpen(true)}><Plus aria-hidden="true" className="size-4" />Nuevo plan</Button>
        </div>
      </div>

      <div className="mt-6 max-w-xs">
        <Select aria-label="Filtrar planes por estado" value={status} onChange={(event) => setStatus(event.target.value)} placeholder="Todos los estados" options={[
          { value: 'OVERDUE', label: 'Atrasados' },
          { value: 'DUE_SOON', label: 'Próximos' },
          { value: 'SCHEDULED', label: 'Programados' },
          { value: 'COMPLETED', label: 'Completados' },
        ]} />
      </div>
      <div className="mt-3 max-w-xs">
        <Select aria-label="Filtrar planes por equipo" value={equipmentId} onChange={(event) => setEquipmentId(event.target.value)} placeholder="Todos los equipos" options={(equipmentsQuery.data ?? []).map((equipment) => ({ value: equipment.id, label: equipment.name }))} />
      </div>
      {planAction.isError && <p className="mt-4 text-sm text-[#8c2f25]" role="alert">No se pudo actualizar el plan. {getErrorMessage(planAction.error)}</p>}
      {plansQuery.isPending ? (
        <Spinner />
      ) : plansQuery.isError ? (
        <div className="mt-7">
          <ErrorState
            message="No se pudieron cargar los planes de mantenimiento."
            onRetry={() => void plansQuery.refetch()}
          />
        </div>
      ) : plans.length === 0 ? (
        <div className="mt-7">
          <EmptyState
            description="Crea un plan preventivo o cambia el filtro para consultar otros estados."
            title="No hay planes para mostrar"
          />
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-[#f4f1eb] text-xs uppercase text-muted"><tr><th className="px-5 py-3">Tarea</th><th className="px-5 py-3">Equipo</th><th className="px-5 py-3">Fecha</th><th className="px-5 py-3">Responsable</th><th className="px-5 py-3">Estado</th><th className="px-5 py-3">Acciones</th></tr></thead>
            <tbody className="divide-y divide-line">
              {plans.map((plan) => (
                <tr key={plan.id}>
                  <td className="px-5 py-4 font-semibold text-slate">{plan.name}<span className="block text-xs font-normal text-muted">Aviso: {plan.reminderDays} días antes</span></td>
                  <td className="px-5 py-4 text-muted">{plan.equipmentName}</td>
                  <td className="px-5 py-4 text-muted">{formatDate(plan.dueAt)}</td>
                  <td className="px-5 py-4 text-muted">{plan.responsibleName}</td>
                  <td className="px-5 py-4"><Badge value={plan.status} /></td>
                  <td className="px-5 py-4"><div className="flex gap-2">
                    {plan.status !== 'COMPLETED' && <Button size="sm" variant="secondary" onClick={() => setFormPlanId(plan.id)}>Editar</Button>}
                    {plan.status !== 'COMPLETED' && <Button size="sm" variant="quiet" loading={planAction.isPending} onClick={() => void planAction.mutateAsync({ id: plan.id, action: 'complete' })}>Completar</Button>}
                    <Button size="sm" variant="danger" loading={planAction.isPending} onClick={() => { if (window.confirm(`¿Eliminar el plan «${plan.name}»?`)) void planAction.mutateAsync({ id: plan.id, action: 'delete' }); }}>Eliminar</Button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {(createOpen || editingPlan) && <MaintenancePlanForm plan={editingPlan} onClose={() => { setCreateOpen(false); setFormPlanId(null); }} />}
    </section>
  );
}
