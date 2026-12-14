/**
 * @file ISearchProvider.ts
 * @description Vendor-agnostic search engine provider interface (e.g. Algolia, MeiliSearch, Elastic).
 * @module domain/providers
 */

import type { PaginationResult } from '../../shared/types';

export interface SearchOptions {
  filters?: Record<string, unknown>;
  sortBy?: string;
  page?: number;
  limit?: number;
}

export interface ISearchProvider {
  search<T>(query: string, indexName: string, options?: SearchOptions): Promise<PaginationResult<T>>;
  indexDocument<T>(indexName: string, documentId: string, document: T): Promise<boolean>;
  deleteDocument(indexName: string, documentId: string): Promise<boolean>;
}
