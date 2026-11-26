import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  interventionsApi,
  type InterventionFilters,
} from './api';

export function useInterventions(filters: InterventionFilters = {}) {
  return useQuery({
    queryKey: ['interventions', filters],
    queryFn: () => interventionsApi.list(filters),
  });
}

export function useCreateIntervention() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: interventionsApi.create,
    onSuccess: async (intervention) => {
      await queryClient.invalidateQueries({ queryKey: ['interventions'] });
      await queryClient.invalidateQueries({
        queryKey: ['incidents', intervention.incidentId],
      });
      await queryClient.invalidateQueries({ queryKey: ['metrics'] });
    },
  });
}
