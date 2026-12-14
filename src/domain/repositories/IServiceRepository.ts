/**
 * @file IServiceRepository.ts
 * @description Abstract repository interface for Service aggregate roots extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { ServiceEntity } from '../entities/Service';
import type { ServiceCategoryEntity } from '../entities/ServiceCategory';
import type { CreateServiceDTO, UpdateServiceDTO } from '../../application/dto/service';

export interface IServiceRepository extends IRepository<ServiceEntity, CreateServiceDTO, UpdateServiceDTO> {
  findBySlug(slug: string): Promise<ServiceEntity | null>;
  findFeatured(): Promise<ServiceEntity[]>;
  findCategoriesByServiceId(serviceId: string): Promise<ServiceCategoryEntity[]>;
}
