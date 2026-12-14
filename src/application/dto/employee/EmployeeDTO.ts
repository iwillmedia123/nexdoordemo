/**
 * @file EmployeeDTO.ts
 * @description Employee DTO.
 * @module application/dto/employee
 */

export interface EmployeeDTO {
  readonly id: string;
  readonly employeeCode: string;
  readonly fullName: string;
  readonly phoneFormatted: string;
  readonly isAvailable: boolean;
}
