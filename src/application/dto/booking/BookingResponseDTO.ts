/**
 * @file BookingResponseDTO.ts
 * @description Output DTO for detailed booking views and checkout summaries.
 * @module application/dto/booking
 */

import type { CustomerAddressInputDTO } from './CreateBookingDTO';

export interface BookingResponseDTO {
  readonly id: string;
  readonly referenceCode: string;
  readonly serviceName: string;
  readonly status: string;
  readonly paymentStatus: string;
  readonly scheduledDate: string;
  readonly timeSlotDisplay: string;
  readonly address: CustomerAddressInputDTO;
  readonly estimatedTotalDisplay: string;
  readonly estimatedTotalNumeric: number;
  readonly depositAmountDisplay: string;
  readonly depositAmountNumeric: number;
  readonly balanceAmountDisplay: string;
  readonly balanceAmountNumeric: number;
  readonly customerNotes?: string;
  readonly createdAt: string;
}
