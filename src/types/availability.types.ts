export interface WorkingHours {
  id: string;
  dayOfWeek: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY';
  startTime: string; // e.g. "08:00"
  endTime: string;   // e.g. "19:00"
  isOpen: boolean;
}

export interface BlockedDate {
  id: string;
  date: string; // YYYY-MM-DD
  reason: string;
  isFullDay: boolean;
}

export interface SlotCapacity {
  maxConcurrentBookings: number;
  slotDurationMinutes: number;
  bufferMinutes: number;
}

export interface AvailableSlot {
  slotTime: string; // e.g. "09:00 AM"
  maxCapacity: number;
  currentBookings: number;
  remainingCapacity: number;
  isAvailable: boolean;
  unavailabilityReason?: string;
}

export interface AvailabilityCheckInput {
  date: string; // YYYY-MM-DD
  requestedSlotTime?: string;
}

export interface AvailabilityCheckResult {
  date: string;
  isDateAvailable: boolean;
  slots: AvailableSlot[];
  reasonIfNotAvailable?: string;
  checkedAt: string;
}
