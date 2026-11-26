import { api, unwrapCollection } from '../../lib/api';
import type { CollectionResponse } from '../../lib/api';
import type { MaintenancePlan } from '../../types';

export interface MaintenancePlanFilters {
  equipmentId?: string;
  status?: string;
}

export type MaintenancePlanPayload = Pick<MaintenancePlan, 'name' | 'equipmentId' | 'dueAt' | 'reminderDays'> & { responsibleId?: string };

export const maintenancePlansApi = {
  async list(filters: MaintenancePlanFilters = {}): Promise<MaintenancePlan[]> {
    const { data } = await api.get<CollectionResponse<MaintenancePlan>>(
      '/planes',
      { params: filters },
    );
    return unwrapCollection(data);
  },
  async upcoming(): Promise<MaintenancePlan[]> {
    const { data } = await api.get<CollectionResponse<MaintenancePlan>>('/planes/upcoming');
    return unwrapCollection(data);
  },
  async create(payload: MaintenancePlanPayload): Promise<MaintenancePlan> {
    const { data } = await api.post<MaintenancePlan>('/planes', payload);
    return data;
  },
  async update(id: string, payload: Partial<MaintenancePlanPayload>): Promise<MaintenancePlan> {
    const { data } = await api.patch<MaintenancePlan>(`/planes/${id}`, payload);
    return data;
  },
  async complete(id: string): Promise<MaintenancePlan> {
    const { data } = await api.patch<MaintenancePlan>(`/planes/${id}/complete`);
    return data;
  },
  async remove(id: string): Promise<void> {
    await api.delete(`/planes/${id}`);
  },
};
