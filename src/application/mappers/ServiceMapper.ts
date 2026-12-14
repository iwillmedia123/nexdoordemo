/**
 * @file ServiceMapper.ts
 * @description Dedicated Mapper for converting Service entities to DTOs and vice versa.
 * Prepared for future Supabase Row -> Domain Entity -> DTO transformations.
 * @module application/mappers
 */

import type { ServiceEntity } from '../../domain/entities/Service';
import type { ServiceCategoryEntity } from '../../domain/entities/ServiceCategory';
import type {
  ServiceResponseDTO,
  ServiceSummaryDTO,
  ServiceListItemDTO,
  CreateServiceDTO
} from '../dto/service';
import { Money } from '../../domain/value-objects/Money';

export class ServiceMapper {
  /**
   * Maps a Domain ServiceEntity & CategoryEntities to a detailed ServiceResponseDTO
   */
  public static toResponseDTO(
    entity: ServiceEntity,
    categories: ServiceCategoryEntity[] = []
  ): ServiceResponseDTO {
    return {
      id: entity.id,
      slug: entity.slug,
      name: entity.name,
      tagline: entity.tagline,
      description: entity.description,
      iconName: entity.iconName,
      bannerImage: entity.bannerImage,
      startingPriceDisplay: entity.startingPrice.formatDisplay(),
      startingPriceNumeric: entity.startingPrice.amount,
      estimatedDuration: entity.estimatedDuration,
      isPopular: entity.isPopular,
      categories: categories.map((cat) => ({
        id: cat.id,
        key: cat.key,
        name: cat.name,
        description: cat.description,
        sqftRange: cat.sqftRange,
        startingPriceDisplay: cat.startingPrice.formatDisplay(),
        startingPriceNumeric: cat.startingPrice.amount
      }))
    };
  }

  /**
   * Maps a Domain ServiceEntity to a lightweight ServiceSummaryDTO
   */
  public static toSummaryDTO(entity: ServiceEntity): ServiceSummaryDTO {
    return {
      id: entity.id,
      slug: entity.slug,
      name: entity.name,
      tagline: entity.tagline,
      iconName: entity.iconName,
      startingPriceDisplay: entity.startingPrice.formatDisplay(),
      isPopular: entity.isPopular
    };
  }

  /**
   * Maps a Domain ServiceEntity to a ServiceListItemDTO for dropdowns
   */
  public static toListItemDTO(entity: ServiceEntity): ServiceListItemDTO {
    return {
      id: entity.id,
      slug: entity.slug,
      name: entity.name
    };
  }

  /**
   * Maps a CreateServiceDTO to partial ServiceEntity parameters
   */
  public static toEntityProps(dto: CreateServiceDTO): Partial<ServiceEntity> {
    return {
      slug: dto.slug,
      name: dto.name,
      tagline: dto.tagline,
      description: dto.description,
      iconName: dto.iconName,
      bannerImage: dto.bannerImage,
      startingPrice: Money.create(dto.startingPriceAmount, dto.startingPriceCurrency || 'INR'),
      estimatedDuration: dto.estimatedDuration,
      isPopular: dto.isPopular ?? false,
      categoryIds: [],
      attributeIds: [],
      packageIds: []
    };
  }
}
