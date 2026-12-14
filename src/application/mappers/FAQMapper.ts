/**
 * @file FAQMapper.ts
 * @description Dedicated Mapper for FAQ entities and DTOs.
 * @module application/mappers
 */

import type { FAQEntity } from '../../domain/entities/FAQ';
import type { FAQResponseDTO } from '../dto/faq';

export class FAQMapper {
  public static toDTO(entity: FAQEntity, categoryCode = 'general'): FAQResponseDTO {
    return {
      id: entity.id,
      question: entity.question,
      answer: entity.answer,
      categoryCode
    };
  }
}
