import type { ReactNode } from 'react';
import type { IncidentPriority, IncidentStatus } from '../../types';

type BadgeValue = IncidentPriority | IncidentStatus | 'ACTIVE' | 'INACTIVE' | 'OVERDUE' | 'DUE_SOON' | 'SCHEDULED' | 'COMPLETED';

interface BadgeProps {
  value: BadgeValue;
  children?: ReactNode;
}

const badgeStyles: Record<BadgeValue, string> = {
  LOW: 'bg-industrial/10 text-industrial',
  MEDIUM: 'bg-warning/10 text-warning',
  HIGH: 'bg-error/10 text-error',
  OPEN: 'bg-warning/10 text-warning',
  ASSIGNED: 'bg-assigned/10 text-assigned',
  CLOSED: 'bg-success/10 text-success',
  ACTIVE: 'bg-success/10 text-success',
  OVERDUE: 'bg-error/10 text-error',
  INACTIVE: 'bg-muted/15 text-muted',
  DUE_SOON: 'bg-warning/10 text-warning',
  SCHEDULED: 'bg-industrial/10 text-industrial',
  COMPLETED: 'bg-success/10 text-success',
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
  INACTIVE: 'Inactivo',
  DUE_SOON: 'Próximo',
  SCHEDULED: 'Programado',
  COMPLETED: 'Completado',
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
