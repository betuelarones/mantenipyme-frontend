import { api, unwrapCollection, unwrapEntity } from '../../lib/api';
import type { CollectionResponse, EntityResponse } from '../../lib/api';
import type { Equipment } from '../../types';

export const equipmentApi = {
  async list(): Promise<Equipment[]> {
    const { data } = await api.get<CollectionResponse<Equipment>>('/equipos');
    return unwrapCollection(data);
  },

  async getById(id: string): Promise<Equipment> {
    const { data } = await api.get<EntityResponse<Equipment>>(`/equipos/${id}`);
    return unwrapEntity(data);
  },
  async create(payload: Omit<Equipment, 'id'>): Promise<Equipment> {
    const { data } = await api.post<Equipment>('/equipos', payload);
    return data;
  },
  async update(id: string, payload: Partial<Omit<Equipment, 'id'>>): Promise<Equipment> {
    const { data } = await api.patch<Equipment>(`/equipos/${id}`, payload);
    return data;
  },
};
