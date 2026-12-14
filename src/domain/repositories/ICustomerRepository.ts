/**
 * @file ICustomerRepository.ts
 * @description Abstract repository interface for Customer entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { CustomerEntity } from '../entities/Customer';
import type { CustomerAddressEntity } from '../entities/CustomerAddress';

export interface ICustomerRepository extends IRepository<CustomerEntity> {
  findByPhone(phone: string): Promise<CustomerEntity | null>;
  findByEmail(email: string): Promise<CustomerEntity | null>;
  findAddressesByCustomerId(customerId: string): Promise<CustomerAddressEntity[]>;
}
