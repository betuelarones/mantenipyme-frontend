import { useQuery } from '@tanstack/react-query';
import { equipmentApi } from './api';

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
