/**
 * @file IBlogService.ts
 * @description Domain Service Contract for blog posts and categories.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { BlogCardDTO, BlogDetailDTO } from '../dto/blog';

export interface IBlogService {
  getBlogPosts(page?: number, limit?: number): Promise<Result<BlogCardDTO[]>>;
  getBlogPostBySlug(slug: string): Promise<Result<BlogDetailDTO>>;
  getBlogCategories(): Promise<Result<string[]>>;
}
