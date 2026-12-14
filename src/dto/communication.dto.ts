import type {
  CommunicationEventCode,
  CommunicationChannel,
  CommunicationPriority,
  ProviderHealthStatus,
} from '../types/communication.types';

export interface DispatchNotificationDTO {
  eventCode: CommunicationEventCode;
  recipient: string;
  channel?: CommunicationChannel;
  payload: Record<string, any>;
  priority?: CommunicationPriority;
}

export interface CreateTemplateDTO {
  eventCode: CommunicationEventCode;
  channel: CommunicationChannel;
  name: string;
  subject?: string;
  bodyPattern: string;
  placeholders: string[];
}

export interface UpdateTemplateDTO {
  templateId: string;
  subject?: string;
  bodyPattern: string;
  placeholders?: string[];
}

export interface UpdateRecipientPreferenceDTO {
  recipientId: string;
  channel: CommunicationChannel;
  optedIn: boolean;
}

export interface UpdateProviderHealthDTO {
  providerId: string;
  status: ProviderHealthStatus;
  latencyMs?: number;
}
