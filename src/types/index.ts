export const userRoles = ['MANAGER', 'OPERATOR', 'TECHNICIAN'] as const;
export type UserRole = (typeof userRoles)[number];

export const incidentPriorities = ['LOW', 'MEDIUM', 'HIGH'] as const;
export type IncidentPriority = (typeof incidentPriorities)[number];

export const incidentStatuses = ['OPEN', 'ASSIGNED', 'CLOSED'] as const;
export type IncidentStatus = (typeof incidentStatuses)[number];

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

export interface Equipment {
  id: string;
  name: string;
  area: string;
  code: string;
  responsibleId?: string | null;
  responsibleName?: string | null;
  createdAt?: string;
  nextMaintenance?: Pick<MaintenancePlan, 'id' | 'name' | 'dueAt' | 'reminderDays' | 'responsibleName'> | null;
  status?: string;
  manufacturer?: string | null;
  model?: string | null;
  serialNumber?: string | null;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  equipmentId: string;
  equipmentName?: string;
  dueAt: string;
  frequency?: string;
  responsibleName: string;
  responsibleId?: string | null;
  reminderDays: number;
  completedAt?: string | null;
  status: 'OVERDUE' | 'DUE_SOON' | 'SCHEDULED' | 'COMPLETED';
}

export interface Incident {
  id: string;
  equipmentId: string;
  equipmentName?: string;
  symptom: string;
  priority: IncidentPriority;
  status: IncidentStatus;
  createdAt: string;
  reporterName?: string;
  assignedToId?: string | null;
  assignedToName?: string | null;
}

export interface Intervention {
  id: string;
  incidentId: string;
  equipmentName?: string;
  summary: string;
  actions?: string;
  partsUsed?: string | null;
  durationMinutes?: number | null;
  action?: string;
  occurredAt: string;
  technicianName: string;
}

export interface MetricsSummary {
  equipmentCount: number;
  openIncidentCount: number;
  assignedIncidentCount: number;
  closedIncidentCount: number;
  overdueMaintenanceCount: number;
  upcomingMaintenanceCount: number;
  completedInterventionCount: number;
}

export interface EquipmentDowntime {
  equipmentId: string;
  equipmentName: string;
  totalDowntimeMinutes: number;
  averageDowntimeMinutes: number;
}

export interface ManagedUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
}

export interface PageResult<T> {
  items: T[];
  total?: number;
}
