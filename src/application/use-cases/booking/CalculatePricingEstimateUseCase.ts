/**
 * @file CalculatePricingEstimateUseCase.ts
 * @description Pure application workflow use case for calculating dynamic service pricing.
 * @module application/use-cases/booking
 */

import type { IPricingService, PriceCalculationResultDTO } from '../../services/IPricingService';
import { Result } from '../../../shared/core/Result';

export interface PricingEstimateInput {
  serviceId: string;
  categoryId?: string;
  attributeValueIds?: string[];
  packageId?: string;
}

export class CalculatePricingEstimateUseCase {
  private readonly pricingService: IPricingService;

  constructor(pricingService: IPricingService) {
    this.pricingService = pricingService;
  }

  public async execute(input: PricingEstimateInput): Promise<Result<PriceCalculationResultDTO>> {
    return this.pricingService.calculatePrice(
      input.serviceId,
      input.categoryId,
      input.attributeValueIds,
      input.packageId
    );
  }
}
