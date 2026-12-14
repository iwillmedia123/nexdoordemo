/**
 * @file IPaymentService.ts
 * @description Domain Service Contract for payment orchestration, verification, refunds, and invoicing.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { PaymentResponseDTO, RefundResponseDTO } from '../dto/payment';
import type { Money } from '../../domain/value-objects/Money';

export interface IPaymentService {
  createPayment(bookingId: string, amount: Money): Promise<Result<PaymentResponseDTO>>;
  verifyPayment(orderId: string, paymentId: string, signature: string): Promise<Result<boolean>>;
  refundPayment(bookingId: string, amount: Money, reason?: string): Promise<Result<RefundResponseDTO>>;
  generateInvoice(bookingId: string): Promise<Result<string>>;
}
