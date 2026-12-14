/**
 * @file IPaymentRepository.ts
 * @description Abstract repository interface for Payment entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { PaymentEntity } from '../entities/Payment';
import type { RefundEntity } from '../entities/Refund';

export interface IPaymentRepository extends IRepository<PaymentEntity> {
  findByBookingId(bookingId: string): Promise<PaymentEntity | null>;
  findByTransactionId(transactionId: string): Promise<PaymentEntity | null>;
  createRefund(refund: RefundEntity): Promise<RefundEntity>;
  findRefundsByBookingId(bookingId: string): Promise<RefundEntity[]>;
}
