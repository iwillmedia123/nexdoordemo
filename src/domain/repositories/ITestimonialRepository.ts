/**
 * @file ITestimonialRepository.ts
 * @description Abstract repository interface for Testimonial entities extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { TestimonialEntity } from '../entities/Testimonial';

export interface ITestimonialRepository extends IRepository<TestimonialEntity> {
  findFeatured(): Promise<TestimonialEntity[]>;
  findByService(serviceName: string): Promise<TestimonialEntity[]>;
}
