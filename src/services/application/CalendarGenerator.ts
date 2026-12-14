import type { BlockedDate } from '../../types/availability.types';

export interface CalendarDay {
  date: string;
  dayNumber: number;
  isBlocked: boolean;
  blockedReason?: string;
  isToday: boolean;
}

export class CalendarGenerator {
  public static generateMonthCalendar(year: number, monthZeroIndexed: number, blockedDates: BlockedDate[]): CalendarDay[] {
    const days: CalendarDay[] = [];
    const totalDays = new Date(year, monthZeroIndexed + 1, 0).getDate();
    const todayStr = new Date().toISOString().split('T')[0];

    for (let day = 1; day <= totalDays; day++) {
      const currentMonthStr = String(monthZeroIndexed + 1).padStart(2, '0');
      const currentDayStr = String(day).padStart(2, '0');
      const dateStr = `${year}-${currentMonthStr}-${currentDayStr}`;

      const blocked = blockedDates.find((b) => b.date === dateStr);

      days.push({
        date: dateStr,
        dayNumber: day,
        isBlocked: !!blocked,
        blockedReason: blocked?.reason,
        isToday: dateStr === todayStr,
      });
    }

    return days;
  }
}
