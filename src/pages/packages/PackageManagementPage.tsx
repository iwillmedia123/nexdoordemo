import React, { useState } from 'react';
import { usePackages } from '../../hooks/packages/usePackages';
import { useServices } from '../../hooks/services/useServices';
import type { ServicePackage, PackageStatus } from '../../types/package.types';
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

export const PackageManagementPage: React.FC = () => {
  const {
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
    deletePackage,
  } = usePackages();

  const { services } = useServices();

  // UI State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServicePackage | null>(null);

  // Form DTO State
  const [formData, setFormData] = useState({
    serviceId: 'svc_001',
    code: '',
    name: '',
    description: '',
    basePrice: 3499,
    estimatedDurationMinutes: 240,
    teamSize: 3,
    displayOrder: 1,
  });

  const handleCreate = async () => {
    try {
      await createPackage(formData);
      setIsCreateOpen(false);
      setFormData({
        serviceId: 'svc_001',
        code: '',
        name: '',
        description: '',
        basePrice: 3499,
        estimatedDurationMinutes: 240,
        teamSize: 3,
        displayOrder: 1,
      });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Create package failed');
    }
  };

  const columns: ColumnDef<ServicePackage>[] = [
    {
      id: 'code',
      header: 'Package Code',
      accessorKey: 'code',
      sortable: true,
      cell: (row) => <span className="font-mono text-cyan-400 font-bold">{row.code}</span>,
    },
    {
      id: 'name',
      header: 'Package Name',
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
      id: 'specs',
      header: 'Specs (Duration / Team)',
      accessorKey: 'estimatedDurationMinutes',
      cell: (row) => (
        <span className="text-zinc-300 text-[11px]">
          {row.estimatedDurationMinutes}m | {row.teamSize} Crew
        </span>
      ),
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
            <h1 className="text-xl font-bold text-white tracking-wide">Enterprise Package Engine</h1>
            <HealthIndicator status="Healthy" label="Package Engine Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Bundle services, categories, and dynamic attribute rules into sellable customer packages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AppButton variant="primary" onClick={() => setIsCreateOpen(true)}>
            ➕ Create Package Offering
          </AppButton>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-52">
            <AppSelect
              value={serviceIdFilter}
              onChange={(e) => setServiceIdFilter(e.target.value)}
              options={[
                { label: 'All Services', value: 'ALL' },
                ...services.map((s) => ({ label: s.name, value: s.id })),
              ]}
            />
          </div>
          <div className="w-44">
            <AppSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as PackageStatus | 'ALL')}
              options={[
                { label: 'All Statuses', value: 'ALL' },
                { label: 'Published Packages', value: 'PUBLISHED' },
                { label: 'Draft Packages', value: 'DRAFT' },
                { label: 'Archived Packages', value: 'ARCHIVED' },
              ]}
            />
          </div>
        </div>

        <div className="text-xs text-zinc-400">
          Showing <strong className="text-zinc-200">{packages.length}</strong> of{' '}
          <strong className="text-zinc-200">{total}</strong> total packages
        </div>
      </div>

      {/* Grid Layout: DataTable + Live Package Preview Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AdminDataTable<ServicePackage>
            data={packages}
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
            onRefresh={fetchPackages}
            enableSelection
            onRowClick={(row) => {
              setSelectedPackage(row);
              setIsDrawerOpen(true);
            }}
            onRowView={(row) => {
              setSelectedPackage(row);
              setIsDrawerOpen(true);
            }}
            onRowDelete={(row) => setDeleteTarget(row)}
            onBulkDelete={(ids) => archivePackages(ids)}
          />
        </div>

        {/* Live Package Preview Panel */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>📦</span> Dynamic Live Package Preview
            </h3>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              PRICING PREVIEW
            </span>
          </div>

          {formData.name ? (
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-4 animate-in fade-in">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="text-sm font-bold text-white">{formData.name}</h4>
                  <span className="font-mono text-emerald-400 font-bold text-base">
                    ₹{formData.basePrice.toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">{formData.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs border-t border-b border-zinc-800/80 py-2.5">
                <div>
                  <span className="text-zinc-500 block text-[10px]">Est. Duration:</span>
                  <span className="font-bold text-zinc-200">{formData.estimatedDurationMinutes} Mins</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">Team Size:</span>
                  <span className="font-bold text-zinc-200">{formData.teamSize} Crew Members</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block">
                  Included Features
                </span>
                <ul className="text-xs space-y-1 text-zinc-300">
                  <li className="flex items-center gap-1.5">
                    <span className="text-emerald-400">✓</span> Floor machine scrubbing
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="text-emerald-400">✓</span> Full kitchen degrease
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-500">
              Select or edit a package offering to preview customer booking cards.
            </div>
          )}
        </div>
      </div>

      {/* Create Package Modal */}
      <ModalDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create New Package Offering"
        subtitle="Bundle cleaning services into a customer-facing package"
        footer={
          <>
            <AppButton variant="secondary" size="sm" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </AppButton>
            <AppButton variant="primary" size="sm" onClick={handleCreate}>
              Save Package
            </AppButton>
          </>
        }
      >
        <div className="space-y-3.5">
          <AppSelect
            label="Parent Cleaning Service"
            value={formData.serviceId}
            onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
            options={services.map((s) => ({ label: s.name, value: s.id }))}
          />
          <AppInput
            label="Package Code (Uppercase Alphanumeric)"
            placeholder="e.g. PKG_DEEP_PREMIUM"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
          <AppInput
            label="Package Name"
            placeholder="e.g. 2BHK Deep Cleaning Essential Package"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <AppInput
            label="Description"
            placeholder="Enter package summary..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <div className="grid grid-cols-3 gap-3">
            <AppInput
              label="Base Price (₹)"
              type="number"
              value={formData.basePrice}
              onChange={(e) => setFormData({ ...formData, basePrice: Number(e.target.value) })}
            />
            <AppInput
              label="Est. Duration (Mins)"
              type="number"
              value={formData.estimatedDurationMinutes}
              onChange={(e) =>
                setFormData({ ...formData, estimatedDurationMinutes: Number(e.target.value) })
              }
            />
            <AppInput
              label="Crew Team Size"
              type="number"
              value={formData.teamSize}
              onChange={(e) => setFormData({ ...formData, teamSize: Number(e.target.value) })}
            />
          </div>
        </div>
      </ModalDialog>

      {/* Details Drawer */}
      <DrawerPanel
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={selectedPackage?.name || 'Package Details'}
        subtitle={`Code: ${selectedPackage?.code || ''}`}
        mode="view"
        footerActions={
          selectedPackage && (
            <div className="flex gap-2">
              <AppButton
                variant="secondary"
                size="sm"
                onClick={async () => {
                  await duplicatePackage({
                    sourcePackageId: selectedPackage.id,
                    newCode: `${selectedPackage.code}_COPY`,
                    newName: `${selectedPackage.name} (Copy)`,
                  });
                  setIsDrawerOpen(false);
                }}
              >
                📋 Duplicate Package
              </AppButton>
              <AppButton
                variant="secondary"
                size="sm"
                onClick={async () => {
                  const nextStatus = selectedPackage.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
                  await updatePackage({ id: selectedPackage.id, status: nextStatus });
                  setIsDrawerOpen(false);
                }}
              >
                Toggle Status ({selectedPackage.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'})
              </AppButton>
            </div>
          )
        }
      >
        {selectedPackage && (
          <div className="space-y-4">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Package Code:</span>
                <span className="font-mono text-cyan-400 font-bold">{selectedPackage.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Status:</span>
                <StatusBadge status={selectedPackage.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Base Price:</span>
                <span className="font-mono text-emerald-400 font-bold">
                  ₹{selectedPackage.basePrice.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Duration / Crew:</span>
                <span>
                  {selectedPackage.estimatedDurationMinutes}m | {selectedPackage.teamSize} Crew
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-zinc-400 font-bold">Included Features:</span>
              <ul className="text-xs text-zinc-300 space-y-1 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                {selectedPackage.features.map((f) => (
                  <li key={f.id} className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> {f.featureName}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </DrawerPanel>

      {/* Delete Confirmation */}
      {deleteTarget && (
        <ConfirmationDialog
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={async () => {
            await deletePackage(deleteTarget.id);
            setDeleteTarget(null);
          }}
          title="Delete Package Offering"
          message={`Are you sure you want to delete package "${deleteTarget.name}"?`}
        />
      )}
    </div>
  );
};
