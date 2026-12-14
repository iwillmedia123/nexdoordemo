/**
 * @file IBlogRepository.ts
 * @description Abstract repository interface for Blog entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { BlogEntity } from '../entities/Blog';
import type { BlogCategoryEntity } from '../entities/BlogCategory';

export interface IBlogRepository extends IRepository<BlogEntity> {
  findBySlug(slug: string): Promise<BlogEntity | null>;
  findByCategory(categorySlug: string): Promise<BlogEntity[]>;
  findAllCategories(): Promise<BlogCategoryEntity[]>;
}
