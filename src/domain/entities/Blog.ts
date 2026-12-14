/**
 * @file Blog.ts
 * @description Blog Post Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { Slug } from '../value-objects/Slug';
import type { ImageInformation } from '../value-objects/ImageInformation';

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogEntity extends BaseEntity {
  slug: Slug;
  categoryId: string;
  title: string;
  excerpt: string;
  content: string;
  author: BlogAuthor;
  coverImage: ImageInformation;
  readTimeMinutes: number;
  publishedAt: string;
  tags: string[];
}
