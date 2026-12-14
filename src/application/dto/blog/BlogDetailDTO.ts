/**
 * @file BlogDetailDTO.ts
 * @description Detailed Blog Post DTO for full post views.
 * @module application/dto/blog
 */

import type { BlogCardDTO } from './BlogCardDTO';

export interface BlogDetailDTO extends BlogCardDTO {
  readonly content: string;
}
