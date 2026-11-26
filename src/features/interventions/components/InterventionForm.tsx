import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { getErrorMessage } from '../../../lib/api';
import type { Incident } from '../../../types';
import { useCreateIntervention } from '../hooks';

const interventionSchema = z.object({
  action: z
    .string()
    .trim()
    .min(10, 'Describe el trabajo realizado con al menos 10 caracteres.')
    .max(1500, 'El detalle no puede superar los 1500 caracteres.'),
  durationMinutes: z
    .string()
    .regex(/^\d*$/, 'Ingresa una duración válida.')
    .optional(),
});

type InterventionFormValues = z.infer<typeof interventionSchema>;

interface InterventionFormProps {
  incident: Incident;
}

export function InterventionForm({ incident }: InterventionFormProps) {
  const createIntervention = useCreateIntervention();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InterventionFormValues>({
    resolver: zodResolver(interventionSchema),
    defaultValues: {
      action: '',
      durationMinutes: '',
    },
  });

  async function submit(values: InterventionFormValues) {
    const duration = values.durationMinutes
      ? Number(values.durationMinutes)
      : undefined;

    await createIntervention.mutateAsync({
      incidentId: incident.id,
      action: values.action,
      durationMinutes:
        duration !== undefined && Number.isSafeInteger(duration)
          ? duration
          : undefined,
    });
    reset();
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(submit)}>
      {createIntervention.isSuccess && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#c8d9c9] bg-[#f1f7f1] px-4 py-3 text-sm text-[#42684b]">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <p>La intervención quedó registrada.</p>
        </div>
      )}
      {createIntervention.isError && (
        <div
          className="rounded-xl border border-[#e7c7bd] bg-[#fff4ef] px-4 py-3 text-sm text-[#8c2f25]"
          role="alert"
        >
          {getErrorMessage(createIntervention.error)}
        </div>
      )}

      <div className="grid gap-1.5">
        <label
          className="text-sm font-semibold text-slate"
          htmlFor="intervention-action"
        >
          Trabajo realizado
        </label>
        <textarea
          className="min-h-28 w-full resize-y rounded-xl border border-line bg-white px-3.5 py-3 text-sm text-slate outline-none transition placeholder:text-muted/70 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10"
          id="intervention-action"
          placeholder="Describe el diagnóstico y las acciones realizadas..."
          {...register('action')}
        />
        {errors.action?.message && (
          <span className="text-xs font-medium text-[#a33326]">
            {errors.action.message}
          </span>
        )}
      </div>
      <div>
        <Input
          error={errors.durationMinutes?.message}
          label="Duración en minutos"
          min={1}
          placeholder="Opcional"
          type="number"
          {...register('durationMinutes')}
        />
      </div>
      <Button
        className="w-full sm:w-fit"
        loading={createIntervention.isPending}
        type="submit"
      >
        Registrar intervención
      </Button>
    </form>
  );
}
