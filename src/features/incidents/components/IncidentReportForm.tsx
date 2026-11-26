import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Send, Wrench } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../../components/ui/Button';
import { Select } from '../../../components/ui/Select';
import { getErrorMessage } from '../../../lib/api';
import { incidentPriorities } from '../../../types';
import { useCreateIncident } from '../hooks';

const incidentSchema = z.object({
  equipmentId: z.string().min(1, 'Selecciona un equipo.'),
  symptom: z
    .string()
    .trim()
    .min(10, 'Describe el problema con al menos 10 caracteres.')
    .max(1000, 'La descripción no puede superar los 1000 caracteres.'),
  priority: z.enum(incidentPriorities),
});

type IncidentFormValues = z.infer<typeof incidentSchema>;

interface IncidentReportFormProps {
  equipmentOptions: { value: string; label: string }[];
}

export function IncidentReportForm({
  equipmentOptions,
}: IncidentReportFormProps) {
  const createIncident = useCreateIncident();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<IncidentFormValues>({
    resolver: zodResolver(incidentSchema),
    defaultValues: { equipmentId: '', symptom: '', priority: 'MEDIUM' },
  });

  async function submit(values: IncidentFormValues) {
    await createIncident.mutateAsync(values);
    reset({ equipmentId: '', symptom: '', priority: 'MEDIUM' });
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(submit)}>
      {createIncident.isSuccess && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#c8d9c9] bg-[#f1f7f1] px-4 py-3 text-sm text-[#42684b]">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <p>La incidencia se registró correctamente.</p>
        </div>
      )}
      {createIncident.isError && (
        <div
          className="rounded-xl border border-[#e7c7bd] bg-[#fff4ef] px-4 py-3 text-sm text-[#8c2f25]"
          role="alert"
        >
          {getErrorMessage(createIncident.error)}
        </div>
      )}

      <Select
        error={errors.equipmentId?.message}
        label="Equipo afectado"
        options={equipmentOptions}
        placeholder="Selecciona un equipo"
        {...register('equipmentId')}
      />

      <div className="grid gap-1.5">
        <label className="text-sm font-semibold text-slate" htmlFor="symptom">
          ¿Qué está ocurriendo?
        </label>
        <textarea
          className="min-h-36 w-full resize-y rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-slate outline-none transition placeholder:text-muted/70 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10"
          id="symptom"
          maxLength={1000}
          placeholder="Describe la falla, el ruido o cualquier comportamiento fuera de lo normal..."
          {...register('symptom')}
        />
        {errors.symptom?.message && (
          <span className="text-xs font-medium text-[#a33326]">
            {errors.symptom.message}
          </span>
        )}
      </div>

      <Select
        error={errors.priority?.message}
        label="Prioridad"
        options={[
          { value: 'LOW', label: 'Baja — Puede esperar' },
          { value: 'MEDIUM', label: 'Media — Afecta parcialmente' },
          { value: 'HIGH', label: 'Alta — Requiere atención urgente' },
        ]}
        {...register('priority')}
      />

      <div className="rounded-xl bg-cream px-4 py-3 text-xs leading-5 text-muted">
        <div className="flex gap-2">
          <Wrench aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-terracotta" />
          <p>El equipo técnico recibirá esta información para dar seguimiento.</p>
        </div>
      </div>

      <Button
        className="w-full sm:w-fit"
        loading={createIncident.isPending}
        size="lg"
        type="submit"
      >
        Enviar reporte
        <Send aria-hidden="true" className="size-4" />
      </Button>
    </form>
  );
}
