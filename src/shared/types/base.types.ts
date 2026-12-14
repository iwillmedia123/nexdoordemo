/**
 * @file base.types.ts
 * @description Enterprise-grade generic TypeScript utility types.
 * @module shared/types
 */

/** Allows a type T or null */
export type Nullable<T> = T | null;

/** Allows a type T or undefined */
export type Optional<T> = T | undefined;

/** Allows a type T, null, or undefined */
export type NullableOptional<T> = T | null | undefined;

/** Recursively makes all properties of T optional */
export type DeepPartial<T> = T extends object
  ? { [P in keyof T]?: DeepPartial<T[P]> }
  : T;

/** Key-value dictionary map with string keys */
export type Dictionary<T = unknown> = Record<string, T>;

/** Extract value types of an object or record */
export type ValueOf<T> = T[keyof T];

/** Represents an asynchronous operation result promise */
export type AsyncResult<T, E = Error> = Promise<{ data: Nullable<T>; error: Nullable<E> }>;

/** Standard API HTTP response wrapper */
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: Nullable<T>;
  errors?: string[];
  meta?: Dictionary;
  timestamp: string;
}

/** Paginated API response structure */
export interface PaginationResult<T> {
  items: T[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/** Sort direction type */
export type SortDirection = 'asc' | 'desc';

/** Generic base status type */
export type BaseStatus = 'active' | 'inactive' | 'pending' | 'archived' | 'suspended';
