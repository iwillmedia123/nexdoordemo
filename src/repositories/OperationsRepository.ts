import type { OperationsQueueItem, OperationsFilterOptions } from '../types/operations.types';
import { INITIAL_MOCK_OPERATIONS_QUEUE } from '../constants/operations.constants';

export class OperationsRepository {
  private static instance: OperationsRepository;
  private queue: OperationsQueueItem[] = [...INITIAL_MOCK_OPERATIONS_QUEUE];

  public static getInstance(): OperationsRepository {
    if (!OperationsRepository.instance) {
      OperationsRepository.instance = new OperationsRepository();
    }
    return OperationsRepository.instance;
  }

  public async findAllQueueItems(options: OperationsFilterOptions = {}): Promise<OperationsQueueItem[]> {
    let result = [...this.queue];

    if (options.search && options.search.trim().length > 0) {
      const query = options.search.toLowerCase().trim();
      result = result.filter(
        (i) =>
          i.customerName.toLowerCase().includes(query) ||
          i.trackingId.toLowerCase().includes(query) ||
          i.serviceName.toLowerCase().includes(query)
      );
    }

    if (options.status && options.status !== 'ALL') {
      result = result.filter((i) => i.currentStatus === options.status);
    }

    if (options.isSlaWarningOnly) {
      result = result.filter((i) => i.isSlaWarning);
    }

    return result;
  }

  public async assignTeam(orderId: string, teamName: string): Promise<OperationsQueueItem> {
    const idx = this.queue.findIndex((i) => i.orderId === orderId);
    if (idx === -1) {
      throw new Error(`Order ${orderId} not found in operations queue.`);
    }

    const updated: OperationsQueueItem = {
      ...this.queue[idx],
      assignedTeam: teamName,
      currentStatus: 'TEAM_ASSIGNED',
      isSlaWarning: false,
    };

    this.queue[idx] = updated;
    return updated;
  }
}
