import { AvailabilityRepository } from '../../repositories/AvailabilityRepository';
import type { WorkingHours, BlockedDate, SlotCapacity } from '../../types/availability.types';

export class AvailabilityQueryService {
  private repository: AvailabilityRepository;

  constructor() {
    this.repository = AvailabilityRepository.getInstance();
  }

  public async getWorkingHours(): Promise<WorkingHours[]> {
    return this.repository.getWorkingHours();
  }

  public async getBlockedDates(): Promise<BlockedDate[]> {
    return this.repository.getBlockedDates();
  }

  public async getSlotCapacity(): Promise<SlotCapacity> {
    return this.repository.getSlotCapacity();
  }
}
