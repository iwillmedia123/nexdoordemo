/**
 * @file MockPaymentProvider.ts
 * @description Mock Payment Gateway Provider simulating Razorpay transactions.
 * @module infrastructure/providers/mock
 */

import type { IPaymentProvider, PaymentOrderParams, PaymentOrderResult, VerificationParams } from '../../../domain/providers/IPaymentProvider';
import type { Money } from '../../../domain/value-objects/Money';

export class MockPaymentProvider implements IPaymentProvider {
  public async createOrder(params: PaymentOrderParams): Promise<PaymentOrderResult> {
    const orderId = `order_mock_${Date.now()}`;
    return {
      orderId,
      transactionId: `txn_mock_${Math.random().toString(36).substring(7)}`,
      amount: params.amount,
      gateway: 'razorpay_mock',
      checkoutUrl: `https://checkout.razorpay.mock/pay?order_id=${orderId}`
    };
  }

  public async verifyPayment(params: VerificationParams): Promise<boolean> {
    return params.signature.length > 0;
  }

  public async capturePayment(_paymentId: string, _amount: Money): Promise<boolean> {
    return true;
  }

  public async refundPayment(_paymentId: string, _amount: Money, _reason?: string): Promise<boolean> {
    return true;
  }

  public async cancelPayment(_orderId: string): Promise<boolean> {
    return true;
  }

  public async getPaymentStatus(_paymentId: string): Promise<string> {
    return 'captured';
  }

  public async createInvoice(bookingId: string): Promise<string> {
    return `https://nexdoor.in/invoices/inv_mock_${bookingId}.pdf`;
  }
}
