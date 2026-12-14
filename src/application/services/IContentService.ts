/**
 * @file IContentService.ts
 * @description Domain Service Contract for aggregated website page content.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { ServiceSummaryDTO } from '../dto/service';
import type { TestimonialDTO } from '../dto/testimonial';

export interface LandingPageDataDTO {
  readonly featuredServices: readonly ServiceSummaryDTO[];
  readonly testimonials: readonly TestimonialDTO[];
  readonly cleanedCountDisplay: string;
  readonly ratingDisplay: string;
  readonly hubsCount: number;
}

export interface AboutPageDataDTO {
  readonly title: string;
  readonly story: string;
  readonly vision: string;
  readonly hubsCount: number;
}

export interface IContentService {
  getLandingPageData(): Promise<Result<LandingPageDataDTO>>;
  getAboutPageData(): Promise<Result<AboutPageDataDTO>>;
}
