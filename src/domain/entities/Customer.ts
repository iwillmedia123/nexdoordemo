/**
 * @file Customer.ts
 * @description Customer Domain Entity.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { EmailAddress } from '../value-objects/EmailAddress';
import type { PhoneNumber } from '../value-objects/PhoneNumber';

export interface CustomerEntity extends BaseEntity {
  fullName: string;
  phone: PhoneNumber;
  email?: EmailAddress;
  defaultAddressId?: string;
  addressIds: string[];
  bookingIds: string[];
}
