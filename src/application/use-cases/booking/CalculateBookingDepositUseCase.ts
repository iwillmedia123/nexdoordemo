/**
 * @file CalculateBookingDepositUseCase.ts
 * @description Application Use Case for calculating initial advance deposit required.
 * @module application/use-cases/booking
 */

import type { IPricingService } from '../../services/IPricingService';
import type { Money } from '../../../domain/value-objects/Money';
import { Result } from '../../../shared/core/Result';

export class CalculateBookingDepositUseCase {
  private readonly pricingService: IPricingService;

  constructor(pricingService: IPricingService) {
    this.pricingService = pricingService;
  }

  public async execute(totalAmount: Money, serviceId: string): Promise<Result<Money>> {
    return this.pricingService.calculateDeposit(totalAmount, serviceId);
  }
}
