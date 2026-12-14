/**
 * @file ServiceListItemDTO.ts
 * @description Lightweight Service List DTO for dropdown selections.
 * @module application/dto/service
 */

export interface ServiceListItemDTO {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
}
