import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { getErrorMessage } from '../../../lib/api';
import type { MaintenancePlan } from '../../../types';
import { useEquipments } from '../../equipment/hooks';
import { useUsers } from '../../users/hooks';
import { useSaveMaintenancePlan } from '../hooks';

interface MaintenancePlanFormProps {
  plan?: MaintenancePlan;
  onClose: () => void;
}

export function MaintenancePlanForm({ plan, onClose }: MaintenancePlanFormProps) {
  const equipmentsQuery = useEquipments();
  const usersQuery = useUsers();
  const savePlan = useSaveMaintenancePlan();
  const [name, setName] = useState(plan?.name ?? '');
  const [equipmentId, setEquipmentId] = useState(plan?.equipmentId ?? '');
  const [dueAt, setDueAt] = useState(plan?.dueAt.slice(0, 10) ?? '');
  const [reminderDays, setReminderDays] = useState(String(plan?.reminderDays ?? 7));
  const [responsibleId, setResponsibleId] = useState(plan?.responsibleId ?? '');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await savePlan.mutateAsync({
      id: plan?.id,
      payload: {
        name: name.trim(),
        equipmentId,
        dueAt: new Date(`${dueAt}T12:00:00`).toISOString(),
        reminderDays: Number(reminderDays),
        responsibleId,
      },
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate/45 p-4" role="presentation">
      <Card className="w-full max-w-lg" role="dialog" aria-modal="true" aria-labelledby="plan-form-title">
        <h2 id="plan-form-title" className="font-display text-xl font-semibold text-slate">
          {plan ? 'Editar mantenimiento' : 'Programar mantenimiento'}
        </h2>
        <form className="mt-5 grid gap-4" onSubmit={(event) => void submit(event)}>
          {savePlan.isError && <p className="text-sm text-[#8c2f25]" role="alert">{getErrorMessage(savePlan.error)}</p>}
          <label className="grid gap-1.5 text-sm font-medium text-slate">Tarea
            <input required minLength={2} className="min-h-11 rounded-xl border border-line px-3" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate">Equipo
            <select required className="min-h-11 rounded-xl border border-line bg-white px-3" value={equipmentId} onChange={(event) => setEquipmentId(event.target.value)}>
              <option value="">Selecciona un equipo</option>
              {(equipmentsQuery.data ?? []).map((equipment) => <option key={equipment.id} value={equipment.id}>{equipment.name} · {equipment.code}</option>)}
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-medium text-slate">Fecha
              <input required type="date" className="min-h-11 rounded-xl border border-line px-3" value={dueAt} onChange={(event) => setDueAt(event.target.value)} />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-slate">Avisar con días de anticipación
              <input required min={0} type="number" className="min-h-11 rounded-xl border border-line px-3" value={reminderDays} onChange={(event) => setReminderDays(event.target.value)} />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-medium text-slate">Responsable
            <select className="min-h-11 rounded-xl border border-line bg-white px-3" value={responsibleId} onChange={(event) => setResponsibleId(event.target.value)}>
              <option value="">Sin asignar</option>
              {(usersQuery.data ?? []).filter((user) => user.active).map((user) => <option key={user.id} value={user.id}>{user.fullName}</option>)}
            </select>
          </label>
          {(equipmentsQuery.isError || usersQuery.isError) && <p className="text-sm text-[#8c2f25]" role="alert">No se pudieron cargar las opciones. Cierra y vuelve a intentar.</p>}
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit" loading={savePlan.isPending}>{plan ? 'Guardar cambios' : 'Crear plan'}</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
