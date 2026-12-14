/**
 * @file TestimonialMapper.ts
 * @description Dedicated Mapper for Testimonial entities and DTOs.
 * @module application/mappers
 */

import type { TestimonialEntity } from '../../domain/entities/Testimonial';
import type { TestimonialDTO } from '../dto/testimonial';

export class TestimonialMapper {
  public static toDTO(entity: TestimonialEntity): TestimonialDTO {
    return {
      id: entity.id,
      customerName: entity.customerName,
      location: entity.location,
      serviceUsed: entity.serviceUsed,
      rating: entity.rating,
      comment: entity.comment,
      avatarUrl: entity.avatarUrl,
      isVerified: entity.isVerified
    };
  }
}
