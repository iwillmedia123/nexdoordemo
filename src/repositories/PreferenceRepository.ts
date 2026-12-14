import type { RecipientPreference, CommunicationChannel } from '../types/communication.types';

export class PreferenceRepository {
  private static instance: PreferenceRepository;
  private preferences: Map<string, RecipientPreference> = new Map();

  private constructor() {
    // Baseline sample preference
    this.preferences.set('rec_default', {
      recipientId: 'rec_default',
      recipientEmail: 'guest@nexdoor.in',
      recipientPhone: '+919876543210',
      optedInChannels: {
        IN_APP: true,
        EMAIL: true,
        WHATSAPP: true,
        SMS: true,
        PUSH: true,
        WEBHOOK: true,
        INTERNAL_ADMIN: true,
      },
    });
  }

  public static getInstance(): PreferenceRepository {
    if (!PreferenceRepository.instance) {
      PreferenceRepository.instance = new PreferenceRepository();
    }
    return PreferenceRepository.instance;
  }

  public async getPreference(recipient: string): Promise<RecipientPreference> {
    const pref = this.preferences.get(recipient);
    if (pref) return JSON.parse(JSON.stringify(pref));

    // Default opt-in baseline if not found
    return {
      recipientId: recipient,
      recipientEmail: recipient,
      recipientPhone: recipient,
      optedInChannels: {
        IN_APP: true,
        EMAIL: true,
        WHATSAPP: true,
        SMS: true,
        PUSH: true,
        WEBHOOK: true,
        INTERNAL_ADMIN: true,
      },
    };
  }

  public async setChannelOptIn(recipient: string, channel: CommunicationChannel, optedIn: boolean): Promise<RecipientPreference> {
    let pref = this.preferences.get(recipient);
    if (!pref) {
      pref = {
        recipientId: recipient,
        recipientEmail: recipient,
        recipientPhone: recipient,
        optedInChannels: {
          IN_APP: true,
          EMAIL: true,
          WHATSAPP: true,
          SMS: true,
          PUSH: true,
          WEBHOOK: true,
          INTERNAL_ADMIN: true,
        },
      };
    }
    pref.optedInChannels[channel] = optedIn;
    this.preferences.set(recipient, pref);
    return JSON.parse(JSON.stringify(pref));
  }
}
