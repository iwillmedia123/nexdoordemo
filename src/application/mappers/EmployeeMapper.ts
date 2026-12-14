/**
 * @file EmployeeMapper.ts
 * @description Dedicated Mapper for Employee entities and DTOs.
 * @module application/mappers
 */

import type { EmployeeEntity } from '../../domain/entities/Employee';
import type { EmployeeDTO } from '../dto/employee';

export class EmployeeMapper {
  public static toDTO(entity: EmployeeEntity): EmployeeDTO {
    return {
      id: entity.id,
      employeeCode: entity.employeeCode,
      fullName: entity.fullName,
      phoneFormatted: entity.phone.getFormatted(),
      isAvailable: entity.isAvailable
    };
  }
}
