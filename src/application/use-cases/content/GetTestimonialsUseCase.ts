/**
 * @file GetTestimonialsUseCase.ts
 * @description Application Use Case for fetching customer testimonials.
 * @module application/use-cases/content
 */

import type { IContentService } from '../../services/IContentService';
import type { TestimonialDTO } from '../../dto/testimonial/TestimonialDTO';
import { Result } from '../../../shared/core/Result';

export class GetTestimonialsUseCase {
  private readonly contentService: IContentService;

  constructor(contentService: IContentService) {
    this.contentService = contentService;
  }

  public async execute(): Promise<Result<TestimonialDTO[]>> {
    const res = await this.contentService.getLandingPageData();
    if (res.isFailure) {
      return Result.fail<TestimonialDTO[]>(res.getError());
    }
    return Result.ok<TestimonialDTO[]>(Array.from(res.getValue().testimonials));
  }
}
