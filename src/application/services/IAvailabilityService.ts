/**
 * @file IAvailabilityService.ts
 * @description Domain Service Contract for schedule slot availability and reservation locks.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';

export interface AvailableSlotDTO {
  readonly slotTime: string;
  readonly isAvailable: boolean;
  readonly remainingCapacity: number;
}

export interface IAvailabilityService {
  getAvailableSlots(serviceId: string, date: string, areaId?: string): Promise<Result<AvailableSlotDTO[]>>;
  lockSlot(serviceId: string, date: string, timeSlot: string, customerId: string): Promise<Result<string>>;
  releaseSlot(lockId: string): Promise<Result<boolean>>;
  validateAvailability(serviceId: string, date: string, timeSlot: string): Promise<Result<boolean>>;
}
