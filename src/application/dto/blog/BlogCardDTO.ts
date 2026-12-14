/**
 * @file BlogCardDTO.ts
 * @description Blog Card DTO for grid displays.
 * @module application/dto/blog
 */

export interface BlogCardDTO {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly coverImageUrl: string;
  readonly authorName: string;
  readonly authorRole: string;
  readonly authorAvatar: string;
  readonly publishedAt: string;
  readonly readTimeMinutes: number;
  readonly tags: readonly string[];
}
