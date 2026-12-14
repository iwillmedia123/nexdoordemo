/**
 * @file IFaqRepository.ts
 * @description Abstract repository interface for FAQ entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { FAQEntity } from '../entities/FAQ';
import type { FAQCategoryEntity } from '../entities/FAQCategory';

export interface IFaqRepository extends IRepository<FAQEntity> {
  findByCategory(categoryCode: string): Promise<FAQEntity[]>;
  findAllCategories(): Promise<FAQCategoryEntity[]>;
}
