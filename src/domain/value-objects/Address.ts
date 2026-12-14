/**
 * @file Address.ts
 * @description Immutable Address Value Object representing customer location details.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';

export interface AddressProps {
  fullName: string;
  phone: string;
  email?: string;
  addressLine1: string;
  addressLine2?: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export class Address {
  public readonly fullName: string;
  public readonly phone: string;
  public readonly email?: string;
  public readonly addressLine1: string;
  public readonly addressLine2?: string;
  public readonly area: string;
  public readonly city: string;
  public readonly state: string;
  public readonly pincode: string;
  public readonly landmark?: string;

  constructor(props: AddressProps) {
    if (!props.fullName || props.fullName.trim().length < 2) {
      throw new ValidationError('Full name must be at least 2 characters long.');
    }
    if (!props.addressLine1 || props.addressLine1.trim().length < 3) {
      throw new ValidationError('Address line 1 is required.');
    }
    if (!props.area || props.area.trim().length === 0) {
      throw new ValidationError('Area / Locality is required.');
    }
    if (!props.pincode || !/^\d{6}$/.test(props.pincode.trim())) {
      throw new ValidationError('Valid 6-digit Indian Pincode is required.');
    }

    this.fullName = props.fullName.trim();
    this.phone = props.phone.trim();
    this.email = props.email?.trim();
    this.addressLine1 = props.addressLine1.trim();
    this.addressLine2 = props.addressLine2?.trim();
    this.area = props.area.trim();
    this.city = props.city?.trim() || 'Kochi';
    this.state = props.state?.trim() || 'Kerala';
    this.pincode = props.pincode.trim();
    this.landmark = props.landmark?.trim();

    Object.freeze(this);
  }

  public getFullFormattedAddress(): string {
    const line2Str = this.addressLine2 ? `, ${this.addressLine2}` : '';
    const landmarkStr = this.landmark ? ` (Near ${this.landmark})` : '';
    return `${this.addressLine1}${line2Str}, ${this.area}, ${this.city}, ${this.state} - ${this.pincode}${landmarkStr}`;
  }
}
