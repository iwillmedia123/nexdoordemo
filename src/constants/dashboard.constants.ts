import type { WidgetConfig } from '../types/dashboard.types';

export const WIDGET_REGISTRY_CONFIG: WidgetConfig[] = [
  { id: 'today_bookings', title: "Today's Bookings", category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'revenue', title: "Today's Revenue", category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'pending_confirmations', title: 'Pending Confirmations', category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'active_orders', title: 'Active Orders', category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'completed_orders', title: 'Completed Orders', category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'cancelled_orders', title: 'Cancelled Orders', category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'pending_balance', title: 'Pending Balance Collection', category: 'KPI', colSpan: 1, isRefreshable: true },
  { id: 'avg_booking', title: 'Average Booking Value', category: 'KPI', colSpan: 1, isRefreshable: true },

  { id: 'team_utilization', title: 'Team Utilization Rate', category: 'OPERATIONS', colSpan: 2, isRefreshable: true },
  { id: 'available_slots', title: 'Available Time Slots', category: 'OPERATIONS', colSpan: 2, isRefreshable: true },
  { id: 'delayed_orders', title: 'SLA Delayed Orders', category: 'OPERATIONS', colSpan: 2, isRefreshable: true },

  { id: 'booking_trend', title: '7-Day Booking Trend', category: 'ANALYTICS', colSpan: 2, isRefreshable: true },
  { id: 'revenue_trend', title: '7-Day Revenue Trend', category: 'ANALYTICS', colSpan: 2, isRefreshable: true },
  { id: 'top_services', title: 'Top Performing Services', category: 'ANALYTICS', colSpan: 2, isRefreshable: true },
  { id: 'top_categories', title: 'Popular Categories', category: 'ANALYTICS', colSpan: 2, isRefreshable: true },

  { id: 'health_status', title: 'Platform Engine Health Status', category: 'HEALTH', colSpan: 4, isRefreshable: true },
];
