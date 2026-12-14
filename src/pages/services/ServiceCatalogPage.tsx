import React, { useState } from 'react';
import { useServices } from '../../hooks/services/useServices';
import type { Service, ServiceStatus } from '../../types/service.types';
import type { ColumnDef } from '../../components/datatable/datatable.types';
import { AdminDataTable } from '../../components/datatable/AdminDataTable';
import { ModalDialog } from '../../components/dialog/ModalDialog';
import { ConfirmationDialog } from '../../components/dialog/ConfirmationDialog';
import { DrawerPanel } from '../../components/drawer/DrawerPanel';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';
import { AppInput } from '../../components/primitives/AppInput';
import { AppSelect } from '../../components/primitives/AppSelect';

export const ServiceCatalogPage: React.FC = () => {
  const {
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
    deleteService,
  } = useServices();

  // Modals & Drawers UI state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);
  const [drawerTab, setDrawerTab] = useState('details');

  // Form DTO state
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    basePrice: 1999,
    estimatedDurationMinutes: 120,
  });

  const handleCreate = async () => {
    try {
      await createService(formData);
      setIsCreateOpen(false);
      setFormData({ code: '', name: '', description: '', basePrice: 1999, estimatedDurationMinutes: 120 });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Create failed');
    }
  };

  const columns: ColumnDef<Service>[] = [
    {
      id: 'code',
      header: 'Service Code',
      accessorKey: 'code',
      sortable: true,
      cell: (row) => <span className="font-mono text-cyan-400 font-bold">{row.code}</span>,
    },
    {
      id: 'name',
      header: 'Service Name',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div>
          <div className="font-bold text-zinc-100">{row.name}</div>
          <div className="text-[11px] text-zinc-400 truncate max-w-xs">{row.description}</div>
        </div>
      ),
    },
    {
      id: 'basePrice',
      header: 'Base Price (₹)',
      accessorKey: 'basePrice',
      sortable: true,
      cell: (row) => <span className="font-mono text-emerald-400 font-bold">₹{row.basePrice.toLocaleString()}</span>,
    },
    {
      id: 'duration',
      header: 'Est. Duration',
      accessorKey: 'estimatedDurationMinutes',
      cell: (row) => <span>{row.estimatedDurationMinutes} mins</span>,
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: (row) => <StatusBadge status={row.status} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Service Catalog Management</h1>
            <HealthIndicator status="Healthy" label="Catalog Engine Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Configure primary cleaning offerings, pricing matrix base points, and service specifications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AppButton variant="primary" onClick={() => setIsCreateOpen(true)}>
            ➕ Create New Service
          </AppButton>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-48">
            <AppSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ServiceStatus | 'ALL')}
              options={[
                { label: 'All Statuses', value: 'ALL' },
                { label: 'Active Services', value: 'ACTIVE' },
                { label: 'Inactive Services', value: 'INACTIVE' },
                { label: 'Archived Services', value: 'ARCHIVED' },
              ]}
            />
          </div>
        </div>

        <div className="text-xs text-zinc-400">
          Showing <strong className="text-zinc-200">{services.length}</strong> of{' '}
          <strong className="text-zinc-200">{total}</strong> total catalog items
        </div>
      </div>

      {/* Main Admin DataTable */}
      <AdminDataTable<Service>
        data={services}
        columns={columns}
        keyExtractor={(item) => item.id}
        isLoading={isLoading}
        error={error}
        pagination={{
          pageIndex,
          pageSize,
          totalRecords: total,
        }}
        onPageChange={setPageIndex}
        onPageSizeChange={setPageSize}
        searchValue={search}
        onSearchChange={setSearch}
        onRefresh={fetchServices}
        enableSelection
        onRowClick={(row) => {
          setSelectedService(row);
          setIsDrawerOpen(true);
        }}
        onRowView={(row) => {
          setSelectedService(row);
          setIsDrawerOpen(true);
        }}
        onRowEdit={(row) => {
          setSelectedService(row);
          setIsDrawerOpen(true);
        }}
        onRowDelete={(row) => setDeleteTarget(row)}
        onBulkDelete={(ids) => archiveServices(ids)}
      />

      {/* Create Service Modal */}
      <ModalDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Cleaning Service"
        subtitle="Add a new service offering to the NEXDOOR catalog"
        footer={
          <>
            <AppButton variant="secondary" size="sm" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </AppButton>
            <AppButton variant="primary" size="sm" onClick={handleCreate}>
              Save & Activate Service
            </AppButton>
          </>
        }
      >
        <div className="space-y-3.5">
          <AppInput
            label="Service Code (Uppercase Alphanumeric)"
            placeholder="e.g. SVC_KITCHEN_DEEP"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
          <AppInput
            label="Service Name"
            placeholder="e.g. Kitchen Degreasing & Sanitization"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <AppInput
            label="Description"
            placeholder="Enter service details..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <AppInput
              label="Base Price (₹)"
              type="number"
              value={formData.basePrice}
              onChange={(e) => setFormData({ ...formData, basePrice: Number(e.target.value) })}
            />
            <AppInput
              label="Est. Duration (Minutes)"
              type="number"
              value={formData.estimatedDurationMinutes}
              onChange={(e) =>
                setFormData({ ...formData, estimatedDurationMinutes: Number(e.target.value) })
              }
            />
          </div>
        </div>
      </ModalDialog>

      {/* Service Details Drawer */}
      <DrawerPanel
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={selectedService?.name || 'Service Details'}
        subtitle={`Code: ${selectedService?.code || ''}`}
        mode="view"
        tabs={[
          { id: 'details', label: 'Service Details' },
          { id: 'audit', label: 'Audit Log' },
        ]}
        activeTabId={drawerTab}
        onTabChange={setDrawerTab}
        footerActions={
          selectedService && (
            <AppButton
              variant="secondary"
              size="sm"
              onClick={async () => {
                const nextStatus = selectedService.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
                await updateService({ id: selectedService.id, status: nextStatus });
                setIsDrawerOpen(false);
              }}
            >
              Toggle Status ({selectedService.status === 'ACTIVE' ? 'Deactivate' : 'Activate'})
            </AppButton>
          )
        }
      >
        {selectedService && (
          <div className="space-y-4">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Service Code:</span>
                <span className="font-mono text-cyan-400 font-bold">{selectedService.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Status:</span>
                <StatusBadge status={selectedService.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Base Price:</span>
                <span className="font-mono text-emerald-400 font-bold">
                  ₹{selectedService.basePrice.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Duration:</span>
                <span>{selectedService.estimatedDurationMinutes} minutes</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-zinc-400 font-bold">Description:</span>
              <p className="text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                {selectedService.description}
              </p>
            </div>
          </div>
        )}
      </DrawerPanel>

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <ConfirmationDialog
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={async () => {
            await deleteService(deleteTarget.id);
            setDeleteTarget(null);
          }}
          title="Delete Service Offering"
          message={`Are you sure you want to delete "${deleteTarget.name}"? This action cannot be undone.`}
          confirmLabel="Delete Permanently"
        />
      )}
    </div>
  );
};
