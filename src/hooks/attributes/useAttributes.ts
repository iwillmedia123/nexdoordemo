import { useState, useCallback, useEffect } from 'react';
import type { ServiceAttribute, AttributeType, AttributeStatus } from '../../types/attribute.types';
import type { CreateAttributeDTO, UpdateAttributeDTO } from '../../dto/attribute.dto';
import { AttributeQueryService } from '../../services/query/AttributeQueryService';
import { AttributeApplicationService } from '../../services/application/AttributeApplicationService';

const queryService = new AttributeQueryService();
const applicationService = new AttributeApplicationService();

export function useAttributes() {
  const [attributes, setAttributes] = useState<ServiceAttribute[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<AttributeType | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<AttributeStatus | 'ALL'>('ALL');
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);

  const fetchAttributes = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await queryService.getAttributes({
        search,
        type: typeFilter,
        status: statusFilter,
        pageIndex,
        pageSize,
      });
      setAttributes(res.data);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load attribute engine.');
    } finally {
      setIsLoading(false);
    }
  }, [search, typeFilter, statusFilter, pageIndex, pageSize]);

  useEffect(() => {
    fetchAttributes();
  }, [fetchAttributes]);

  const createAttribute = async (dto: CreateAttributeDTO) => {
    await applicationService.createAttribute(dto);
    await fetchAttributes();
  };

  const updateAttribute = async (dto: UpdateAttributeDTO) => {
    await applicationService.updateAttribute(dto);
    await fetchAttributes();
  };

  const archiveAttributes = async (ids: string[]) => {
    await applicationService.archiveAttributes(ids);
    await fetchAttributes();
  };

  const restoreAttributes = async (ids: string[]) => {
    await applicationService.restoreAttributes(ids);
    await fetchAttributes();
  };

  const deleteAttribute = async (id: string) => {
    await applicationService.deleteAttribute(id);
    await fetchAttributes();
  };

  return {
    attributes,
    total,
    isLoading,
    error,
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    statusFilter,
    setStatusFilter,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    fetchAttributes,
    createAttribute,
    updateAttribute,
    archiveAttributes,
    restoreAttributes,
    deleteAttribute,
  };
}
