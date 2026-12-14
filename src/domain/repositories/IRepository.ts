/**
 * @file IRepository.ts
 * @description Reusable generic base repository contract defining core CRUD abstractions.
 * @module domain/repositories
 */

import type { PaginationResult, Nullable } from '../../shared/types';

export interface IRepository<TEntity, TCreateDTO = unknown, TUpdateDTO = unknown> {
  findById(id: string): Promise<Nullable<TEntity>>;
  findMany(ids: string[]): Promise<TEntity[]>;
  findAll(): Promise<TEntity[]>;
  create(data: TCreateDTO | TEntity): Promise<TEntity>;
  update(id: string, data: TUpdateDTO | Partial<TEntity>): Promise<TEntity>;
  delete(id: string): Promise<boolean>;
  exists(id: string): Promise<boolean>;
  count(): Promise<number>;
  paginate(page: number, limit: number): Promise<PaginationResult<TEntity>>;
}
