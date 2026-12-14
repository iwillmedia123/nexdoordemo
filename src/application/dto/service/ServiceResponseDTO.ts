/**
 * @file ServiceResponseDTO.ts
 * @description Detailed Service DTO optimized for UI page rendering.
 * @module application/dto/service
 */

export interface ServiceCategorySummaryDTO {
  readonly id: string;
  readonly key: string;
  readonly name: string;
  readonly description: string;
  readonly sqftRange?: string;
  readonly startingPriceDisplay: string;
  readonly startingPriceNumeric: number;
}

export interface ServiceResponseDTO {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly description: string;
  readonly iconName: string;
  readonly bannerImage: string;
  readonly startingPriceDisplay: string;
  readonly startingPriceNumeric: number;
  readonly estimatedDuration: string;
  readonly isPopular: boolean;
  readonly categories: readonly ServiceCategorySummaryDTO[];
}
