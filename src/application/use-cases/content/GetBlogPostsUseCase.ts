/**
 * @file GetBlogPostsUseCase.ts
 * @description Application Use Case for fetching blog posts.
 * @module application/use-cases/content
 */

import type { IBlogService } from '../../services/IBlogService';
import type { BlogCardDTO } from '../../dto/blog/BlogCardDTO';
import { Result } from '../../../shared/core/Result';

export class GetBlogPostsUseCase {
  private readonly blogService: IBlogService;

  constructor(blogService: IBlogService) {
    this.blogService = blogService;
  }

  public async execute(page?: number, limit?: number): Promise<Result<BlogCardDTO[]>> {
    return this.blogService.getBlogPosts(page, limit);
  }
}
