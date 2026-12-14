/**
 * @file SubmitBookingUseCase.ts
 * @description Application Use Case orchestrating multi-step booking submission.
 * @module application/use-cases/booking
 */

import type { IBookingService } from '../../services/IBookingService';
import type { CreateBookingDTO } from '../../dto/booking/CreateBookingDTO';
import type { BookingResponseDTO } from '../../dto/booking/BookingResponseDTO';
import { Result } from '../../../shared/core/Result';

export class SubmitBookingUseCase {
  private readonly bookingService: IBookingService;

  constructor(bookingService: IBookingService) {
    this.bookingService = bookingService;
  }

  public async execute(input: CreateBookingDTO): Promise<Result<BookingResponseDTO>> {
    const validRes = await this.bookingService.validateBooking(input);
    if (validRes.isFailure) {
      return Result.fail<BookingResponseDTO>(validRes.getError());
    }
    return this.bookingService.prepareBooking(input);
  }
}
