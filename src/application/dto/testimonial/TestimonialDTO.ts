/**
 * @file TestimonialDTO.ts
 * @description Customer Testimonial DTO.
 * @module application/dto/testimonial
 */

export interface TestimonialDTO {
  readonly id: string;
  readonly customerName: string;
  readonly location: string;
  readonly serviceUsed: string;
  readonly rating: number;
  readonly comment: string;
  readonly avatarUrl?: string;
  readonly isVerified: boolean;
}
