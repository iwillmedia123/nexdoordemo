/**
 * @file ServiceSummaryDTO.ts
 * @description Compact Service Summary DTO for card widgets & navigation menus.
 * @module application/dto/service
 */

export interface ServiceSummaryDTO {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly iconName: string;
  readonly startingPriceDisplay: string;
  readonly isPopular: boolean;
}
