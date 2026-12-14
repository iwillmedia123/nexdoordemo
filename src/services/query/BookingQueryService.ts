import { BookingRepository } from '../../repositories/BookingRepository';
import type { BookingSnapshot } from '../../types/booking.types';

export class BookingQueryService {
  private repository: BookingRepository;

  constructor() {
    this.repository = BookingRepository.getInstance();
  }

  public async getBookings(): Promise<BookingSnapshot[]> {
    return this.repository.findAll();
  }

  public async getBookingByTrackingId(trackingId: string): Promise<BookingSnapshot | null> {
    return this.repository.findByTrackingId(trackingId);
  }
}
