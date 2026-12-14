import type { RefreshWidgetDTO } from '../dto/dashboard.dto';

export function validateRefreshWidget(dto: RefreshWidgetDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.widgetId) {
    errors.widgetId = 'Widget ID is required.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
