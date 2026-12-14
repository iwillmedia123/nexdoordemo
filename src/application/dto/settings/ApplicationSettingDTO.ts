/**
 * @file ApplicationSettingDTO.ts
 * @description Application Setting DTO.
 * @module application/dto/settings
 */

export interface ApplicationSettingDTO {
  readonly key: string;
  readonly value: string;
  readonly group: string;
}
