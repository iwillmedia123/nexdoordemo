import { useState, useCallback, useEffect } from 'react';
import type { Service, ServiceStatus } from '../../types/service.types';
import type { CreateServiceDTO, UpdateServiceDTO } from '../../dto/service.dto';
import { ServiceQueryService } from '../../services/query/ServiceQueryService';
import { ServiceApplicationService } from '../../services/application/ServiceApplicationService';

const queryService = new ServiceQueryService();
const applicationService = new ServiceApplicationService();

export function useServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<ServiceStatus | 'ALL'>('ALL');
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);

  const fetchServices = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await queryService.getServices({
        search,
        status: statusFilter,
        pageIndex,
        pageSize,
      });
      setServices(res.data);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load service catalog.');
    } finally {
      setIsLoading(false);
    }
  }, [search, statusFilter, pageIndex, pageSize]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const createService = async (dto: CreateServiceDTO) => {
    await applicationService.createService(dto);
    await fetchServices();
  };

  const updateService = async (dto: UpdateServiceDTO) => {
    await applicationService.updateService(dto);
    await fetchServices();
  };

  const archiveServices = async (ids: string[]) => {
    await applicationService.archiveServices(ids);
    await fetchServices();
  };

  const restoreServices = async (ids: string[]) => {
    await applicationService.restoreServices(ids);
    await fetchServices();
  };

  const deleteService = async (id: string) => {
    await applicationService.deleteService(id);
    await fetchServices();
  };

  return {
    services,
    total,
    isLoading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    pageIndex,
    setPageIndex,
    pageSize,
    setPageSize,
    fetchServices,
    createService,
    updateService,
    archiveServices,
    restoreServices,
    deleteService,
  };
}
