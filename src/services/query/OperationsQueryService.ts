import { OperationsRepository } from '../../repositories/OperationsRepository';
import type { OperationsQueueItem, OperationsMetrics, OperationsFilterOptions } from '../../types/operations.types';
import { OperationsDashboardAggregator } from '../application/OperationsDashboardAggregator';

export class OperationsQueryService {
  private repository: OperationsRepository;

  constructor() {
    this.repository = OperationsRepository.getInstance();
  }

  public async getQueueItems(options: OperationsFilterOptions = {}): Promise<OperationsQueueItem[]> {
    return this.repository.findAllQueueItems(options);
  }

  public async getDashboardMetrics(): Promise<OperationsMetrics> {
    const items = await this.repository.findAllQueueItems();
    return OperationsDashboardAggregator.aggregate(items);
  }
}
