/**
 * @file FAQResponseDTO.ts
 * @description FAQ Item DTO.
 * @module application/dto/faq
 */

export interface FAQResponseDTO {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly categoryCode: string;
}
