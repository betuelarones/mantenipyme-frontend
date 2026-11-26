import { ClipboardPlus, ShieldAlert } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { useEquipments } from '../../equipment/hooks';
import { IncidentReportForm } from '../components/IncidentReportForm';

export function ReportIncidentPage() {
  const equipmentsQuery = useEquipments();
  const equipmentOptions = (equipmentsQuery.data ?? []).map((equipment) => ({
    value: equipment.id,
    label: `${equipment.name} · ${equipment.code}`,
  }));

  return (
    <section className="mx-auto max-w-3xl">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">
          Reporte de falla
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate sm:text-4xl">
          Cuéntanos qué pasó
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
          Completa estos datos para que el equipo técnico pueda atender el
          problema.
        </p>
      </div>

      <Card className="mt-7 border-t-4 border-t-terracotta p-5 sm:p-7">
        <div className="mb-6 flex items-start gap-3 border-b border-line pb-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f7ede8] text-terracotta">
            <ClipboardPlus aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold text-slate">
              Nueva incidencia
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted">
              Los campos marcados son necesarios para enviar el reporte.
            </p>
          </div>
        </div>

        {equipmentsQuery.isPending ? (
          <Spinner />
        ) : equipmentsQuery.isError ? (
          <ErrorState
            message="No se pudo cargar la lista de equipos."
            onRetry={() => void equipmentsQuery.refetch()}
          />
        ) : equipmentOptions.length === 0 ? (
          <EmptyState
            description="Solicita al administrador que registre el inventario antes de reportar una falla."
            title="No hay equipos disponibles"
          />
        ) : (
          <IncidentReportForm equipmentOptions={equipmentOptions} />
        )}
      </Card>

      <div className="mt-4 flex gap-3 rounded-2xl border border-[#e8d9c5] bg-[#faf3e6] p-4">
        <ShieldAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#9b6f2e]" />
        <p className="text-xs leading-5 text-[#735b37]">
          Si existe riesgo para las personas o la operación, informa también a
          tu supervisor de inmediato.
        </p>
      </div>
    </section>
  );
}
