/**
 * @file MockGalleryRepository.ts
 * @description Infrastructure Mock Repository implementing IGalleryRepository.
 * @module infrastructure/repositories/mock
 */

import type { IGalleryRepository } from '../../../domain/repositories/IGalleryRepository';
import type { GalleryEntity } from '../../../domain/entities/Gallery';
import type { GalleryImageEntity } from '../../../domain/entities/GalleryImage';
import type { PaginationResult } from '../../../shared/types';
import { ImageInformation } from '../../../domain/value-objects/ImageInformation';

export class MockGalleryRepository implements IGalleryRepository {
  private images: GalleryImageEntity[] = [
    {
      id: 'gal-1',
      galleryId: 'house-cleaning-gallery',
      beforeImage: new ImageInformation('https://images.unsplash.com/photo-1581578731548-c64695cc6952', 'Before Cleaning'),
      afterImage: new ImageInformation('https://images.unsplash.com/photo-1527515637462-cff94eecc1ac', 'After Deep Cleaning'),
      label: 'Kakkanad Villa Restoration',
      locationTag: 'Kakkanad, Kochi',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    }
  ];

  public async findById(id: string): Promise<GalleryEntity | null> {
    return {
      id,
      title: 'Transformation Gallery',
      imageIds: this.images.map((i) => i.id),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
      createdBy: 'system',
      updatedBy: 'system',
      version: 1,
      isActive: true
    };
  }

  public async findByServiceId(serviceId: string): Promise<GalleryEntity | null> {
    return this.findById(`gallery-${serviceId}`);
  }

  public async findImagesByGalleryId(_galleryId: string): Promise<GalleryImageEntity[]> {
    return this.images;
  }

  public async findAllImages(): Promise<GalleryImageEntity[]> {
    return this.images;
  }

  public async createImage(image: GalleryImageEntity): Promise<GalleryImageEntity> {
    this.images.push(image);
    return image;
  }

  public async findMany(ids: string[]): Promise<GalleryEntity[]> {
    return ids.map((id) => this.findById(id)).filter((g): g is any => !!g);
  }

  public async findAll(): Promise<GalleryEntity[]> {
    const item = await this.findById('default');
    return item ? [item] : [];
  }

  public async create(data: unknown): Promise<GalleryEntity> {
    return (data as GalleryEntity) || ((await this.findById('demo')) as any);
  }

  public async update(id: string, data: unknown): Promise<GalleryEntity> {
    const item = await this.findById(id);
    if (!item) throw new Error(`Gallery ${id} not found`);
    return { ...item, ...(data as Partial<GalleryEntity>) };
  }

  public async delete(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async exists(id: string): Promise<boolean> {
    return id.length > 0;
  }

  public async count(): Promise<number> {
    return 1;
  }

  public async paginate(page: number, limit: number): Promise<PaginationResult<GalleryEntity>> {
    const items = await this.findAll();
    return {
      items,
      totalItems: items.length,
      currentPage: page,
      totalPages: 1,
      pageSize: limit,
      hasNextPage: false,
      hasPreviousPage: false
    };
  }
}
