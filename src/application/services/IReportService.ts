/**
 * @file IReportService.ts
 * @description Domain Service Contract for business reporting and analytics summaries.
 * @module domain/services
 */

import type { Result } from '../../shared/core/Result';

export interface BookingSummaryReportDTO {
  readonly totalBookings: number;
  readonly completedBookings: number;
  readonly cancelledBookings: number;
}

export interface RevenueReportDTO {
  readonly totalRevenue: number;
  readonly totalDepositsCollected: number;
  readonly currency: string;
}

export interface IReportService {
  generateBookingSummaryReport(startDate: string, endDate: string): Promise<Result<BookingSummaryReportDTO>>;
  generateRevenueReport(startDate: string, endDate: string): Promise<Result<RevenueReportDTO>>;
}
