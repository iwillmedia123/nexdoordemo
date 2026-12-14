import type { NotificationTemplate, CommunicationEventCode, CommunicationChannel } from '../types/communication.types';
import { DEFAULT_TEMPLATES } from '../constants/communication.constants';

export class TemplateRepository {
  private static instance: TemplateRepository;
  private templates: NotificationTemplate[];

  private constructor() {
    this.templates = JSON.parse(JSON.stringify(DEFAULT_TEMPLATES));
  }

  public static getInstance(): TemplateRepository {
    if (!TemplateRepository.instance) {
      TemplateRepository.instance = new TemplateRepository();
    }
    return TemplateRepository.instance;
  }

  public async getTemplates(): Promise<NotificationTemplate[]> {
    return JSON.parse(JSON.stringify(this.templates));
  }

  public async findTemplate(
    eventCode: CommunicationEventCode,
    channel: CommunicationChannel
  ): Promise<NotificationTemplate | null> {
    const tpl = this.templates.find(
      (t) => t.eventCode === eventCode && t.channel === channel && t.status === 'PUBLISHED'
    );
    return tpl ? JSON.parse(JSON.stringify(tpl)) : null;
  }

  public async addTemplate(tpl: NotificationTemplate): Promise<NotificationTemplate> {
    this.templates.unshift(JSON.parse(JSON.stringify(tpl)));
    return tpl;
  }

  public async updateTemplate(id: string, partial: Partial<NotificationTemplate>): Promise<NotificationTemplate> {
    const tpl = this.templates.find((t) => t.id === id);
    if (!tpl) throw new Error(`Template '${id}' not found.`);
    Object.assign(tpl, partial);
    tpl.updatedAt = new Date().toISOString();
    return JSON.parse(JSON.stringify(tpl));
  }
}
