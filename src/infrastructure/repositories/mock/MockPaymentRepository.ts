/**
 * @file MockPaymentRepository.ts
 * @description Infrastructure Mock Repository implementing IPaymentRepository.
 * @module infrastructure/repositories/mock
 */

import type { IPaymentRepository } from '../../../domain/repositories/IPaymentRepository';
import type { PaymentEntity } from '../../../domain/entities/Payment';
import type { RefundEntity } from '../../../domain/entities/Refund';
import type { PaginationResult } from '../../../shared/types';
import { Money } from '../../../domain/value-objects/Money';
import { PaymentReference } from '../../../domain/value-objects/PaymentReference';

export class MockPaymentRepository implements IPaymentRepository {
  private payments: Map<string, PaymentEntity> = new Map();
  private refunds: RefundEntity[] = [];

  constructor() {
    const demo: PaymentEntity = {
      id: 'pay-1',
      bookingId: 'demo-booking-1',
      amount: Money.create(299),
      status: 'CAPTURED' as any,
      reference: new PaymentReference('pay_rzp_mock_12345', 'razorpay'),
      paymentMethod: 'UPI',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
    this.payments.set(demo.id, demo);
  }

  public async findById(id: string): Promise<PaymentEntity | null> {
    return this.payments.get(id) || null;
  }

  public async findByBookingId(bookingId: string): Promise<PaymentEntity | null> {
    for (const p of this.payments.values()) {
      if (p.bookingId === bookingId) return p;
    }
    return null;
  }

  public async findByTransactionId(transactionId: string): Promise<PaymentEntity | null> {
    for (const p of this.payments.values()) {
      if (p.reference.transactionId === transactionId) return p;
    }
    return null;
  }

  public async createRefund(refund: RefundEntity): Promise<RefundEntity> {
    this.refunds.push(refund);
    return refund;
  }

  public async findRefundsByBookingId(bookingId: string): Promise<RefundEntity[]> {
    return this.refunds.filter((r) => r.bookingId === bookingId);
  }

  public async findMany(ids: string[]): Promise<PaymentEntity[]> {
    return ids.map((id) => this.payments.get(id)).filter((p): p is PaymentEntity => !!p);
  }

  public async findAll(): Promise<PaymentEntity[]> {
    return Array.from(this.payments.values());
  }

  public async create(data: unknown): Promise<PaymentEntity> {
    const payment = data as PaymentEntity;
    this.payments.set(payment.id, payment);
    return payment;
  }

  public async update(id: string, data: unknown): Promise<PaymentEntity> {
    const existing = this.payments.get(id);
    if (!existing) throw new Error(`Payment ${id} not found`);
    const updated = { ...existing, ...(data as Partial<PaymentEntity>) };
    this.payments.set(id, updated);
    return updated;
  }

  public async delete(id: string): Promise<boolean> {
    return this.payments.delete(id);
  }

  public async exists(id: string): Promise<boolean> {
    return this.payments.has(id);
  }

  public async count(): Promise<number> {
    return this.payments.size;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<PaymentEntity>> {
    const items = Array.from(this.payments.values());
    const startIndex = (page - 1) * limit;
    return {
      items: items.slice(startIndex, startIndex + limit),
      totalItems: items.length,
      currentPage: page,
      totalPages: Math.ceil(items.length / limit),
      pageSize: limit,
      hasNextPage: startIndex + limit < items.length,
      hasPreviousPage: page > 1
    };
  }
}
