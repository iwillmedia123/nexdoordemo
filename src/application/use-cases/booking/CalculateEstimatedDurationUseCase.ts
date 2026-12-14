/**
 * @file CalculateEstimatedDurationUseCase.ts
 * @description Application Use Case for calculating estimated service duration based on scope.
 * @module application/use-cases/booking
 */

import type { IServiceService } from '../../services/IServiceService';
import { Result } from '../../../shared/core/Result';

export class CalculateEstimatedDurationUseCase {
  private readonly serviceService: IServiceService;

  constructor(serviceService: IServiceService) {
    this.serviceService = serviceService;
  }

  public async execute(serviceId: string): Promise<Result<string>> {
    const detailsRes = await this.serviceService.getServiceDetails(serviceId);
    if (detailsRes.isFailure) {
      return Result.fail<string>(detailsRes.getError());
    }
    return Result.ok<string>(detailsRes.getValue().estimatedDuration);
  }
}
