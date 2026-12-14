/**
 * @file MockSearchProvider.ts
 * @description Mock Search Provider simulating Algolia/MeiliSearch.
 * @module infrastructure/providers/mock
 */

import type { ISearchProvider, SearchOptions } from '../../../domain/providers/ISearchProvider';
import type { PaginationResult } from '../../../shared/types';

export class MockSearchProvider implements ISearchProvider {
  public async search<T>(_query: string, _indexName: string, _options?: SearchOptions): Promise<PaginationResult<T>> {
    return {
      items: [],
      totalItems: 0,
      currentPage: 1,
      totalPages: 0,
      pageSize: 10,
      hasNextPage: false,
      hasPreviousPage: false
    };
  }

  public async indexDocument<T>(_indexName: string, _documentId: string, _document: T): Promise<boolean> {
    return true;
  }

  public async deleteDocument(_indexName: string, _documentId: string): Promise<boolean> {
    return true;
  }
}
