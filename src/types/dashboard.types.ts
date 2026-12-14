export type WidgetCategory = 'KPI' | 'OPERATIONS' | 'ANALYTICS' | 'HEALTH';

export interface WidgetConfig {
  id: string;
  title: string;
  category: WidgetCategory;
  colSpan?: 1 | 2 | 3 | 4;
  isRefreshable: boolean;
  lastUpdated?: string;
}

export interface ExecutiveSummaryMetrics {
  todaysBookings: number;
  todaysRevenue: number;
  pendingConfirmations: number;
  activeOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  pendingBalance: number;
  avgBookingValue: number;
  teamUtilizationPercent: number;
  availableSlotsCount: number;
  delayedOrdersCount: number;
}

export interface HealthStatusMetrics {
  pricingEngine: 'HEALTHY' | 'DEGRADED';
  availabilityEngine: 'HEALTHY' | 'DEGRADED';
  bookingEngine: 'HEALTHY' | 'DEGRADED';
  orderLifecycle: 'HEALTHY' | 'DEGRADED';
  database: 'HEALTHY' | 'DEGRADED';
  cache: 'HEALTHY' | 'DEGRADED';
}
