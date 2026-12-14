/**
 * @file CustomerMapper.ts
 * @description Dedicated Mapper for Customer entities and DTOs.
 * @module application/mappers
 */

import type { CustomerEntity } from '../../domain/entities/Customer';
import type { CustomerAddressEntity } from '../../domain/entities/CustomerAddress';
import type { CustomerProfileDTO, CustomerAddressDTO } from '../dto/customer';

export class CustomerMapper {
  public static toProfileDTO(entity: CustomerEntity): CustomerProfileDTO {
    return {
      id: entity.id,
      fullName: entity.fullName,
      phoneFormatted: entity.phone.getFormatted(),
      email: entity.email?.value,
      totalBookingsCount: entity.bookingIds.length
    };
  }

  public static toAddressDTO(entity: CustomerAddressEntity): CustomerAddressDTO {
    return {
      id: entity.id,
      type: entity.type,
      formattedAddress: entity.address.getFullFormattedAddress(),
      area: entity.address.area,
      pincode: entity.address.pincode,
      isDefault: entity.isDefault
    };
  }
}
