/**
 * @file MockBookingRepository.ts
 * @description Infrastructure Mock Repository implementing IBookingRepository.
 * @module infrastructure/repositories/mock
 */

import type { IBookingRepository } from '../../../domain/repositories/IBookingRepository';
import type { BookingEntity } from '../../../domain/entities/Booking';
import type { BookingStatus } from '../../../shared/enums';
import type { PaginationResult } from '../../../shared/types';
import { BookingReference } from '../../../domain/value-objects/BookingReference';
import { Money } from '../../../domain/value-objects/Money';
import { Address } from '../../../domain/value-objects/Address';
import { TimeSlot } from '../../../domain/value-objects/TimeSlot';

export class MockBookingRepository implements IBookingRepository {
  private bookingsStore: Map<string, BookingEntity> = new Map();

  constructor() {
    const sample: BookingEntity = {
      id: 'demo-booking-1',
      reference: new BookingReference('NEX-849201'),
      customerId: 'cust-demo-1',
      status: 'CONFIRMED' as BookingStatus,
      paymentStatus: 'DEPOSIT_PAID' as any,
      scheduledDate: new Date().toISOString().split('T')[0],
      timeSlot: new TimeSlot('11:30 AM', '02:30 PM'),
      address: new Address({
        fullName: 'Demo Customer',
        phone: '9876543210',
        addressLine1: 'Infopark Road, Kakkanad',
        area: 'Kakkanad',
        city: 'Kochi',
        state: 'Kerala',
        pincode: '682030'
      }),
      items: [],
      estimatedTotal: Money.create(2499),
      depositAmount: Money.create(299),
      balanceAmount: Money.create(2200),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
    this.bookingsStore.set(sample.id, sample);
  }

  public async findById(id: string): Promise<BookingEntity | null> {
    return this.bookingsStore.get(id) || null;
  }

  public async findByReferenceCode(code: string): Promise<BookingEntity | null> {
    for (const b of this.bookingsStore.values()) {
      if (b.reference.code === code.toUpperCase()) return b;
    }
    return null;
  }

  public async findByCustomerId(customerId: string): Promise<BookingEntity[]> {
    return Array.from(this.bookingsStore.values()).filter((b) => b.customerId === customerId);
  }

  public async findByStatus(status: BookingStatus): Promise<BookingEntity[]> {
    return Array.from(this.bookingsStore.values()).filter((b) => b.status === status);
  }

  public async findMany(ids: string[]): Promise<BookingEntity[]> {
    return ids.map((id) => this.bookingsStore.get(id)).filter((b): b is BookingEntity => !!b);
  }

  public async findAll(): Promise<BookingEntity[]> {
    return Array.from(this.bookingsStore.values());
  }

  public async create(data: unknown): Promise<BookingEntity> {
    const booking = data as BookingEntity;
    this.bookingsStore.set(booking.id, booking);
    return booking;
  }

  public async update(id: string, data: unknown): Promise<BookingEntity> {
    const existing = this.bookingsStore.get(id);
    if (!existing) throw new Error(`Booking ${id} not found`);
    const updated = { ...existing, ...(data as Partial<BookingEntity>) };
    this.bookingsStore.set(id, updated);
    return updated;
  }

  public async updateStatus(id: string, status: BookingStatus): Promise<boolean> {
    const booking = this.bookingsStore.get(id);
    if (!booking) return false;
    this.bookingsStore.set(id, { ...booking, status });
    return true;
  }

  public async delete(id: string): Promise<boolean> {
    return this.bookingsStore.delete(id);
  }

  public async exists(id: string): Promise<boolean> {
    return this.bookingsStore.has(id);
  }

  public async count(): Promise<number> {
    return this.bookingsStore.size;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<BookingEntity>> {
    const items = Array.from(this.bookingsStore.values());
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
