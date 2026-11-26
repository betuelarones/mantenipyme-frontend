import { Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Input } from '../../../components/ui/Input';
import { Spinner } from '../../../components/ui/Spinner';
import { useEquipments } from '../hooks';
import { EquipmentCard } from '../components/EquipmentCard';
import { EquipmentForm } from '../components/EquipmentForm';
import { Button } from '../../../components/ui/Button';
import { useAuthStore } from '../../../store/auth.store';

export function EquipmentListPage() {
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const role = useAuthStore((state) => state.role);
  const equipmentsQuery = useEquipments();
  const filteredEquipments = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('es');
    return (equipmentsQuery.data ?? []).filter((equipment) =>
      `${equipment.name} ${equipment.area} ${equipment.code}`
        .toLocaleLowerCase('es')
        .includes(normalizedSearch),
    );
  }, [equipmentsQuery.data, search]);

  return (
    <section>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
            Inventario
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
            Equipos
          </h1>
          <p className="mt-2 text-sm text-muted">
            Consulta tus activos y su estado de mantenimiento.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {equipmentsQuery.data && (
            <div className="w-fit rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-slate">
              {equipmentsQuery.data.length} activos registrados
            </div>
          )}
          {role === 'MANAGER' && <Button onClick={() => setFormOpen(true)}><Plus aria-hidden="true" className="size-4" />Nuevo equipo</Button>}
        </div>
      </div>

      <Card className="mt-7 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            aria-label="Buscar equipos"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nombre, área o código"
            prefix={<Search aria-hidden="true" className="size-4" />}
            value={search}
          />
        </div>
      </Card>

      {equipmentsQuery.isPending ? (
        <Spinner />
      ) : equipmentsQuery.isError ? (
        <div className="mt-5">
          <ErrorState
            message="No se pudo obtener el inventario."
            onRetry={() => void equipmentsQuery.refetch()}
          />
        </div>
      ) : filteredEquipments.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            description={
              search
                ? 'Prueba con otro nombre, área o código.'
                : 'Cuando se registren activos en la plataforma, aparecerán aquí.'
            }
            title={search ? 'No encontramos coincidencias' : 'Aún no hay equipos'}
          />
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredEquipments.map((equipment) => (
            <EquipmentCard equipment={equipment} key={equipment.id} />
          ))}
        </div>
      )}
      {formOpen && <EquipmentForm onClose={() => setFormOpen(false)} />}
    </section>
  );
}
