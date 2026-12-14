import { DashboardRepository } from '../../repositories/DashboardRepository';
import type { ExecutiveSummaryMetrics, HealthStatusMetrics } from '../../types/dashboard.types';

export class DashboardQueryService {
  private repository: DashboardRepository;

  constructor() {
    this.repository = DashboardRepository.getInstance();
  }

  public async getExecutiveMetrics(): Promise<ExecutiveSummaryMetrics> {
    return this.repository.fetchExecutiveMetrics();
  }

  public async getHealthMetrics(): Promise<HealthStatusMetrics> {
    return this.repository.fetchHealthMetrics();
  }
}
