/**
 * @file IBookingRepository.ts
 * @description Abstract repository interface for Booking aggregate roots extending IRepository.
 * @module domain/repositories
 */

import type { IRepository } from './IRepository';
import type { BookingEntity } from '../entities/Booking';
import type { BookingStatus } from '../../shared/enums';
import type { CreateBookingDTO, UpdateBookingDTO } from '../../application/dto/booking';

export interface IBookingRepository extends IRepository<BookingEntity, CreateBookingDTO, UpdateBookingDTO> {
  findByReferenceCode(code: string): Promise<BookingEntity | null>;
  findByCustomerId(customerId: string): Promise<BookingEntity[]>;
  findByStatus(status: BookingStatus): Promise<BookingEntity[]>;
  updateStatus(id: string, status: BookingStatus): Promise<boolean>;
}
