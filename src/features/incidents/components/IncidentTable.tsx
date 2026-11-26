import { Link } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { EmptyState } from '../../../components/ui/Feedback';
import { formatDateTime } from '../../../lib/format';
import type { Incident } from '../../../types';

interface IncidentTableProps {
  incidents: Incident[];
}

export function IncidentTable({ incidents }: IncidentTableProps) {
  if (incidents.length === 0) {
    return (
      <EmptyState
        description="Cuando alguien reporte una falla, aparecerá en este listado."
        title="No hay incidencias registradas"
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-[#f4f1eb]">
              <tr className="bg-cream text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
              <th className="px-5 py-3.5">Incidencia</th>
              <th className="px-5 py-3.5">Equipo</th>
              <th className="px-5 py-3.5">Prioridad</th>
              <th className="px-5 py-3.5">Estado</th>
              <th className="px-5 py-3.5">Reportada</th>
              <th className="px-5 py-3.5">Responsable</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {incidents.map((incident) => (
              <tr className="text-sm" key={incident.id}>
                <td className="max-w-[260px] px-5 py-4">
                  <Link className="truncate font-semibold text-slate hover:text-terracotta" to={`/incidents/${incident.id}`}>
                    {incident.symptom}
                  </Link>
                  <p className="mt-1 text-[11px] text-muted">
                    Ref. {incident.id}
                  </p>
                </td>
                <td className="px-5 py-4 text-muted">
                  {incident.equipmentName ? (
                    <Link
                      className="font-medium text-slate hover:text-terracotta"
                      to={`/equipment/${incident.equipmentId}`}
                    >
                      {incident.equipmentName}
                    </Link>
                  ) : (
                    'Equipo'
                  )}
                </td>
                <td className="px-5 py-4">
                  <Badge value={incident.priority} />
                </td>
                <td className="px-5 py-4">
                  <Badge value={incident.status} />
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-xs text-muted">
                  {formatDateTime(incident.createdAt)}
                </td>
                <td className="px-5 py-4 text-xs text-muted">
                  {incident.assignedToName ?? 'Sin asignar'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
