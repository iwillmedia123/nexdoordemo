/**
 * @file BaseEntity.ts
 * @description Base interface for all domain and database entities.
 * @module shared/core
 */

import type { Nullable } from '../types/base.types';

/**
 * BaseEntity interface that every domain entity and database record extends.
 */
export interface BaseEntity {
  /** Unique entity identifier (UUID v4) */
  id: string;
  
  /** Timestamp when entity was created */
  createdAt: Date | string;
  
  /** Timestamp when entity was last updated */
  updatedAt: Date | string;
  
  /** Soft-delete timestamp (null if active) */
  deletedAt: Nullable<Date | string>;
  
  /** ID of user/system process that created this entity */
  createdBy: Nullable<string>;
  
  /** ID of user/system process that last modified this entity */
  updatedBy: Nullable<string>;
  
  /** Optimistic locking version number */
  version: number;
  
  /** Flag indicating active entity state */
  isActive: boolean;
}
