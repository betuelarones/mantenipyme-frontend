import { ClipboardList, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Card } from '../../../components/ui/Card';
import { ErrorState } from '../../../components/ui/Feedback';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Spinner } from '../../../components/ui/Spinner';
import type { IncidentStatus } from '../../../types';
import { IncidentTable } from '../components/IncidentTable';
import { useIncidents } from '../hooks';
import { incidentPriorities } from '../../../types';
import { useEquipments } from '../../equipment/hooks';
import { useAuthStore } from '../../../store/auth.store';

const statusOptions = [
  { value: 'OPEN', label: 'Abiertas' },
  { value: 'ASSIGNED', label: 'Asignadas' },
  { value: 'CLOSED', label: 'Cerradas' },
];

export function IncidentsPage() {
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [equipmentId, setEquipmentId] = useState('');
  const [search, setSearch] = useState('');
  const role = useAuthStore((state) => state.role);
  const equipmentsQuery = useEquipments();
  const filters = {
    ...(status ? { status: status as IncidentStatus } : {}),
    ...(priority ? { priority: priority as 'LOW' | 'MEDIUM' | 'HIGH' } : {}),
    ...(equipmentId && role === 'MANAGER' ? { equipmentId } : {}),
  };
  const incidentsQuery = useIncidents(filters);
  const filteredIncidents = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('es');
    return (incidentsQuery.data ?? []).filter((incident) =>
      `${incident.symptom} ${incident.equipmentName ?? ''} ${incident.assignedToName ?? ''}`
        .toLocaleLowerCase('es')
        .includes(normalizedSearch),
    );
  }, [incidentsQuery.data, search]);

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Seguimiento
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
            Incidencias
          </h1>
          <p className="mt-2 text-sm text-muted">
            Revisa los reportes y su estado de atención.
          </p>
        </div>
        {incidentsQuery.data && (
          <span className="flex w-fit items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-slate">
            <ClipboardList aria-hidden="true" className="size-4 text-terracotta" />
            {incidentsQuery.data.length} reportes
          </span>
        )}
      </div>

      <Card className="mt-7 p-3.5 sm:p-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Input
            aria-label="Buscar incidencias"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por equipo, problema o responsable"
            prefix={<Search aria-hidden="true" className="size-4" />}
            value={search}
          />
          <Select
            aria-label="Filtrar por estado"
            onChange={(event) => setStatus(event.target.value)}
            options={statusOptions}
            placeholder="Todos los estados"
            value={status}
          />
          <Select
            aria-label="Filtrar por prioridad"
            onChange={(event) => setPriority(event.target.value)}
            options={incidentPriorities.map((value) => ({ value, label: value === 'LOW' ? 'Baja' : value === 'MEDIUM' ? 'Media' : 'Alta' }))}
            placeholder="Todas las prioridades"
            value={priority}
          />
          {role === 'MANAGER' && (
            <Select
              aria-label="Filtrar por equipo"
              onChange={(event) => setEquipmentId(event.target.value)}
              options={(equipmentsQuery.data ?? []).map((equipment) => ({ value: equipment.id, label: equipment.name }))}
              placeholder="Todos los equipos"
              value={equipmentId}
            />
          )}
        </div>
      </Card>

      <div className="mt-5">
        {incidentsQuery.isPending ? (
          <Spinner />
        ) : incidentsQuery.isError ? (
          <ErrorState
            message="No se pudieron cargar las incidencias."
            onRetry={() => void incidentsQuery.refetch()}
          />
        ) : (
          <IncidentTable incidents={filteredIncidents} />
        )}
      </div>
    </section>
  );
}
