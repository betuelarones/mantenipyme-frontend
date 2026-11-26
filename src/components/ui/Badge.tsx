import type { ReactNode } from 'react';
import type { IncidentPriority, IncidentStatus } from '../../types';

type BadgeValue = IncidentPriority | IncidentStatus | 'ACTIVE' | 'OVERDUE';

interface BadgeProps {
  value: BadgeValue;
  children?: ReactNode;
}

const badgeStyles: Record<BadgeValue, string> = {
  LOW: 'bg-[#e6efe7] text-[#42684b]',
  MEDIUM: 'bg-[#f5edda] text-[#8a681d]',
  HIGH: 'bg-[#f7e5df] text-[#a63d1e]',
  OPEN: 'bg-[#f7e5df] text-[#a63d1e]',
  ASSIGNED: 'bg-[#e4ebed] text-[#36515a]',
  CLOSED: 'bg-[#e6efe7] text-[#42684b]',
  ACTIVE: 'bg-[#e6efe7] text-[#42684b]',
  OVERDUE: 'bg-[#f7e5df] text-[#a63d1e]',
};

const badgeLabels: Record<BadgeValue, string> = {
  LOW: 'Baja',
  MEDIUM: 'Media',
  HIGH: 'Alta',
  OPEN: 'Abierta',
  ASSIGNED: 'Asignada',
  CLOSED: 'Cerrada',
  ACTIVE: 'Activo',
  OVERDUE: 'Atrasado',
};

export function Badge({ value, children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide ${badgeStyles[value]}`}
    >
      {children ?? badgeLabels[value]}
    </span>
  );
}
