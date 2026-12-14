/**
 * @file CancelBookingUseCase.ts
 * @description Application Use Case orchestrating booking cancellation.
 * @module application/use-cases/booking
 */

import type { IBookingService } from '../../services/IBookingService';
import { Result } from '../../../shared/core/Result';

export interface CancelBookingInput {
  bookingId: string;
  reason?: string;
}

export class CancelBookingUseCase {
  private readonly bookingService: IBookingService;

  constructor(bookingService: IBookingService) {
    this.bookingService = bookingService;
  }

  public async execute(input: CancelBookingInput): Promise<Result<boolean>> {
    return this.bookingService.cancelBooking(input.bookingId, input.reason);
  }
}
