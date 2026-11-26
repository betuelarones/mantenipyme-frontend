import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { getErrorMessage } from '../../../lib/api';
import type { Equipment } from '../../../types';
import { useUsers } from '../../users/hooks';
import { useSaveEquipment } from '../hooks';

interface EquipmentFormProps {
  equipment?: Equipment;
  onClose: () => void;
}

export function EquipmentForm({ equipment, onClose }: EquipmentFormProps) {
  const usersQuery = useUsers();
  const saveEquipment = useSaveEquipment();
  const [name, setName] = useState(equipment?.name ?? '');
  const [code, setCode] = useState(equipment?.code ?? '');
  const [area, setArea] = useState(equipment?.area ?? '');
  const [responsibleId, setResponsibleId] = useState(equipment?.responsibleId ?? '');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await saveEquipment.mutateAsync({
      id: equipment?.id,
      payload: { name: name.trim(), code: code.trim(), area: area.trim(), responsibleId },
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate/45 p-4" role="presentation">
      <Card className="w-full max-w-lg" role="dialog" aria-modal="true" aria-labelledby="equipment-form-title">
        <h2 id="equipment-form-title" className="font-display text-xl font-semibold text-slate">
          {equipment ? 'Editar equipo' : 'Registrar equipo'}
        </h2>
        <form className="mt-5 grid gap-4" onSubmit={(event) => void submit(event)}>
          {saveEquipment.isError && <p className="text-sm text-[#8c2f25]" role="alert">{getErrorMessage(saveEquipment.error)}</p>}
          <label className="grid gap-1.5 text-sm font-medium text-slate">Nombre
            <input required minLength={2} className="min-h-11 rounded-xl border border-line px-3" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate">Código
            <input required className="min-h-11 rounded-xl border border-line px-3" value={code} onChange={(event) => setCode(event.target.value)} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate">Área
            <input required className="min-h-11 rounded-xl border border-line px-3" value={area} onChange={(event) => setArea(event.target.value)} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-slate">Responsable
            <select className="min-h-11 rounded-xl border border-line bg-white px-3" value={responsibleId} onChange={(event) => setResponsibleId(event.target.value)}>
              <option value="">Sin asignar</option>
              {(usersQuery.data ?? []).filter((user) => user.active).map((user) => (
                <option key={user.id} value={user.id}>{user.fullName}</option>
              ))}
            </select>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>Cancelar</Button>
            <Button type="submit" loading={saveEquipment.isPending}>{equipment ? 'Guardar cambios' : 'Crear equipo'}</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
