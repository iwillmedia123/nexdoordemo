import { AvailabilityRepository } from '../../repositories/AvailabilityRepository';
import type { CheckAvailabilityDTO, CreateBlockedDateDTO, UpdateWorkingHoursDTO } from '../../dto/availability.dto';
import type { AvailabilityCheckResult, BlockedDate, WorkingHours } from '../../types/availability.types';
import { AvailabilityCalculator } from './AvailabilityCalculator';
import { validateCheckAvailabilityInput, validateCreateBlockedDate } from '../../validators/availability.validator';

export class AvailabilityApplicationService {
  private repository: AvailabilityRepository;

  constructor() {
    this.repository = AvailabilityRepository.getInstance();
  }

  public async checkAvailability(dto: CheckAvailabilityDTO): Promise<AvailabilityCheckResult> {
    const validation = validateCheckAvailabilityInput(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }

    const [workingHours, blockedDates, capacity] = await Promise.all([
      this.repository.getWorkingHours(),
      this.repository.getBlockedDates(),
      this.repository.getSlotCapacity(),
    ]);

    return AvailabilityCalculator.calculate(dto.date, workingHours, blockedDates, capacity);
  }

  public async createBlockedDate(dto: CreateBlockedDateDTO): Promise<BlockedDate> {
    const validation = validateCreateBlockedDate(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.createBlockedDate(dto);
  }

  public async updateWorkingHours(dto: UpdateWorkingHoursDTO): Promise<WorkingHours> {
    return this.repository.updateWorkingHours(dto);
  }

  public async deleteBlockedDate(id: string): Promise<void> {
    await this.repository.deleteBlockedDate(id);
  }
}
