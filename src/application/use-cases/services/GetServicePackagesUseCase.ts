/**
 * @file GetServicePackagesUseCase.ts
 * @description Application Use Case for retrieving available service packages.
 * @module application/use-cases/services
 */

import type { IServiceService } from '../../services/IServiceService';
import type { ServicePackageEntity } from '../../../domain/entities/ServicePackage';
import { Result } from '../../../shared/core/Result';

export class GetServicePackagesUseCase {
  private readonly serviceService: IServiceService;

  constructor(serviceService: IServiceService) {
    this.serviceService = serviceService;
  }

  public async execute(serviceId: string): Promise<Result<ServicePackageEntity[]>> {
    return this.serviceService.getPackages(serviceId);
  }
}
