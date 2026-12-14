/**
 * @file MockTestimonialRepository.ts
 * @description Infrastructure Mock Repository implementing ITestimonialRepository reading from src/mock/ testimonials.ts.
 * @module infrastructure/repositories/mock
 */

import type { ITestimonialRepository } from '../../../domain/repositories/ITestimonialRepository';
import type { TestimonialEntity } from '../../../domain/entities/Testimonial';
import type { PaginationResult } from '../../../shared/types';
import { TESTIMONIALS } from '../../../mock/testimonials';

export class MockTestimonialRepository implements ITestimonialRepository {
  private mapToEntity(raw: (typeof TESTIMONIALS)[0]): TestimonialEntity {
    return {
      id: raw.id,
      customerName: raw.name,
      location: raw.location,
      serviceUsed: raw.serviceUsed,
      rating: raw.rating,
      comment: raw.comment,
      avatarUrl: raw.avatar,
      isVerified: raw.verified,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findById(id: string): Promise<TestimonialEntity | null> {
    const raw = TESTIMONIALS.find((t) => t.id === id);
    return raw ? this.mapToEntity(raw) : null;
  }

  public async findMany(ids: string[]): Promise<TestimonialEntity[]> {
    return TESTIMONIALS.filter((t) => ids.includes(t.id)).map((t) => this.mapToEntity(t));
  }

  public async findAll(): Promise<TestimonialEntity[]> {
    return TESTIMONIALS.map((t) => this.mapToEntity(t));
  }

  public async findFeatured(): Promise<TestimonialEntity[]> {
    return this.findAll();
  }

  public async findByService(serviceName: string): Promise<TestimonialEntity[]> {
    return TESTIMONIALS.filter((t) => t.serviceUsed.toLowerCase().includes(serviceName.toLowerCase())).map((t) => this.mapToEntity(t));
  }

  public async create(data: unknown): Promise<TestimonialEntity> {
    const all = await this.findAll();
    return (data as TestimonialEntity) || all[0];
  }

  public async update(id: string, data: unknown): Promise<TestimonialEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Testimonial ${id} not found`);
    return { ...item, ...(data as Partial<TestimonialEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return TESTIMONIALS.some((t) => t.id === id);
  }

  public async count(): Promise<number> {
    return TESTIMONIALS.length;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<TestimonialEntity>> {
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
