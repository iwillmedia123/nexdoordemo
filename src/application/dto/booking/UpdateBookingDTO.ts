/**
 * @file UpdateBookingDTO.ts
 * @description Input DTO for updating booking schedule or address details.
 * @module application/dto/booking
 */

import type { CustomerAddressInputDTO } from './CreateBookingDTO';

export interface UpdateBookingDTO {
  readonly scheduledDate?: string;
  readonly timeSlotStart?: string;
  readonly timeSlotEnd?: string;
  readonly address?: CustomerAddressInputDTO;
  readonly customerNotes?: string;
  readonly status?: string;
}
