/**
 * @file UpdateServiceDTO.ts
 * @description Input DTO for updating an existing Service.
 * @module application/dto/service
 */

import type { DeepPartial } from '../../../shared/types';
import type { CreateServiceDTO } from './CreateServiceDTO';

export type UpdateServiceDTO = DeepPartial<CreateServiceDTO>;
