/**
 * @file PaymentResponseDTO.ts
 * @description Payment Response DTO.
 * @module application/dto/payment
 */

export interface PaymentResponseDTO {
  readonly id: string;
  readonly bookingId: string;
  readonly amountDisplay: string;
  readonly amountNumeric: number;
  readonly status: string;
  readonly transactionId: string;
  readonly gateway: string;
  readonly paymentMethod: string;
}
