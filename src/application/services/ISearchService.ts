/**
 * @file ISearchService.ts
 * @description Domain Service Contract for global application search.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { ServiceSummaryDTO } from '../dto/service';

export interface GlobalSearchResultDTO {
  readonly services: readonly ServiceSummaryDTO[];
  readonly blogPosts: readonly { readonly id: string; readonly title: string; readonly slug: string }[];
}

export interface ISearchService {
  searchAll(query: string): Promise<Result<GlobalSearchResultDTO>>;
}
