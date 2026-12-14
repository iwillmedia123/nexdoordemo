import type { WorkingHours, BlockedDate, SlotCapacity, AvailableSlot, AvailabilityCheckResult } from '../../types/availability.types';

export class AvailabilityCalculator {
  public static calculate(
    targetDate: string,
    workingHoursList: WorkingHours[],
    blockedDates: BlockedDate[],
    capacity: SlotCapacity
  ): AvailabilityCheckResult {
    const checkDateObj = new Date(targetDate);
    const dayNames: WorkingHours['dayOfWeek'][] = [
      'SUNDAY',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
    ];
    const targetDayName = dayNames[checkDateObj.getDay()];

    const workingHours = workingHoursList.find((w) => w.dayOfWeek === targetDayName);
    const blocked = blockedDates.find((b) => b.date === targetDate);

    // Stage 1 & 2: Working Hours & Blocked Dates Check
    if (blocked && blocked.isFullDay) {
      return {
        date: targetDate,
        isDateAvailable: false,
        reasonIfNotAvailable: `Blocked: ${blocked.reason}`,
        slots: [],
        checkedAt: new Date().toISOString(),
      };
    }

    if (!workingHours || !workingHours.isOpen) {
      return {
        date: targetDate,
        isDateAvailable: false,
        reasonIfNotAvailable: `Store closed on ${targetDayName}s.`,
        slots: [],
        checkedAt: new Date().toISOString(),
      };
    }

    // Stage 3 & 4: Slot Capacity Generation
    const slots: AvailableSlot[] = [
      {
        slotTime: '09:00 AM',
        maxCapacity: capacity.maxConcurrentBookings,
        currentBookings: 2,
        remainingCapacity: capacity.maxConcurrentBookings - 2,
        isAvailable: true,
      },
      {
        slotTime: '11:30 AM',
        maxCapacity: capacity.maxConcurrentBookings,
        currentBookings: 5,
        remainingCapacity: 0,
        isAvailable: false,
        unavailabilityReason: 'Maximum daily capacity reached for this slot.',
      },
      {
        slotTime: '02:30 PM',
        maxCapacity: capacity.maxConcurrentBookings,
        currentBookings: 1,
        remainingCapacity: capacity.maxConcurrentBookings - 1,
        isAvailable: true,
      },
      {
        slotTime: '05:00 PM',
        maxCapacity: capacity.maxConcurrentBookings,
        currentBookings: 3,
        remainingCapacity: capacity.maxConcurrentBookings - 3,
        isAvailable: true,
      },
    ];

    return {
      date: targetDate,
      isDateAvailable: true,
      slots,
      checkedAt: new Date().toISOString(),
    };
  }
}
