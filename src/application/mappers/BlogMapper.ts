/**
 * @file BlogMapper.ts
 * @description Dedicated Mapper for Blog entities and DTOs.
 * @module application/mappers
 */

import type { BlogEntity } from '../../domain/entities/Blog';
import type { BlogCardDTO, BlogDetailDTO } from '../dto/blog';

export class BlogMapper {
  public static toCardDTO(entity: BlogEntity): BlogCardDTO {
    return {
      id: entity.id,
      slug: entity.slug.value,
      title: entity.title,
      excerpt: entity.excerpt,
      coverImageUrl: entity.coverImage.url,
      authorName: entity.author.name,
      authorRole: entity.author.role,
      authorAvatar: entity.author.avatar,
      publishedAt: entity.publishedAt,
      readTimeMinutes: entity.readTimeMinutes,
      tags: entity.tags
    };
  }

  public static toDetailDTO(entity: BlogEntity): BlogDetailDTO {
    return {
      ...BlogMapper.toCardDTO(entity),
      content: entity.content
    };
  }
}
