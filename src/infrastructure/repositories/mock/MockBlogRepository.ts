/**
 * @file MockBlogRepository.ts
 * @description Infrastructure Mock Repository implementing IBlogRepository reading from src/mock/blogs.ts.
 * @module infrastructure/repositories/mock
 */

import type { IBlogRepository } from '../../../domain/repositories/IBlogRepository';
import type { BlogEntity } from '../../../domain/entities/Blog';
import type { BlogCategoryEntity } from '../../../domain/entities/BlogCategory';
import type { PaginationResult } from '../../../shared/types';
import { BLOG_POSTS } from '../../../mock/blogs';
import { Slug } from '../../../domain/value-objects/Slug';
import { ImageInformation } from '../../../domain/value-objects/ImageInformation';

export class MockBlogRepository implements IBlogRepository {
  private mapToEntity(raw: (typeof BLOG_POSTS)[0]): BlogEntity {
    return {
      id: raw.id,
      slug: new Slug(raw.slug),
      categoryId: raw.category,
      title: raw.title,
      excerpt: raw.excerpt,
      content: raw.content,
      author: raw.author,
      coverImage: new ImageInformation(raw.image, raw.title),
      readTimeMinutes: parseInt(raw.readTime) || 5,
      publishedAt: raw.publishedAt,
      tags: raw.tags,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findById(id: string): Promise<BlogEntity | null> {
    const raw = BLOG_POSTS.find((b) => b.id === id);
    return raw ? this.mapToEntity(raw) : null;
  }

  public async findBySlug(slug: string): Promise<BlogEntity | null> {
    const raw = BLOG_POSTS.find((b) => b.slug === slug);
    return raw ? this.mapToEntity(raw) : null;
  }

  public async findMany(ids: string[]): Promise<BlogEntity[]> {
    return BLOG_POSTS.filter((b) => ids.includes(b.id)).map((b) => this.mapToEntity(b));
  }

  public async findAll(): Promise<BlogEntity[]> {
    return BLOG_POSTS.map((b) => this.mapToEntity(b));
  }

  public async findByCategory(categorySlug: string): Promise<BlogEntity[]> {
    return BLOG_POSTS.filter((b) => b.category.toLowerCase() === categorySlug.toLowerCase()).map((b) => this.mapToEntity(b));
  }

  public async findAllCategories(): Promise<BlogCategoryEntity[]> {
    const uniqueCatNames = Array.from(new Set(BLOG_POSTS.map((b) => b.category)));
    return uniqueCatNames.map((cat, idx) => ({
      id: `cat-${idx + 1}`,
      slug: new Slug(cat),
      name: cat,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    }));
  }

  public async create(data: unknown): Promise<BlogEntity> {
    const all = await this.findAll();
    return (data as BlogEntity) || all[0];
  }

  public async update(id: string, data: unknown): Promise<BlogEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Blog ${id} not found`);
    return { ...item, ...(data as Partial<BlogEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return BLOG_POSTS.some((b) => b.id === id);
  }

  public async count(): Promise<number> {
    return BLOG_POSTS.length;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<BlogEntity>> {
    const items = await this.findAll();
    const startIndex = (page - 1) * limit;
    return {
      items: items.slice(startIndex, startIndex + limit),
      totalItems: items.length,
      currentPage: page,
      totalPages: Math.ceil(items.length / limit),
      pageSize: limit,
      hasNextPage: startIndex + limit < items.length,
      hasPreviousPage: page > 1
    };
  }
}
