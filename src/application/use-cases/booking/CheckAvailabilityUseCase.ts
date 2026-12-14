/**
 * @file CheckAvailabilityUseCase.ts
 * @description Application Use Case for verifying slot availability on a target date.
 * @module application/use-cases/booking
 */

import type { IAvailabilityService, AvailableSlotDTO } from '../../services/IAvailabilityService';
import { Result } from '../../../shared/core/Result';

export interface CheckAvailabilityInput {
  serviceId: string;
  date: string;
  areaId?: string;
}

export class CheckAvailabilityUseCase {
  private readonly availabilityService: IAvailabilityService;

  constructor(availabilityService: IAvailabilityService) {
    this.availabilityService = availabilityService;
  }

  public async execute(input: CheckAvailabilityInput): Promise<Result<AvailableSlotDTO[]>> {
    return this.availabilityService.getAvailableSlots(input.serviceId, input.date, input.areaId);
  }
}
