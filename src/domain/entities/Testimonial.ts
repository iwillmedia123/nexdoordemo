/**
 * @file Testimonial.ts
 * @description Customer Testimonial Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface TestimonialEntity extends BaseEntity {
  customerName: string;
  location: string;
  serviceUsed: string;
  rating: number; // 1 to 5
  comment: string;
  avatarUrl?: string;
  isVerified: boolean;
}
