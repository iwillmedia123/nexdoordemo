/**
 * @file IServiceService.ts
 * @description Domain Service Contract for managing catalog services, categories, and packages.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { ServiceResponseDTO, ServiceSummaryDTO, ServiceListItemDTO } from '../dto/service';
import type { ServiceCategoryEntity } from '../../domain/entities/ServiceCategory';
import type { ServicePackageEntity } from '../../domain/entities/ServicePackage';

export interface IServiceService {
  getFeaturedServices(): Promise<Result<ServiceSummaryDTO[]>>;
  searchServices(query: string): Promise<Result<ServiceSummaryDTO[]>>;
  getServiceDetails(slugOrId: string): Promise<Result<ServiceResponseDTO>>;
  getServiceCategories(serviceId: string): Promise<Result<ServiceCategoryEntity[]>>;
  getPackages(serviceId: string): Promise<Result<ServicePackageEntity[]>>;
  getAllServicesList(): Promise<Result<ServiceListItemDTO[]>>;
}
