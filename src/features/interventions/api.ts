import { api, unwrapCollection, unwrapEntity } from '../../lib/api';
import type {
  CollectionResponse,
  EntityResponse,
} from '../../lib/api';
import type { Intervention } from '../../types';

export interface InterventionFilters {
  incidentId?: string;
  equipmentId?: string;
}

export interface CreateInterventionPayload {
  incidentId: string;
  summary: string;
  actions: string;
  partsUsed?: string;
  durationMinutes?: number;
}

export const interventionsApi = {
  async list(filters: InterventionFilters = {}): Promise<Intervention[]> {
    const { data } = await api.get<CollectionResponse<Intervention>>(
      '/intervenciones',
      { params: filters },
    );
    return unwrapCollection(data);
  },

  async create(payload: CreateInterventionPayload): Promise<Intervention> {
    const { data } = await api.post<EntityResponse<Intervention>>(
      '/intervenciones',
      payload,
    );
    return unwrapEntity(data);
  },
};
