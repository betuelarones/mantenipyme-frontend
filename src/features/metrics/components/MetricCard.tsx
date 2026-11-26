import type { LucideIcon } from 'lucide-react';
import { Card } from '../../../components/ui/Card';

interface MetricCardProps {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
  accent?: boolean;
}

export function MetricCard({
  label,
  value,
  note,
  icon: Icon,
  accent = false,
}: MetricCardProps) {
  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-muted">{label}</p>
          <p className="mt-4 font-display text-4xl font-semibold tracking-[-0.06em] text-slate">
            {value}
          </p>
          <p className="mt-2 text-xs text-muted">{note}</p>
        </div>
        <span
          className={`grid size-10 place-items-center rounded-xl ${accent ? 'bg-[#f7ede8] text-terracotta' : 'bg-cream text-slate'}`}
        >
          <Icon aria-hidden="true" className="size-[18px]" />
        </span>
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 h-0.5 ${accent ? 'bg-terracotta' : 'bg-slate/10'}`}
      />
    </Card>
  );
}
