/**
 * @file MediaFile.ts
 * @description MediaFile Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { FileInformation } from '../value-objects/FileInformation';

export interface MediaFileEntity extends BaseEntity {
  file: FileInformation;
  uploadedByUserId?: string;
  folder: string;
  tags: string[];
}
