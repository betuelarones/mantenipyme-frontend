import { ArrowUpRight, MapPin, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Equipment } from '../../../types';
import { Card } from '../../../components/ui/Card';

interface EquipmentCardProps {
  equipment: Equipment;
}

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <Link
      className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
      to={`/equipment/${equipment.id}`}
    >
      <Card
        as="article"
        className="h-full transition duration-200 group-hover:-translate-y-0.5 group-hover:border-[#d3b7a9] group-hover:shadow-[0_12px_30px_rgba(27,42,48,0.07)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f7ede8] text-terracotta">
            <Tag aria-hidden="true" className="size-5" />
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
          />
        </div>
        <h2 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate">
          {equipment.name}
        </h2>
        <div className="mt-3 grid gap-2 text-xs text-muted">
          <p className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-3.5" />
            {equipment.area}
          </p>
          {equipment.responsibleName && <p className="flex items-center gap-2"><MapPin aria-hidden="true" className="size-3.5" />{equipment.responsibleName}</p>}
          <p className="flex items-center gap-2">
            <Tag aria-hidden="true" className="size-3.5" />
            Código {equipment.code}
          </p>
        </div>
      </Card>
    </Link>
  );
}
