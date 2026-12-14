/**
 * @file IEmployeeRepository.ts
 * @description Abstract repository interface for Employee entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { EmployeeEntity } from '../entities/Employee';

export interface IEmployeeRepository extends IRepository<EmployeeEntity> {
  findByCode(code: string): Promise<EmployeeEntity | null>;
  findAvailable(): Promise<EmployeeEntity[]>;
}
