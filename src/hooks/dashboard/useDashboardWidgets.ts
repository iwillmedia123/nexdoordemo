import { WIDGET_REGISTRY_CONFIG } from '../../constants/dashboard.constants';

export function useDashboardWidgets() {
  return {
    widgets: WIDGET_REGISTRY_CONFIG,
    kpiWidgets: WIDGET_REGISTRY_CONFIG.filter((w) => w.category === 'KPI'),
    operationsWidgets: WIDGET_REGISTRY_CONFIG.filter((w) => w.category === 'OPERATIONS'),
    analyticsWidgets: WIDGET_REGISTRY_CONFIG.filter((w) => w.category === 'ANALYTICS'),
    healthWidgets: WIDGET_REGISTRY_CONFIG.filter((w) => w.category === 'HEALTH'),
  };
}
