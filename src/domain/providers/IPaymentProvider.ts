/**
 * @file IPaymentProvider.ts
 * @description Vendor-agnostic payment gateway provider interface (e.g. Razorpay, Stripe, Demo).
 * @module domain/providers
 */

import type { Money } from '../value-objects/Money';

export interface PaymentOrderParams {
  bookingId: string;
  amount: Money;
  currency: string;
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
}

export interface PaymentOrderResult {
  orderId: string;
  transactionId: string;
  amount: Money;
  gateway: string;
  checkoutUrl?: string;
}

export interface VerificationParams {
  orderId: string;
  paymentId: string;
  signature: string;
}

export interface IPaymentProvider {
  createOrder(params: PaymentOrderParams): Promise<PaymentOrderResult>;
  verifyPayment(params: VerificationParams): Promise<boolean>;
  capturePayment(paymentId: string, amount: Money): Promise<boolean>;
  refundPayment(paymentId: string, amount: Money, reason?: string): Promise<boolean>;
  cancelPayment(orderId: string): Promise<boolean>;
  getPaymentStatus(paymentId: string): Promise<string>;
  createInvoice(bookingId: string): Promise<string>;
}
