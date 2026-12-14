/**
 * @file UpdateCustomerProfileUseCase.ts
 * @description Application Use Case for updating customer account details.
 * @module application/use-cases/customer
 */

import type { ICustomerService } from '../../services/ICustomerService';
import type { CustomerProfileDTO } from '../../dto/customer/CustomerProfileDTO';
import { Result } from '../../../shared/core/Result';

export interface UpdateCustomerProfileInput {
  customerId: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

export class UpdateCustomerProfileUseCase {
  private readonly customerService: ICustomerService;

  constructor(customerService: ICustomerService) {
    this.customerService = customerService;
  }

  public async execute(input: UpdateCustomerProfileInput): Promise<Result<CustomerProfileDTO>> {
    return this.customerService.updateCustomer(input.customerId, {
      fullName: input.fullName
    });
  }
}
