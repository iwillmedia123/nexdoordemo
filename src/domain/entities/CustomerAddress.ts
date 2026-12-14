/**
 * @file CustomerAddress.ts
 * @description CustomerAddress Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { AddressType } from '../../shared/enums';
import type { Address } from '../value-objects/Address';

export interface CustomerAddressEntity extends BaseEntity {
  customerId: string;
  type: AddressType;
  address: Address;
  isDefault: boolean;
}
