/**
 * @file ICustomerService.ts
 * @description Domain Service Contract for customer profile management and history.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { CustomerProfileDTO, CustomerAddressDTO } from '../dto/customer';
import type { CustomerEntity } from '../../domain/entities/Customer';
import type { Address } from '../../domain/value-objects/Address';

export interface ICustomerService {
  registerCustomer(fullName: string, phone: string, email?: string): Promise<Result<CustomerProfileDTO>>;
  updateCustomer(customerId: string, data: Partial<CustomerEntity>): Promise<Result<CustomerProfileDTO>>;
  getCustomerProfile(customerId: string): Promise<Result<CustomerProfileDTO>>;
  getCustomerHistory(customerId: string): Promise<Result<CustomerProfileDTO>>;
  addCustomerAddress(customerId: string, address: Address): Promise<Result<CustomerAddressDTO>>;
}
