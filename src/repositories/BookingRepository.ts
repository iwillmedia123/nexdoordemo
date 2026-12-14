import type { BookingSnapshot } from '../types/booking.types';

export class BookingRepository {
  private static instance: BookingRepository;
  private bookings: BookingSnapshot[] = [];

  public static getInstance(): BookingRepository {
    if (!BookingRepository.instance) {
      BookingRepository.instance = new BookingRepository();
    }
    return BookingRepository.instance;
  }

  public async save(snapshot: BookingSnapshot): Promise<BookingSnapshot> {
    this.bookings.unshift(snapshot);
    return snapshot;
  }

  public async findById(id: string): Promise<BookingSnapshot | null> {
    const booking = this.bookings.find((b) => b.id === id);
    return booking || null;
  }

  public async findByTrackingId(trackingId: string): Promise<BookingSnapshot | null> {
    const booking = this.bookings.find((b) => b.trackingId.toUpperCase() === trackingId.toUpperCase().trim());
    return booking || null;
  }

  public async findAll(): Promise<BookingSnapshot[]> {
    return [...this.bookings];
  }
}
