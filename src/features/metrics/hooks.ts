import { useQuery } from '@tanstack/react-query';
import { metricsApi } from './api';

export function useMetricsSummary() {
  return useQuery({
    queryKey: ['metrics'],
    queryFn: metricsApi.getSummary,
  });
}

export function useMetricsDowntime() {
  return useQuery({
    queryKey: ['metrics', 'downtime'],
    queryFn: metricsApi.getDowntime,
  });
}
