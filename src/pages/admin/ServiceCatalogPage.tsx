import React, { useState, useMemo } from 'react';
import { useServices } from '../../hooks/services/useServices';
import type { Service, ServiceStatus } from '../../types/service.types';
import type { CreateServiceDTO, UpdateServiceDTO } from '../../dto/service.dto';
import {
  PageHeader,
  PageToolbar,
  MetricCard,
  AdminDataTable,
  StatusBadge,
  ModalDialog,
  ConfirmationDialog,
  FormField,
  AdminInput,
  AdminTextarea,
  ErrorState,
  EmptyState,
  TableSkeleton,
  type Column,
} from '../../components/admin';
import { DrawerPanel } from '../../components/drawer/DrawerPanel';
import { useNotification } from '../../providers/NotificationProvider';
import { Plus, Download, RefreshCw, Layers, Clock, Eye, Edit3, Trash2, Power } from 'lucide-react';

export const ServiceCatalogPage: React.FC = () => {
  const {
    services,
    total,
    isLoading,
    error,
    search,
    setSearch,
    setStatusFilter,
    fetchServices,
    createService,
    updateService,
    deleteService,
  } = useServices();

  const { addToast } = useNotification();

  // Dialog & Drawer States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [drawerTab, setDrawerTab] = useState<'overview' | 'packages' | 'availability' | 'activity'>('overview');

  // Form State
  const [formData, setFormData] = useState<CreateServiceDTO>({
    code: '',
    name: '',
    description: '',
    basePrice: 1999,
    estimatedDurationMinutes: 120,
    categoryId: 'cat_residential',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Summary Metrics
  const activeCount = useMemo(() => services.filter((s) => s.status === 'ACTIVE').length, [services]);
  const inactiveCount = useMemo(() => services.filter((s) => s.status === 'INACTIVE').length, [services]);
  const withPackagesCount = useMemo(() => services.filter((s) => s.basePrice >= 1500).length, [services]);

  // Category & Status Filter Logic
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory =
        categoryFilter === 'ALL' ||
        (categoryFilter === 'RESIDENTIAL' && service.basePrice < 3000) ||
        (categoryFilter === 'COMMERCIAL' && service.basePrice >= 3000);
      return matchesCategory;
    });
  }, [services, categoryFilter]);

  // Open Handlers
  const handleOpenAdd = () => {
    setFormData({
      code: `SVC_${Math.floor(100 + Math.random() * 900)}`,
      name: '',
      description: '',
      basePrice: 1999,
      estimatedDurationMinutes: 120,
      categoryId: 'cat_residential',
    });
    setFormErrors({});
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (service: Service) => {
    setSelectedService(service);
    setFormData({
      code: service.code,
      name: service.name,
      description: service.description,
      basePrice: service.basePrice,
      estimatedDurationMinutes: service.estimatedDurationMinutes,
      categoryId: service.categoryId || 'cat_residential',
    });
    setFormErrors({});
    setIsEditModalOpen(true);
  };

  const handleOpenView = (service: Service) => {
    setSelectedService(service);
    setDrawerTab('overview');
  };

  const handleOpenDelete = (service: Service) => {
    setSelectedService(service);
    setIsDeleteConfirmOpen(true);
  };

  // Validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Service name is required';
    if (!formData.code.trim()) errors.code = 'Service code is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (formData.basePrice <= 0) errors.basePrice = 'Base price must be greater than 0';
    if (formData.estimatedDurationMinutes <= 0) errors.estimatedDurationMinutes = 'Duration must be greater than 0';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit Handlers
  const handleCreateSubmit = async () => {
    if (!validateForm()) return;
    try {
      await createService(formData);
      setIsAddModalOpen(false);
      addToast({
        type: 'success',
        title: 'Service Created',
        description: `Successfully added service "${formData.name}".`,
      });
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Failed to Create Service',
        description: err.message || 'An error occurred while creating service.',
      });
    }
  };

  const handleEditSubmit = async () => {
    if (!selectedService || !validateForm()) return;
    try {
      const updateDTO: UpdateServiceDTO = {
        id: selectedService.id,
        name: formData.name,
        description: formData.description,
        basePrice: formData.basePrice,
        estimatedDurationMinutes: formData.estimatedDurationMinutes,
        categoryId: formData.categoryId,
      };
      await updateService(updateDTO);
      setIsEditModalOpen(false);
      addToast({
        type: 'success',
        title: 'Service Updated',
        description: `Successfully updated service "${formData.name}".`,
      });
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Failed to Update Service',
        description: err.message || 'An error occurred while updating service.',
      });
    }
  };

  const handleToggleStatus = async (service: Service) => {
    const newStatus: ServiceStatus = service.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    try {
      await updateService({ id: service.id, status: newStatus });
      addToast({
        type: 'success',
        title: 'Service Status Changed',
        description: `Service "${service.name}" set to ${newStatus}.`,
      });
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Status Update Failed',
        description: err.message || 'Failed to update service status.',
      });
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedService) return;
    try {
      await deleteService(selectedService.id);
      setIsDeleteConfirmOpen(false);
      setSelectedService(null);
      addToast({
        type: 'success',
        title: 'Service Removed',
        description: `Service catalog record deleted successfully.`,
      });
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Delete Failed',
        description: err.message || 'Failed to delete service.',
      });
    }
  };

  // Table Columns Definition
  const columns: Column<Service>[] = [
    {
      key: 'name',
      header: 'Service Offering',
      render: (row) => (
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 text-sm hover:text-sky-600 transition cursor-pointer">
              {row.name}
            </span>
            <span className="font-mono text-[10px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">
              {row.code}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium line-clamp-1 max-w-md">
            {row.description}
          </p>
        </div>
      ),
    },
    {
      key: 'categoryId',
      header: 'Category',
      render: (row) => (
        <span className="inline-flex items-center gap-1 font-semibold text-xs text-slate-700 bg-slate-100/80 border border-slate-200/80 px-2.5 py-1 rounded-md">
          <Layers className="h-3 w-3 text-slate-400" />
          {row.basePrice >= 3000 ? 'Commercial' : 'Residential'}
        </span>
      ),
    },
    {
      key: 'estimatedDurationMinutes',
      header: 'Duration',
      render: (row) => (
        <span className="inline-flex items-center gap-1 font-medium text-xs text-slate-600">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          {Math.floor(row.estimatedDurationMinutes / 60)} hrs {row.estimatedDurationMinutes % 60 ? `${row.estimatedDurationMinutes % 60}m` : ''}
        </span>
      ),
    },
    {
      key: 'basePrice',
      header: 'Base Rate',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-bold text-slate-900 text-sm">
          ₹{row.basePrice.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'updatedAt',
      header: 'Updated',
      render: (row) => (
        <span className="text-xs text-slate-500 font-medium">
          {new Date(row.updatedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          })}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => handleOpenView(row)}
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
            title="View Details"
            aria-label={`View details for ${row.name}`}
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleOpenEdit(row)}
            className="p-1.5 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition"
            title="Edit Service"
            aria-label={`Edit ${row.name}`}
          >
            <Edit3 className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleToggleStatus(row)}
            className={`p-1.5 rounded-md transition ${
              row.status === 'ACTIVE'
                ? 'text-slate-400 hover:text-amber-600 hover:bg-amber-50'
                : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'
            }`}
            title={row.status === 'ACTIVE' ? 'Deactivate Service' : 'Activate Service'}
            aria-label={`${row.status === 'ACTIVE' ? 'Deactivate' : 'Activate'} ${row.name}`}
          >
            <Power className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleOpenDelete(row)}
            className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
            title="Delete Service"
            aria-label={`Delete ${row.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 w-full">
      {/* ── 1. Page Header ── */}
      <PageHeader
        title="Service Catalog"
        subtitle="Manage cleaning services, availability, packages and service configuration."
        breadcrumbs={[{ label: 'Admin' }, { label: 'Service Catalog' }]}
        primaryAction={{
          label: 'Add Service',
          onClick: handleOpenAdd,
          icon: <Plus className="h-4 w-4" />,
        }}
        secondaryActions={[
          {
            label: 'Export',
            onClick: () =>
              addToast({
                type: 'info',
                title: 'Export Initiated',
                description: 'Downloading Service Catalog as CSV...',
              }),
            icon: <Download className="h-3.5 w-3.5" />,
          },
          {
            label: 'Refresh',
            onClick: fetchServices,
            icon: <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />,
          },
        ]}
      />

      {/* ── 2. Summary Metrics ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="TOTAL SERVICES" value={total || services.length} change="CATALOG" changeType="neutral" />
        <MetricCard title="ACTIVE SERVICES" value={activeCount} change="LIVE" changeType="positive" />
        <MetricCard title="INACTIVE SERVICES" value={inactiveCount} change="PAUSED" changeType="neutral" />
        <MetricCard title="SERVICES WITH PACKAGES" value={withPackagesCount} change="TIERED" changeType="positive" />
      </div>

      {/* ── 3. Page Toolbar ── */}
      <PageToolbar
        searchQuery={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search service name, code, or description..."
        filters={[
          {
            key: 'status',
            label: 'Status',
            options: [
              { label: 'All Statuses', value: 'ALL' },
              { label: 'Active', value: 'ACTIVE' },
              { label: 'Inactive', value: 'INACTIVE' },
              { label: 'Archived', value: 'ARCHIVED' },
            ],
          },
          {
            key: 'category',
            label: 'Category',
            options: [
              { label: 'All Categories', value: 'ALL' },
              { label: 'Residential', value: 'RESIDENTIAL' },
              { label: 'Commercial', value: 'COMMERCIAL' },
            ],
          },
        ]}
        onFilterChange={(key: string, value: string) => {
          if (key === 'status') setStatusFilter(value as ServiceStatus | 'ALL');
          if (key === 'category') setCategoryFilter(value);
        }}
        onRefresh={fetchServices}
        onExportPlaceholder={() =>
          addToast({
            type: 'info',
            title: 'Catalog Export',
            description: 'Exporting 5 service catalog records...',
          })
        }
      />

      {/* ── 4. Main Service Catalog Data Table ── */}
      {error ? (
        <ErrorState description={error} onRetry={fetchServices} />
      ) : isLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : filteredServices.length === 0 ? (
        <EmptyState
          title="No services found"
          description="Try adjusting your search filters or create a new service catalog record."
          primaryAction={{
            label: 'Add Service',
            onClick: handleOpenAdd,
          }}
        />
      ) : (
        <AdminDataTable
          columns={columns}
          data={filteredServices}
          loading={isLoading}
          searchPlaceholder="Filter service catalog..."
          emptyStateText="No service catalog records found."
          onRowClick={(row) => handleOpenView(row)}
        />
      )}

      {/* ── 5. Add Service Modal ── */}
      <ModalDialog
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Service"
        footer={
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateSubmit}
              className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition shadow-xs"
            >
              Create Service
            </button>
          </div>
        }
      >
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Service Name" required error={formErrors.name}>
              <AdminInput
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Villa Deep Cleaning"
              />
            </FormField>

            <FormField label="Service Code" required error={formErrors.code}>
              <AdminInput
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="e.g. SVC_VILLA_CLEAN"
              />
            </FormField>
          </div>

          <FormField label="Service Description" required error={formErrors.description}>
            <AdminTextarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what is included in this service offering..."
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Base Rate (₹)" required error={formErrors.basePrice}>
              <AdminInput
                type="number"
                value={formData.basePrice}
                onChange={(e) => setFormData({ ...formData, basePrice: parseFloat(e.target.value) || 0 })}
              />
            </FormField>

            <FormField label="Estimated Duration (Minutes)" required error={formErrors.estimatedDurationMinutes}>
              <AdminInput
                type="number"
                value={formData.estimatedDurationMinutes}
                onChange={(e) => setFormData({ ...formData, estimatedDurationMinutes: parseInt(e.target.value) || 0 })}
              />
            </FormField>
          </div>
        </div>
      </ModalDialog>

      {/* ── 6. Edit Service Modal ── */}
      <ModalDialog
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Service — ${selectedService?.name}`}
        footer={
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition"
            >
              Cancel
            </button>
            <button
              onClick={handleEditSubmit}
              className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition shadow-xs"
            >
              Save Changes
            </button>
          </div>
        }
      >
        <div className="space-y-4 text-xs">
          <FormField label="Service Name" required error={formErrors.name}>
            <AdminInput
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </FormField>

          <FormField label="Service Description" required error={formErrors.description}>
            <AdminTextarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Base Rate (₹)" required error={formErrors.basePrice}>
              <AdminInput
                type="number"
                value={formData.basePrice}
                onChange={(e) => setFormData({ ...formData, basePrice: parseFloat(e.target.value) || 0 })}
              />
            </FormField>

            <FormField label="Estimated Duration (Minutes)" required error={formErrors.estimatedDurationMinutes}>
              <AdminInput
                type="number"
                value={formData.estimatedDurationMinutes}
                onChange={(e) => setFormData({ ...formData, estimatedDurationMinutes: parseInt(e.target.value) || 0 })}
              />
            </FormField>
          </div>
        </div>
      </ModalDialog>

      {/* ── 7. Service Details Drawer ── */}
      <DrawerPanel
        isOpen={!!selectedService && !isEditModalOpen && !isDeleteConfirmOpen}
        onClose={() => setSelectedService(null)}
        title={selectedService?.name || 'Service Details'}
        subtitle={`Code: ${selectedService?.code}`}
        mode="view"
      >
        {selectedService && (
          <div className="space-y-5 text-xs">
            {/* Drawer Tabs */}
            <div className="flex border-b border-slate-200 gap-4 text-xs font-semibold">
              <button
                onClick={() => setDrawerTab('overview')}
                className={`pb-2 transition border-b-2 ${
                  drawerTab === 'overview'
                    ? 'border-slate-900 text-slate-900 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setDrawerTab('packages')}
                className={`pb-2 transition border-b-2 ${
                  drawerTab === 'packages'
                    ? 'border-slate-900 text-slate-900 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                Packages
              </button>
              <button
                onClick={() => setDrawerTab('availability')}
                className={`pb-2 transition border-b-2 ${
                  drawerTab === 'availability'
                    ? 'border-slate-900 text-slate-900 font-bold'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                Availability
              </button>
            </div>

            {/* Tab Contents */}
            {drawerTab === 'overview' && (
              <div className="space-y-4">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Status:</span>
                    <StatusBadge status={selectedService.status} size="xs" />
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Base Price:</span>
                    <span className="font-bold font-mono text-slate-900 text-sm">₹{selectedService.basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Estimated Duration:</span>
                    <span className="font-bold text-slate-800">{selectedService.estimatedDurationMinutes} Minutes</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-500 font-semibold uppercase text-[10px] block">Description</span>
                  <p className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 leading-relaxed">
                    {selectedService.description}
                  </p>
                </div>
              </div>
            )}

            {drawerTab === 'packages' && (
              <div className="space-y-2">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <span className="font-bold text-slate-900 block">Standard Base Package</span>
                  <p className="text-slate-500 text-[11px]">Includes basic equipment, standard cleaning agents, and 1 mobile crew.</p>
                  <span className="font-mono font-bold text-slate-900 text-xs block mt-1">₹{selectedService.basePrice.toLocaleString()}</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <span className="font-bold text-slate-900 block">Premium Sanitize Package</span>
                  <p className="text-slate-500 text-[11px]">Includes eco-friendly steam sanitization, stain shield coating, and 2 mobile crews.</p>
                  <span className="font-mono font-bold text-slate-900 text-xs block mt-1">₹{(selectedService.basePrice + 1500).toLocaleString()}</span>
                </div>
              </div>
            )}

            {drawerTab === 'availability' && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Morning Slot Availability:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">Open</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Afternoon Slot Availability:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">Open</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Evening Slot Availability:</span>
                  <span className="font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">Limited</span>
                </div>
              </div>
            )}

            {/* Quick Action Footer inside Drawer */}
            <div className="pt-4 border-t border-slate-200 flex gap-2">
              <button
                onClick={() => handleOpenEdit(selectedService)}
                className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-center transition"
              >
                Edit Service
              </button>
            </div>
          </div>
        )}
      </DrawerPanel>

      {/* ── 8. Delete Confirmation Dialog ── */}
      <ConfirmationDialog
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Service Offering?"
        message={`Are you sure you want to remove "${selectedService?.name}" from the Service Catalog? This action cannot be undone.`}
        confirmLabel="Delete Service"
        variant="danger"
      />
    </div>
  );
};
