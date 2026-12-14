import type { WorkingHours, BlockedDate, SlotCapacity } from '../types/availability.types';
import type { CreateBlockedDateDTO, UpdateWorkingHoursDTO } from '../dto/availability.dto';
import { INITIAL_WORKING_HOURS, INITIAL_BLOCKED_DATES, DEFAULT_SLOT_CAPACITY } from '../constants/availability.constants';

export class AvailabilityRepository {
  private static instance: AvailabilityRepository;
  private workingHours: WorkingHours[] = [...INITIAL_WORKING_HOURS];
  private blockedDates: BlockedDate[] = [...INITIAL_BLOCKED_DATES];
  private slotCapacity: SlotCapacity = { ...DEFAULT_SLOT_CAPACITY };

  public static getInstance(): AvailabilityRepository {
    if (!AvailabilityRepository.instance) {
      AvailabilityRepository.instance = new AvailabilityRepository();
    }
    return AvailabilityRepository.instance;
  }

  public async getWorkingHours(): Promise<WorkingHours[]> {
    return [...this.workingHours];
  }

  public async updateWorkingHours(dto: UpdateWorkingHoursDTO): Promise<WorkingHours> {
    const idx = this.workingHours.findIndex((w) => w.id === dto.id);
    if (idx === -1) {
      throw new Error(`Working hours ID ${dto.id} not found.`);
    }

    const existing = this.workingHours[idx];
    const updated: WorkingHours = {
      ...existing,
      startTime: dto.startTime !== undefined ? dto.startTime : existing.startTime,
      endTime: dto.endTime !== undefined ? dto.endTime : existing.endTime,
      isOpen: dto.isOpen !== undefined ? dto.isOpen : existing.isOpen,
    };

    this.workingHours[idx] = updated;
    return updated;
  }

  public async getBlockedDates(): Promise<BlockedDate[]> {
    return [...this.blockedDates];
  }

  public async createBlockedDate(dto: CreateBlockedDateDTO): Promise<BlockedDate> {
    const newBlocked: BlockedDate = {
      id: `bd_${Date.now()}`,
      date: dto.date,
      reason: dto.reason.trim(),
      isFullDay: dto.isFullDay,
    };

    this.blockedDates.unshift(newBlocked);
    return newBlocked;
  }

  public async deleteBlockedDate(id: string): Promise<void> {
    this.blockedDates = this.blockedDates.filter((b) => b.id !== id);
  }

  public async getSlotCapacity(): Promise<SlotCapacity> {
    return { ...this.slotCapacity };
  }
}
