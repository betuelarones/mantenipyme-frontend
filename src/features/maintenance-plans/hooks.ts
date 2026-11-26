import { useQuery } from '@tanstack/react-query';
import {
  maintenancePlansApi,
  type MaintenancePlanFilters,
} from './api';

export function useMaintenancePlans(filters: MaintenancePlanFilters = {}) {
  return useQuery({
    queryKey: ['maintenance-plans', filters],
    queryFn: () => maintenancePlansApi.list(filters),
  });
}
