import { CategoryRepository } from '../../repositories/CategoryRepository';
import type { CreateCategoryDTO, UpdateCategoryDTO } from '../../dto/category.dto';
import type { ServiceCategory } from '../../types/category.types';
import { validateCreateCategory, validateUpdateCategory } from '../../validators/category.validator';

export class CategoryApplicationService {
  private repository: CategoryRepository;

  constructor() {
    this.repository = CategoryRepository.getInstance();
  }

  public async createCategory(dto: CreateCategoryDTO): Promise<ServiceCategory> {
    const validation = validateCreateCategory(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.create(dto);
  }

  public async updateCategory(dto: UpdateCategoryDTO): Promise<ServiceCategory> {
    const validation = validateUpdateCategory(dto);
    if (!validation.isValid) {
      throw new Error(Object.values(validation.errors).join(' '));
    }
    return this.repository.update(dto);
  }

  public async archiveCategories(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ARCHIVED');
  }

  public async restoreCategories(ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    await this.repository.updateStatus(ids, 'ACTIVE');
  }

  public async deleteCategory(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
