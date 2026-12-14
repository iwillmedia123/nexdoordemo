/**
 * @file PrepareBookingPaymentUseCase.ts
 * @description Application Use Case for initializing payment transactions.
 * @module application/use-cases/payment
 */

import type { IPaymentService } from '../../services/IPaymentService';
import type { PaymentResponseDTO } from '../../dto/payment/PaymentResponseDTO';
import type { Money } from '../../../domain/value-objects/Money';
import { Result } from '../../../shared/core/Result';

export interface PreparePaymentInput {
  bookingId: string;
  amount: Money;
}

export class PrepareBookingPaymentUseCase {
  private readonly paymentService: IPaymentService;

  constructor(paymentService: IPaymentService) {
    this.paymentService = paymentService;
  }

  public async execute(input: PreparePaymentInput): Promise<Result<PaymentResponseDTO>> {
    return this.paymentService.createPayment(input.bookingId, input.amount);
  }
}
