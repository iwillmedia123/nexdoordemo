import { BookingRepository } from '../../repositories/BookingRepository';
import type { CreateBookingOrderDTO } from '../../dto/booking.dto';
import type { BookingSnapshot } from '../../types/booking.types';
import { BookingWorkflowService } from './BookingWorkflowService';
import { BookingSnapshotGenerator } from './BookingSnapshotGenerator';
import { validateGuestDetails } from '../../validators/booking.validator';

export class BookingApplicationService {
  private repository: BookingRepository;
  private workflowService: BookingWorkflowService;

  constructor() {
    this.repository = BookingRepository.getInstance();
    this.workflowService = new BookingWorkflowService();
  }

  public async submitBooking(dto: CreateBookingOrderDTO): Promise<BookingSnapshot> {
    const guestValidation = validateGuestDetails(dto.wizardState.guestDetails);
    if (!guestValidation.isValid) {
      throw new Error(Object.values(guestValidation.errors).join(' '));
    }

    const pricingResult = await this.workflowService.calculateWizardPrice(dto.wizardState);
    const snapshot = BookingSnapshotGenerator.generate(dto.wizardState, pricingResult);

    await this.repository.save(snapshot);
    return snapshot;
  }
}
