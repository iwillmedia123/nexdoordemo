/**
 * @file SearchServicesUseCase.ts
 * @description Application Use Case for catalog search operations.
 * @module application/use-cases/services
 */

import type { IServiceService } from '../../services/IServiceService';
import type { ServiceSummaryDTO } from '../../dto/service/ServiceSummaryDTO';
import { Result } from '../../../shared/core/Result';

export class SearchServicesUseCase {
  private readonly serviceService: IServiceService;

  constructor(serviceService: IServiceService) {
    this.serviceService = serviceService;
  }

  public async execute(query: string): Promise<Result<ServiceSummaryDTO[]>> {
    return this.serviceService.searchServices(query);
  }
}
