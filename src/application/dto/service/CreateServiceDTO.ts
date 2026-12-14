/**
 * @file CreateServiceDTO.ts
 * @description Input DTO for creating a new Service.
 * @module application/dto/service
 */

export interface CreateServiceDTO {
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly iconName: string;
  readonly bannerImage: string;
  readonly startingPriceAmount: number;
  readonly startingPriceCurrency?: string;
  readonly estimatedDuration: string;
  readonly isPopular?: boolean;
}
