import { useState, useCallback, useEffect } from 'react';
import type { ServiceCategory, CategoryStatus } from '../../types/category.types';
import type { CreateCategoryDTO, UpdateCategoryDTO } from '../../dto/category.dto';
import { CategoryQueryService } from '../../services/query/CategoryQueryService';
import { CategoryApplicationService } from '../../services/application/CategoryApplicationService';

const queryService = new CategoryQueryService();
const applicationService = new CategoryApplicationService();

export function useCategories() {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [serviceIdFilter, setServiceIdFilter] = useState<string | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<CategoryStatus | 'ALL'>('ALL');
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await queryService.getCategories({
        search,
        serviceId: serviceIdFilter,
        status: statusFilter,
        pageIndex,
        pageSize,
      });
      setCategories(res.data);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load category catalog.');
    } finally {
      setIsLoading(false);
    }
  }, [search, serviceIdFilter, statusFilter, pageIndex, pageSize]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const createCategory = async (dto: CreateCategoryDTO) => {
    await applicationService.createCategory(dto);
    await fetchCategories();
  };

  const updateCategory = async (dto: UpdateCategoryDTO) => {
    await applicationService.updateCategory(dto);
    await fetchCategories();
  };

  const archiveCategories = async (ids: string[]) => {
    await applicationService.archiveCategories(ids);
    await fetchCategories();
  };

  const restoreCategories = async (ids: string[]) => {
    await applicationService.restoreCategories(ids);
    await fetchCategories();
  };

  const deleteCategory = async (id: string) => {
    await applicationService.deleteCategory(id);
    await fetchCategories();
  };

  return {
    categories,
    total,
    isLoading,
    error,
    search,
    setSearch,
    serviceIdFilter,
    setServiceIdFilter,
    statusFilter,
    setStatusFilter,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    fetchCategories,
    createCategory,
    updateCategory,
    archiveCategories,
    restoreCategories,
    deleteCategory,
  };
}
