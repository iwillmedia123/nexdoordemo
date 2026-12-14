/**
 * @file CustomerAddressDTO.ts
 * @description Customer Address DTO.
 * @module application/dto/customer
 */

export interface CustomerAddressDTO {
  readonly id: string;
  readonly type: string;
  readonly formattedAddress: string;
  readonly area: string;
  readonly pincode: string;
  readonly isDefault: boolean;
}
