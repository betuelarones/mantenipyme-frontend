import { api, unwrapEntity } from '../../lib/api';
import type { EntityResponse } from '../../lib/api';
import type { MetricsSummary } from '../../types';

export const metricsApi = {
  async getSummary(): Promise<MetricsSummary> {
    const { data } = await api.get<EntityResponse<MetricsSummary>>('/metricas');
    return unwrapEntity(data);
  },
};
