import { api, unwrapEntity } from '../../lib/api';
import type { EntityResponse } from '../../lib/api';
import type { EquipmentDowntime, MetricsSummary } from '../../types';

export const metricsApi = {
  async getSummary(): Promise<MetricsSummary> {
    const { data } = await api.get<EntityResponse<MetricsSummary>>('/metricas/summary');
    return unwrapEntity(data);
  },
  async getDowntime(): Promise<EquipmentDowntime[]> {
    const { data } = await api.get<EquipmentDowntime[]>('/metricas/downtime');
    return data;
  },
};
