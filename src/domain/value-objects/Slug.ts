/**
 * @file Slug.ts
 * @description Immutable Slug Value Object for web URLs.
 * @module domain/value-objects
 */

import { ValidationError } from '../../shared/errors';
import { isValidSlug } from '../../shared/validators';
import { slugify } from '../../shared/utils';

export class Slug {
  public readonly value: string;

  constructor(input: string) {
    const formatted = slugify(input);
    if (!isValidSlug(formatted)) {
      throw new ValidationError(`Invalid slug format generated from '${input}'`);
    }
    this.value = formatted;
    Object.freeze(this);
  }

  public equals(other: Slug): boolean {
    return this.value === other.value;
  }
}
