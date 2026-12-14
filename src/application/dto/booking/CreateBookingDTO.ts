/**
 * @file CreateBookingDTO.ts
 * @description Input DTO for creating a new booking request.
 * @module application/dto/booking
 */

export interface SelectedAttributeInputDTO {
  readonly attributeId: string;
  readonly valueId: string;
}

export interface CustomerAddressInputDTO {
  readonly fullName: string;
  readonly phone: string;
  readonly email?: string;
  readonly addressLine1: string;
  readonly addressLine2?: string;
  readonly area: string;
  readonly city?: string;
  readonly state?: string;
  readonly pincode: string;
  readonly landmark?: string;
}

export interface CreateBookingDTO {
  readonly serviceId: string;
  readonly packageId?: string;
  readonly selectedAttributes: readonly SelectedAttributeInputDTO[];
  readonly scheduledDate: string; // YYYY-MM-DD
  readonly timeSlotStart: string; // e.g. "11:30 AM"
  readonly timeSlotEnd?: string;
  readonly address: CustomerAddressInputDTO;
  readonly customerNotes?: string;
  readonly couponCode?: string;
}
