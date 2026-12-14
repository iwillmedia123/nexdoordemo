/**
 * @file PaymentMapper.ts
 * @description Dedicated Mapper for Payment & Refund entities and DTOs.
 * @module application/mappers
 */

import type { PaymentEntity } from '../../domain/entities/Payment';
import type { RefundEntity } from '../../domain/entities/Refund';
import type { PaymentResponseDTO, RefundResponseDTO } from '../dto/payment';

export class PaymentMapper {
  public static toPaymentDTO(entity: PaymentEntity): PaymentResponseDTO {
    return {
      id: entity.id,
      bookingId: entity.bookingId,
      amountDisplay: entity.amount.formatDisplay(),
      amountNumeric: entity.amount.amount,
      status: entity.status,
      transactionId: entity.reference.transactionId,
      gateway: entity.reference.gateway,
      paymentMethod: entity.paymentMethod
    };
  }

  public static toRefundDTO(entity: RefundEntity): RefundResponseDTO {
    return {
      id: entity.id,
      bookingId: entity.bookingId,
      amountDisplay: entity.amount.formatDisplay(),
      status: entity.status,
      reason: entity.reason
    };
  }
}
