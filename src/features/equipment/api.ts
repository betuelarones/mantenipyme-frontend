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
};
