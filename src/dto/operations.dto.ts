import type { OperationsFilterOptions } from '../types/operations.types';

export interface OperationsFilterDTO extends OperationsFilterOptions {}

export interface AssignTeamDTO {
  orderId: string;
  teamName: string;
  assignedBy: string;
}
