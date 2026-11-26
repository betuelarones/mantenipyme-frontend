import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { equipmentApi } from './api';
import type { Equipment } from '../../types';

export function useEquipments() {
  return useQuery({
    queryKey: ['equipment'],
    queryFn: equipmentApi.list,
  });
}

export function useEquipment(id: string) {
  return useQuery({
    queryKey: ['equipment', id],
    queryFn: () => equipmentApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useSaveEquipment() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: { id?: string; payload: Omit<Equipment, 'id'> }) =>
      input.id
        ? equipmentApi.update(input.id, input.payload)
        : equipmentApi.create(input.payload),
    onSuccess: async (equipment) => {
      await client.invalidateQueries({ queryKey: ['equipment'] });
      await client.invalidateQueries({ queryKey: ['equipment', equipment.id] });
    },
  });
}
