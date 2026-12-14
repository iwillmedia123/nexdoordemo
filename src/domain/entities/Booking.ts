/**
 * @file Booking.ts
 * @description Flexible Root Booking Entity supporting any future service without hardcoded service fields.
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { BookingStatus, PaymentStatus } from '../../shared/enums';
import type { BookingReference } from '../value-objects/BookingReference';
import type { Money } from '../value-objects/Money';
import type { Address } from '../value-objects/Address';
import type { TimeSlot } from '../value-objects/TimeSlot';

export interface BookingEntity extends BaseEntity {
  reference: BookingReference;
  customerId: string;
  assignedEmployeeId?: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  
  scheduledDate: string; // ISO Date YYYY-MM-DD
  timeSlot: TimeSlot;
  address: Address;
  
  items: string[]; // BookingItem IDs
  
  estimatedTotal: Money;
  depositAmount: Money;
  balanceAmount: Money;
  
  customerNotes?: string;
  adminNotes?: string;
  cancellationReason?: string;
}
