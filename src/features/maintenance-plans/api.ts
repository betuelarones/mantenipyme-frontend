import { api, unwrapCollection } from '../../lib/api';
import type { CollectionResponse } from '../../lib/api';
import type { MaintenancePlan } from '../../types';

export interface MaintenancePlanFilters {
  equipmentId?: string;
}

export const maintenancePlansApi = {
  async list(filters: MaintenancePlanFilters = {}): Promise<MaintenancePlan[]> {
    const { data } = await api.get<CollectionResponse<MaintenancePlan>>(
      '/planes',
      { params: filters },
    );
    return unwrapCollection(data);
  },
};
