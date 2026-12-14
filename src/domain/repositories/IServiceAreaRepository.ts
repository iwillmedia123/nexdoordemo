/**
 * @file IServiceAreaRepository.ts
 * @description Abstract repository interface for ServiceArea entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { ServiceAreaEntity } from '../entities/ServiceArea';

export interface IServiceAreaRepository extends IRepository<ServiceAreaEntity> {
  findByPincode(pincode: string): Promise<ServiceAreaEntity | null>;
  findAllActive(): Promise<ServiceAreaEntity[]>;
  findAllComingSoon(): Promise<ServiceAreaEntity[]>;
  isPincodeServiceable(pincode: string): Promise<boolean>;
}
