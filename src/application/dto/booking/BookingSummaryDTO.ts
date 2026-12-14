/**
 * @file BookingSummaryDTO.ts
 * @description Compact Booking Summary DTO for customer dashboard lists.
 * @module application/dto/booking
 */

export interface BookingSummaryDTO {
  readonly id: string;
  readonly referenceCode: string;
  readonly serviceName: string;
  readonly status: string;
  readonly scheduledDate: string;
  readonly estimatedTotalDisplay: string;
}
