import { OperationsRepository } from '../../repositories/OperationsRepository';
import type { AssignTeamDTO } from '../../dto/operations.dto';
import type { OperationsQueueItem } from '../../types/operations.types';
import { validateAssignTeam } from '../../validators/operations.validator';

export class OperationsApplicationService {
  private repository: OperationsRepository;

  constructor() {
    this.repository = OperationsRepository.getInstance();
  }

  public async assignTeamToOrder(dto: AssignTeamDTO): Promise<OperationsQueueItem> {
    const validation = validateAssignTeam(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.assignTeam(dto.orderId, dto.teamName);
  }
}
