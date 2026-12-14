/**
 * @file IBookingService.ts
 * @description Domain Service Contract for managing multi-step booking workflows.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { CreateBookingDTO, BookingResponseDTO, BookingSummaryDTO, UpdateBookingDTO } from '../dto/booking';

export interface EstimatedPriceBreakdownDTO {
  readonly subtotal: number;
  readonly discount: number;
  readonly deposit: number;
  readonly total: number;
  readonly currency: string;
}

export interface IBookingService {
  prepareBooking(input: CreateBookingDTO): Promise<Result<BookingResponseDTO>>;
  validateBooking(input: CreateBookingDTO): Promise<Result<boolean>>;
  calculateEstimate(input: CreateBookingDTO): Promise<Result<EstimatedPriceBreakdownDTO>>;
  confirmBooking(bookingId: string, paymentTransactionId?: string): Promise<Result<BookingResponseDTO>>;
  cancelBooking(bookingId: string, reason?: string): Promise<Result<boolean>>;
  completeBooking(bookingId: string): Promise<Result<boolean>>;
  getBookingDetails(bookingIdOrRef: string): Promise<Result<BookingResponseDTO>>;
  getCustomerBookings(customerId: string): Promise<Result<BookingSummaryDTO[]>>;
  updateBooking(bookingId: string, updateInput: UpdateBookingDTO): Promise<Result<BookingResponseDTO>>;
}
