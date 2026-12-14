import type { DispatchNotificationDTO, CreateTemplateDTO } from '../dto/communication.dto';

export const validateDispatchDTO = (dto: DispatchNotificationDTO): string[] => {
  const errors: string[] = [];
  if (!dto.eventCode) {
    errors.push('Event code is required for notification dispatch');
  }
  if (!dto.recipient || dto.recipient.trim().length === 0) {
    errors.push('Recipient address or phone number is required');
  }
  if (!dto.payload) {
    errors.push('Notification payload data object is required');
  }
  return errors;
};

export const validateTemplateDTO = (dto: CreateTemplateDTO): string[] => {
  const errors: string[] = [];
  if (!dto.name || dto.name.trim().length < 3) {
    errors.push('Template name must be at least 3 characters');
  }
  if (!dto.bodyPattern || dto.bodyPattern.trim().length < 5) {
    errors.push('Template body pattern must be at least 5 characters');
  }
  if (!dto.eventCode) {
    errors.push('Event code binding is required');
  }
  return errors;
};
