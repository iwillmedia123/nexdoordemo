import { useState, useCallback, useEffect } from 'react';
import type { ServicePackage, PackageStatus } from '../../types/package.types';
import type { CreatePackageDTO, UpdatePackageDTO, DuplicatePackageDTO } from '../../dto/package.dto';
import { PackageQueryService } from '../../services/query/PackageQueryService';
import { PackageApplicationService } from '../../services/application/PackageApplicationService';

const queryService = new PackageQueryService();
const applicationService = new PackageApplicationService();

export function usePackages() {
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState<string>('');
  const [serviceIdFilter, setServiceIdFilter] = useState<string | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<PackageStatus | 'ALL'>('ALL');
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);

  const fetchPackages = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await queryService.getPackages({
        search,
        serviceId: serviceIdFilter,
        status: statusFilter,
        pageIndex,
        pageSize,
      });
      setPackages(res.data);
      setTotal(res.total);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load package engine.');
    } finally {
      setIsLoading(false);
    }
  }, [search, serviceIdFilter, statusFilter, pageIndex, pageSize]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const createPackage = async (dto: CreatePackageDTO) => {
    await applicationService.createPackage(dto);
    await fetchPackages();
  };

  const updatePackage = async (dto: UpdatePackageDTO) => {
    await applicationService.updatePackage(dto);
    await fetchPackages();
  };

  const duplicatePackage = async (dto: DuplicatePackageDTO) => {
    await applicationService.duplicatePackage(dto);
    await fetchPackages();
  };

  const archivePackages = async (ids: string[]) => {
    await applicationService.archivePackages(ids);
    await fetchPackages();
  };

  const restorePackages = async (ids: string[]) => {
    await applicationService.restorePackages(ids);
    await fetchPackages();
  };

  const deletePackage = async (id: string) => {
    await applicationService.deletePackage(id);
    await fetchPackages();
  };

  return {
    packages,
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
    fetchPackages,
    createPackage,
    updatePackage,
    duplicatePackage,
    archivePackages,
    restorePackages,
    deletePackage,
  };
}
