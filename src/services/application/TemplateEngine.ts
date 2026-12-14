import type { NotificationTemplate } from '../../types/communication.types';

export class TemplateEngine {
  public render(
    template: NotificationTemplate,
    payload: Record<string, any>
  ): { subject?: string; body: string } {
    let body = template.bodyPattern;
    let subject = template.subject;

    // Interpolate variables
    Object.keys(payload).forEach((key) => {
      const value = String(payload[key] ?? '');
      const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'g');
      body = body.replace(regex, value);
      if (subject) {
        subject = subject.replace(regex, value);
      }
    });

    return { subject, body };
  }
}
