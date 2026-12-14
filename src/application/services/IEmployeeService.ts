/**
 * @file IEmployeeService.ts
 * @description Domain Service Contract for workforce dispatch and assignment.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';
import type { EmployeeDTO } from '../dto/employee';

export interface IEmployeeService {
  getAvailableEmployees(serviceId: string, date: string, timeSlot: string): Promise<Result<EmployeeDTO[]>>;
  assignEmployeeToBooking(bookingId: string, employeeId: string): Promise<Result<boolean>>;
  getEmployeeSchedule(employeeId: string, date: string): Promise<Result<EmployeeDTO>>;
}
