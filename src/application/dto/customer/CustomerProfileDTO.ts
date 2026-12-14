/**
 * @file CustomerProfileDTO.ts
 * @description Customer Profile DTO.
 * @module application/dto/customer
 */

export interface CustomerProfileDTO {
  readonly id: string;
  readonly fullName: string;
  readonly phoneFormatted: string;
  readonly email?: string;
  readonly totalBookingsCount: number;
}
