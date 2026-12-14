/**
 * @file MockNotificationRepository.ts
 * @description Infrastructure Mock Repository implementing INotificationRepository.
 * @module infrastructure/repositories/mock
 */

import type { INotificationRepository } from '../../../domain/repositories/INotificationRepository';
import type { NotificationEntity } from '../../../domain/entities/Notification';
import type { PaginationResult } from '../../../shared/types';

export class MockNotificationRepository implements INotificationRepository {
  private notifications: Map<string, NotificationEntity> = new Map();

  public async findById(id: string): Promise<NotificationEntity | null> {
    return this.notifications.get(id) || null;
  }

  public async findByRecipientId(recipientId: string): Promise<NotificationEntity[]> {
    return Array.from(this.notifications.values()).filter((n) => n.recipientId === recipientId);
  }

  public async markAsRead(id: string): Promise<boolean> {
    const item = this.notifications.get(id);
    if (!item) return false;
    this.notifications.set(id, { ...item, isRead: true });
    return true;
  }

  public async findMany(ids: string[]): Promise<NotificationEntity[]> {
    return ids.map((id) => this.notifications.get(id)).filter((n): n is NotificationEntity => !!n);
  }

  public async findAll(): Promise<NotificationEntity[]> {
    return Array.from(this.notifications.values());
  }

  public async create(data: unknown): Promise<NotificationEntity> {
    const notification = data as NotificationEntity;
    this.notifications.set(notification.id, notification);
    return notification;
  }

  public async update(id: string, data: unknown): Promise<NotificationEntity> {
    const existing = this.notifications.get(id);
    if (!existing) throw new Error(`Notification ${id} not found`);
    const updated = { ...existing, ...(data as Partial<NotificationEntity>) };
    this.notifications.set(id, updated);
    return updated;
  }

  public async delete(id: string): Promise<boolean> {
    return this.notifications.delete(id);
  }

  public async exists(id: string): Promise<boolean> {
    return this.notifications.has(id);
  }

  public async count(): Promise<number> {
    return this.notifications.size;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<NotificationEntity>> {
    const items = Array.from(this.notifications.values());
    const startIndex = (page - 1) * limit;
    return {
      items: items.slice(startIndex, startIndex + limit),
      totalItems: items.length,
      currentPage: page,
      totalPages: Math.ceil(items.length / limit),
      pageSize: limit,
      hasNextPage: startIndex + limit < items.length,
      hasPreviousPage: page > 1
    };
  }
}
