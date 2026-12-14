import { CategoryRepository } from '../../repositories/CategoryRepository';
import type { ServiceCategory, CategoryFilterOptions } from '../../types/category.types';

export class CategoryQueryService {
  private repository: CategoryRepository;

  constructor() {
    this.repository = CategoryRepository.getInstance();
  }

  public async getCategories(options: CategoryFilterOptions = {}): Promise<{ data: ServiceCategory[]; total: number }> {
    return this.repository.findAll(options);
  }

  public async getCategoryById(id: string): Promise<ServiceCategory | null> {
    return this.repository.findById(id);
  }
}
