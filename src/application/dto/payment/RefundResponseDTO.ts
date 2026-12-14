/**
 * @file RefundResponseDTO.ts
 * @description Refund Response DTO.
 * @module application/dto/payment
 */

export interface RefundResponseDTO {
  readonly id: string;
  readonly bookingId: string;
  readonly amountDisplay: string;
  readonly status: string;
  readonly reason: string;
}
