/**
 * @file GetFAQUseCase.ts
 * @description Application Use Case for fetching FAQ items.
 * @module application/use-cases/content
 */

import type { FAQResponseDTO } from '../../dto/faq/FAQResponseDTO';
import { Result } from '../../../shared/core/Result';

export interface IFAQQueryService {
  getFAQS(categoryCode?: string): Promise<Result<FAQResponseDTO[]>>;
}

export class GetFAQUseCase {
  private readonly faqQueryService: IFAQQueryService;

  constructor(faqQueryService: IFAQQueryService) {
    this.faqQueryService = faqQueryService;
  }

  public async execute(categoryCode?: string): Promise<Result<FAQResponseDTO[]>> {
    return this.faqQueryService.getFAQS(categoryCode);
  }
}
