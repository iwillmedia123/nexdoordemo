/**
 * @file Employee.ts
 * @description Employee Domain Entity (Cleaners, Supervisors, Admins).
 * @module domain/entities
 */

import type { BaseEntity } from '../../shared/core/BaseEntity';
import type { PhoneNumber } from '../value-objects/PhoneNumber';
import type { EmailAddress } from '../value-objects/EmailAddress';

export interface EmployeeEntity extends BaseEntity {
  employeeCode: string;
  fullName: string;
  phone: PhoneNumber;
  email?: EmailAddress;
  roleIds: string[];
  assignedHubId?: string;
  isAvailable: boolean;
}
