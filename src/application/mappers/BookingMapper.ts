/**
 * @file BookingMapper.ts
 * @description Dedicated Mapper for converting Booking entities to DTOs and vice versa.
 * @module application/mappers
 */

import type { BookingEntity } from '../../domain/entities/Booking';
import type { BookingResponseDTO, BookingSummaryDTO } from '../dto/booking';

export class BookingMapper {
  /**
   * Maps a Domain BookingEntity to a detailed BookingResponseDTO
   */
  public static toResponseDTO(entity: BookingEntity, serviceName = 'Cleaning Service'): BookingResponseDTO {
    return {
      id: entity.id,
      referenceCode: entity.reference.code,
      serviceName,
      status: entity.status,
      paymentStatus: entity.paymentStatus,
      scheduledDate: entity.scheduledDate,
      timeSlotDisplay: entity.timeSlot.slotLabel,
      address: {
        fullName: entity.address.fullName,
        phone: entity.address.phone,
        email: entity.address.email,
        addressLine1: entity.address.addressLine1,
        addressLine2: entity.address.addressLine2,
        area: entity.address.area,
        city: entity.address.city,
        state: entity.address.state,
        pincode: entity.address.pincode,
        landmark: entity.address.landmark
      },
      estimatedTotalDisplay: entity.estimatedTotal.formatDisplay(),
      estimatedTotalNumeric: entity.estimatedTotal.amount,
      depositAmountDisplay: entity.depositAmount.formatDisplay(),
      depositAmountNumeric: entity.depositAmount.amount,
      balanceAmountDisplay: entity.balanceAmount.formatDisplay(),
      balanceAmountNumeric: entity.balanceAmount.amount,
      customerNotes: entity.customerNotes,
      createdAt: typeof entity.createdAt === 'string' ? entity.createdAt : entity.createdAt.toISOString()
    };
  }

  /**
   * Maps a Domain BookingEntity to a BookingSummaryDTO
   */
  public static toSummaryDTO(entity: BookingEntity, serviceName = 'Cleaning Service'): BookingSummaryDTO {
    return {
      id: entity.id,
      referenceCode: entity.reference.code,
      serviceName,
      status: entity.status,
      scheduledDate: entity.scheduledDate,
      estimatedTotalDisplay: entity.estimatedTotal.formatDisplay()
    };
  }
}
