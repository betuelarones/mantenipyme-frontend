import { api, unwrapCollection, unwrapEntity } from '../../lib/api';
import type {
  CollectionResponse,
  EntityResponse,
} from '../../lib/api';
import type {
  Incident,
  IncidentPriority,
  IncidentStatus,
} from '../../types';

export interface IncidentFilters {
  equipmentId?: string;
  assignedToId?: string;
  status?: IncidentStatus;
  priority?: IncidentPriority;
}

export interface CreateIncidentPayload {
  equipmentId: string;
  symptom: string;
  priority: IncidentPriority;
}

export const incidentsApi = {
  async list(filters: IncidentFilters = {}): Promise<Incident[]> {
    const { data } = await api.get<CollectionResponse<Incident>>(
      '/incidencias',
      { params: filters },
    );
    return unwrapCollection(data);
  },

  async getById(id: string): Promise<Incident> {
    const { data } = await api.get<EntityResponse<Incident>>(
      `/incidencias/${id}`,
    );
    return unwrapEntity(data);
  },

  async create(payload: CreateIncidentPayload): Promise<Incident> {
    const { data } = await api.post<EntityResponse<Incident>>(
      '/incidencias',
      payload,
    );
    return unwrapEntity(data);
  },

  async close(id: string): Promise<Incident> {
    const { data } = await api.patch<EntityResponse<Incident>>(
      `/incidencias/${id}/close`,
    );
    return unwrapEntity(data);
  },
  async assign(id: string, assignedToId: string): Promise<Incident> {
    const { data } = await api.patch<EntityResponse<Incident>>(
      `/incidencias/${id}/assign`,
      { assignedToId },
    );
    return unwrapEntity(data);
  },
};
