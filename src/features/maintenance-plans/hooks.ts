import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  maintenancePlansApi,
  type MaintenancePlanFilters,
  type MaintenancePlanPayload,
} from './api';

export function useMaintenancePlans(filters: MaintenancePlanFilters = {}) {
  return useQuery({
    queryKey: ['maintenance-plans', filters],
    queryFn: () => maintenancePlansApi.list(filters),
  });
}

export function useUpcomingMaintenancePlans() {
  return useQuery({
    queryKey: ['maintenance-plans', 'upcoming'],
    queryFn: maintenancePlansApi.upcoming,
  });
}

export function useSaveMaintenancePlan() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (input: { id?: string; payload: MaintenancePlanPayload }) =>
      input.id
        ? maintenancePlansApi.update(input.id, input.payload)
        : maintenancePlansApi.create(input.payload),
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['maintenance-plans'] });
      await client.invalidateQueries({ queryKey: ['metrics'] });
    },
  });
}

export function usePlanAction() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: { id: string; action: 'complete' | 'delete' }) => {
      if (input.action === 'complete') {
        await maintenancePlansApi.complete(input.id);
      } else {
        await maintenancePlansApi.remove(input.id);
      }
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['maintenance-plans'] });
      await client.invalidateQueries({ queryKey: ['metrics'] });
    },
  });
}
