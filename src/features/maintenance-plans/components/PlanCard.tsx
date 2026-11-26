import { CalendarClock, Repeat2, UserRound } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { formatDate } from '../../../lib/format';
import type { MaintenancePlan } from '../../../types';

interface PlanCardProps {
  plan: MaintenancePlan;
}

export function PlanCard({ plan }: PlanCardProps) {
  const isOverdue = new Date(plan.dueAt).getTime() < Date.now();

  return (
    <Card as="article" className="flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-[#f7ede8] text-terracotta">
          <CalendarClock aria-hidden="true" className="size-5" />
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${isOverdue ? 'bg-[#f7e5df] text-[#a63d1e]' : 'bg-[#e6efe7] text-[#42684b]'}`}
        >
          {isOverdue ? 'Atrasado' : 'Programado'}
        </span>
      </div>
      <h2 className="mt-5 font-display text-lg font-semibold text-slate">
        {plan.name}
      </h2>
      <p className="mt-1 text-sm text-muted">
        {plan.equipmentName ?? 'Equipo sin nombre'}
      </p>
      <div className="mt-5 grid gap-3 border-t border-line pt-4">
        <p className="flex items-center gap-2 text-xs text-muted">
          <CalendarClock aria-hidden="true" className="size-3.5" />
          Próxima fecha: <span className="font-semibold text-slate">{formatDate(plan.dueAt)}</span>
        </p>
        <p className="flex items-center gap-2 text-xs text-muted">
          <UserRound aria-hidden="true" className="size-3.5" />
          Responsable: <span className="font-semibold text-slate">{plan.responsibleName}</span>
        </p>
        {plan.frequency && (
          <p className="flex items-center gap-2 text-xs text-muted">
            <Repeat2 aria-hidden="true" className="size-3.5" />
            Frecuencia: <span className="font-semibold text-slate">{plan.frequency}</span>
          </p>
        )}
      </div>
    </Card>
  );
}
