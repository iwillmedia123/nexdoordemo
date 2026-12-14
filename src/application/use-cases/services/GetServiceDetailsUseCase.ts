/**
 * @file GetServiceDetailsUseCase.ts
 * @description Application Use Case for fetching detailed service specifications.
 * @module application/use-cases/services
 */

import type { IServiceService } from '../../services/IServiceService';
import type { ServiceResponseDTO } from '../../dto/service/ServiceResponseDTO';
import { Result } from '../../../shared/core/Result';

export class GetServiceDetailsUseCase {
  private readonly serviceService: IServiceService;

  constructor(serviceService: IServiceService) {
    this.serviceService = serviceService;
  }

  public async execute(slugOrId: string): Promise<Result<ServiceResponseDTO>> {
    return this.serviceService.getServiceDetails(slugOrId);
  }
}
