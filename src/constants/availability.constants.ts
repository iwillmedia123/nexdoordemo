import type { WorkingHours, BlockedDate, SlotCapacity } from '../types/availability.types';

export const DEFAULT_SLOT_CAPACITY: SlotCapacity = {
  maxConcurrentBookings: 5,
  slotDurationMinutes: 60,
  bufferMinutes: 15,
};

export const INITIAL_WORKING_HOURS: WorkingHours[] = [
  { id: 'wh_1', dayOfWeek: 'MONDAY', startTime: '08:00', endTime: '19:00', isOpen: true },
  { id: 'wh_2', dayOfWeek: 'TUESDAY', startTime: '08:00', endTime: '19:00', isOpen: true },
  { id: 'wh_3', dayOfWeek: 'WEDNESDAY', startTime: '08:00', endTime: '19:00', isOpen: true },
  { id: 'wh_4', dayOfWeek: 'THURSDAY', startTime: '08:00', endTime: '19:00', isOpen: true },
  { id: 'wh_5', dayOfWeek: 'FRIDAY', startTime: '08:00', endTime: '19:00', isOpen: true },
  { id: 'wh_6', dayOfWeek: 'SATURDAY', startTime: '08:00', endTime: '19:00', isOpen: true },
  { id: 'wh_7', dayOfWeek: 'SUNDAY', startTime: '09:00', endTime: '17:00', isOpen: true },
];

export const INITIAL_BLOCKED_DATES: BlockedDate[] = [
  { id: 'bd_1', date: '2026-08-15', reason: 'Independence Day Public Holiday', isFullDay: true },
  { id: 'bd_2', date: '2026-10-02', reason: 'Gandhi Jayanti Holiday', isFullDay: true },
  { id: 'bd_3', date: '2026-11-08', reason: 'Diwali Public Holiday', isFullDay: true },
];
