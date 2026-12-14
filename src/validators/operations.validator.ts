import type { AssignTeamDTO } from '../dto/operations.dto';

export function validateAssignTeam(dto: AssignTeamDTO): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!dto.orderId) {
    errors.orderId = 'Order ID is required.';
  }

  if (!dto.teamName || dto.teamName.trim().length === 0) {
    errors.teamName = 'Team name is required for assignment.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
