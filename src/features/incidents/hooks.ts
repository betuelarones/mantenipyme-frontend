import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { incidentsApi, type IncidentFilters } from './api';

export function useIncidents(filters: IncidentFilters = {}) {
  return useQuery({
    queryKey: ['incidents', filters],
    queryFn: () => incidentsApi.list(filters),
  });
}

export function useIncident(id: string) {
  return useQuery({
    queryKey: ['incidents', id],
    queryFn: () => incidentsApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateIncident() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: incidentsApi.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['incidents'] });
      await queryClient.invalidateQueries({ queryKey: ['metrics'] });
    },
  });
}

export function useCloseIncident() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: incidentsApi.close,
    onSuccess: async (incident) => {
      await queryClient.invalidateQueries({ queryKey: ['incidents'] });
      await queryClient.invalidateQueries({
        queryKey: ['incidents', incident.id],
      });
      await queryClient.invalidateQueries({ queryKey: ['metrics'] });
    },
  });
}

export function useAssignIncident() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { id: string; assignedToId: string }) =>
      incidentsApi.assign(input.id, input.assignedToId),
    onSuccess: async (incident) => {
      await queryClient.invalidateQueries({ queryKey: ['incidents'] });
      await queryClient.invalidateQueries({ queryKey: ['incidents', incident.id] });
      await queryClient.invalidateQueries({ queryKey: ['metrics'] });
    },
  });
}
