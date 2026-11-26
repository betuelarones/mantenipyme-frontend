import { api, unwrapCollection, type CollectionResponse } from '../../lib/api';
import type { ManagedUser, UserRole } from '../../types';

export interface UserPayload {
  fullName: string;
  email: string;
  role: UserRole;
  password?: string;
}

export const usersApi = {
  async list(): Promise<ManagedUser[]> {
    const { data } = await api.get<CollectionResponse<ManagedUser>>('/usuarios');
    return unwrapCollection(data);
  },
  async create(payload: UserPayload): Promise<ManagedUser> {
    const { data } = await api.post<ManagedUser>('/usuarios', payload);
    return data;
  },
  async update(id: string, payload: Partial<UserPayload> & { active?: boolean }): Promise<ManagedUser> {
    const { data } = await api.patch<ManagedUser>(`/usuarios/${id}`, payload);
    return data;
  },
};
