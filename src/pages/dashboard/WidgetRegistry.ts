import React, { lazy } from 'react';

export const WIDGET_COMPONENT_MAP: Record<string, React.LazyExoticComponent<React.FC<any>>> = {
  today_bookings: lazy(() => import('../../widgets/TodayBookingsWidget').then((m) => ({ default: m.TodayBookingsWidget }))),
  revenue: lazy(() => import('../../widgets/RevenueWidget').then((m) => ({ default: m.RevenueWidget }))),
  pending_confirmations: lazy(() => import('../../widgets/PendingConfirmationsWidget').then((m) => ({ default: m.PendingConfirmationsWidget }))),
  active_orders: lazy(() => import('../../widgets/ActiveOrdersWidget').then((m) => ({ default: m.ActiveOrdersWidget }))),
  completed_orders: lazy(() => import('../../widgets/CompletedOrdersWidget').then((m) => ({ default: m.CompletedOrdersWidget }))),
  cancelled_orders: lazy(() => import('../../widgets/CancelledOrdersWidget').then((m) => ({ default: m.CancelledOrdersWidget }))),
  pending_balance: lazy(() => import('../../widgets/PendingBalanceWidget').then((m) => ({ default: m.PendingBalanceWidget }))),
  avg_booking: lazy(() => import('../../widgets/AverageBookingWidget').then((m) => ({ default: m.AverageBookingWidget }))),

  team_utilization: lazy(() => import('../../widgets/TeamUtilizationWidget').then((m) => ({ default: m.TeamUtilizationWidget }))),
  available_slots: lazy(() => import('../../widgets/AvailableSlotsWidget').then((m) => ({ default: m.AvailableSlotsWidget }))),
  delayed_orders: lazy(() => import('../../widgets/DelayedOrdersWidget').then((m) => ({ default: m.DelayedOrdersWidget }))),

  booking_trend: lazy(() => import('../../widgets/BookingTrendWidget').then((m) => ({ default: m.BookingTrendWidget }))),
  revenue_trend: lazy(() => import('../../widgets/RevenueTrendWidget').then((m) => ({ default: m.RevenueTrendWidget }))),
  top_services: lazy(() => import('../../widgets/TopServicesWidget').then((m) => ({ default: m.TopServicesWidget }))),
  top_categories: lazy(() => import('../../widgets/TopCategoriesWidget').then((m) => ({ default: m.TopCategoriesWidget }))),

  health_status: lazy(() => import('../../widgets/HealthStatusWidget').then((m) => ({ default: m.HealthStatusWidget }))),
};
