/**
 * @file AuditLog.ts
 * @description AuditLog Domain Entity for tracking system actions and entity modifications.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';

export interface AuditLogEntity extends BaseEntity {
  actorId: string;
  actorType: 'user' | 'system' | 'cron';
  action: string;
  entityType: string;
  entityId: string;
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
}
