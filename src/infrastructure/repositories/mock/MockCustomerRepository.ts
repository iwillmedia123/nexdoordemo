/**
 * @file MockCustomerRepository.ts
 * @description Infrastructure Mock Repository implementing ICustomerRepository.
 * @module infrastructure/repositories/mock
 */

import type { ICustomerRepository } from '../../../domain/repositories/ICustomerRepository';
import type { CustomerEntity } from '../../../domain/entities/Customer';
import type { CustomerAddressEntity } from '../../../domain/entities/CustomerAddress';
import type { PaginationResult } from '../../../shared/types';
import { PhoneNumber } from '../../../domain/value-objects/PhoneNumber';
import { EmailAddress } from '../../../domain/value-objects/EmailAddress';

export class MockCustomerRepository implements ICustomerRepository {
  private customers: Map<string, CustomerEntity> = new Map();

  constructor() {
    const demo: CustomerEntity = {
      id: 'cust-demo-1',
      fullName: 'John Doe',
      phone: new PhoneNumber('9876543210'),
      email: new EmailAddress('john@example.com'),
      addressIds: ['addr-1'],
      bookingIds: ['demo-booking-1'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
    this.customers.set(demo.id, demo);
  }

  public async findById(id: string): Promise<CustomerEntity | null> {
    return this.customers.get(id) || null;
  }

  public async findByPhone(phone: string): Promise<CustomerEntity | null> {
    for (const c of this.customers.values()) {
      if (c.phone.digits === phone.replace(/\D/g, '')) return c;
    }
    return null;
  }

  public async findByEmail(email: string): Promise<CustomerEntity | null> {
    for (const c of this.customers.values()) {
      if (c.email?.value === email.toLowerCase()) return c;
    }
    return null;
  }

  public async findAddressesByCustomerId(_customerId: string): Promise<CustomerAddressEntity[]> {
    return [];
  }

  public async findMany(ids: string[]): Promise<CustomerEntity[]> {
    return ids.map((id) => this.customers.get(id)).filter((c): c is CustomerEntity => !!c);
  }

  public async findAll(): Promise<CustomerEntity[]> {
    return Array.from(this.customers.values());
  }

  public async create(data: unknown): Promise<CustomerEntity> {
    const customer = data as CustomerEntity;
    this.customers.set(customer.id, customer);
    return customer;
  }

  public async update(id: string, data: unknown): Promise<CustomerEntity> {
    const existing = this.customers.get(id);
    if (!existing) throw new Error(`Customer ${id} not found`);
    const updated = { ...existing, ...(data as Partial<CustomerEntity>) };
    this.customers.set(id, updated);
    return updated;
  }

  public async delete(id: string): Promise<boolean> {
    return this.customers.delete(id);
  }

  public async exists(id: string): Promise<boolean> {
    return this.customers.has(id);
  }

  public async count(): Promise<number> {
    return this.customers.size;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<CustomerEntity>> {
    const items = Array.from(this.customers.values());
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
