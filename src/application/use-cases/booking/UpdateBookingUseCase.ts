/**
 * @file UpdateBookingUseCase.ts
 * @description Application Use Case orchestrating booking updates.
 * @module application/use-cases/booking
 */

import type { IBookingService } from '../../services/IBookingService';
import type { UpdateBookingDTO } from '../../dto/booking/UpdateBookingDTO';
import type { BookingResponseDTO } from '../../dto/booking/BookingResponseDTO';
import { Result } from '../../../shared/core/Result';

export interface UpdateBookingInput {
  bookingId: string;
  updateData: UpdateBookingDTO;
}

export class UpdateBookingUseCase {
  private readonly bookingService: IBookingService;

  constructor(bookingService: IBookingService) {
    this.bookingService = bookingService;
  }

  public async execute(input: UpdateBookingInput): Promise<Result<BookingResponseDTO>> {
    return this.bookingService.updateBooking(input.bookingId, input.updateData);
  }
}
