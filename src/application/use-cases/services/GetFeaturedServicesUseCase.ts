/**
 * @file GetFeaturedServicesUseCase.ts
 * @description Application Use Case for fetching featured catalog services.
 * @module application/use-cases/services
 */

import type { IServiceService } from '../../services/IServiceService';
import type { ServiceSummaryDTO } from '../../dto/service/ServiceSummaryDTO';
import { Result } from '../../../shared/core/Result';

export class GetFeaturedServicesUseCase {
  private readonly serviceService: IServiceService;

  constructor(serviceService: IServiceService) {
    this.serviceService = serviceService;
  }

  public async execute(): Promise<Result<ServiceSummaryDTO[]>> {
    return this.serviceService.getFeaturedServices();
  }
}
