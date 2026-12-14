import React, { useState } from 'react';
import { useCategories } from '../../hooks/categories/useCategories';
import { useServices } from '../../hooks/services/useServices';
import type { ServiceCategory, CategoryStatus } from '../../types/category.types';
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

export const CategoryManagementPage: React.FC = () => {
  const {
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
    deleteCategory,
  } = useCategories();

  const { services } = useServices();

  // Modals & Drawers UI state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceCategory | null>(null);
  const [drawerTab, setDrawerTab] = useState('details');

  // Form DTO state
  const [formData, setFormData] = useState({
    serviceId: 'svc_001',
    code: '',
    name: '',
    description: '',
    displayOrder: 1,
  });

  const handleCreate = async () => {
    try {
      await createCategory(formData);
      setIsCreateOpen(false);
      setFormData({ serviceId: 'svc_001', code: '', name: '', description: '', displayOrder: 1 });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Create category failed');
    }
  };

  const columns: ColumnDef<ServiceCategory>[] = [
    {
      id: 'code',
      header: 'Category Code',
      accessorKey: 'code',
      sortable: true,
      cell: (row) => <span className="font-mono text-cyan-400 font-bold">{row.code}</span>,
    },
    {
      id: 'name',
      header: 'Category Name',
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
      id: 'serviceName',
      header: 'Parent Service',
      accessorKey: 'serviceName',
      cell: (row) => (
        <span className="text-zinc-300 font-medium">
          {row.serviceName || services.find((s) => s.id === row.serviceId)?.name || 'Parent Service'}
        </span>
      ),
    },
    {
      id: 'displayOrder',
      header: 'Display Order',
      accessorKey: 'displayOrder',
      sortable: true,
      cell: (row) => <span className="font-mono text-zinc-400 font-bold">#{row.displayOrder}</span>,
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
            <h1 className="text-xl font-bold text-white tracking-wide">Category Management Engine</h1>
            <HealthIndicator status="Healthy" label="Category Rules Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Organize parent cleaning services into specialized categories and customer display groups.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AppButton variant="primary" onClick={() => setIsCreateOpen(true)}>
            ➕ Create Category
          </AppButton>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-52">
            <AppSelect
              value={serviceIdFilter}
              onChange={(e) => setServiceIdFilter(e.target.value)}
              options={[
                { label: 'All Parent Services', value: 'ALL' },
                ...services.map((s) => ({ label: s.name, value: s.id })),
              ]}
            />
          </div>
          <div className="w-44">
            <AppSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as CategoryStatus | 'ALL')}
              options={[
                { label: 'All Statuses', value: 'ALL' },
                { label: 'Active Categories', value: 'ACTIVE' },
                { label: 'Inactive Categories', value: 'INACTIVE' },
                { label: 'Archived Categories', value: 'ARCHIVED' },
              ]}
            />
          </div>
        </div>

        <div className="text-xs text-zinc-400">
          Showing <strong className="text-zinc-200">{categories.length}</strong> of{' '}
          <strong className="text-zinc-200">{total}</strong> total categories
        </div>
      </div>

      {/* Main Admin DataTable */}
      <AdminDataTable<ServiceCategory>
        data={categories}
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
        onRefresh={fetchCategories}
        enableSelection
        onRowClick={(row) => {
          setSelectedCategory(row);
          setIsDrawerOpen(true);
        }}
        onRowView={(row) => {
          setSelectedCategory(row);
          setIsDrawerOpen(true);
        }}
        onRowEdit={(row) => {
          setSelectedCategory(row);
          setIsDrawerOpen(true);
        }}
        onRowDelete={(row) => setDeleteTarget(row)}
        onBulkDelete={(ids) => archiveCategories(ids)}
      />

      {/* Create Category Modal */}
      <ModalDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create Service Category"
        subtitle="Define a sub-category under a parent cleaning service"
        footer={
          <>
            <AppButton variant="secondary" size="sm" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </AppButton>
            <AppButton variant="primary" size="sm" onClick={handleCreate}>
              Save Category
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
            label="Category Code (Uppercase Alphanumeric)"
            placeholder="e.g. CAT_KITCHEN_HEAVY"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
          <AppInput
            label="Category Name"
            placeholder="e.g. Heavy Oil & Chimney Degreasing"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <AppInput
            label="Description"
            placeholder="Enter category scope..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          <AppInput
            label="Display Order (Sort Index)"
            type="number"
            value={formData.displayOrder}
            onChange={(e) => setFormData({ ...formData, displayOrder: Number(e.target.value) })}
          />
        </div>
      </ModalDialog>

      {/* Category Details Drawer */}
      <DrawerPanel
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={selectedCategory?.name || 'Category Details'}
        subtitle={`Code: ${selectedCategory?.code || ''}`}
        mode="view"
        tabs={[
          { id: 'details', label: 'Category Specifications' },
          { id: 'audit', label: 'Audit Timeline' },
        ]}
        activeTabId={drawerTab}
        onTabChange={setDrawerTab}
        footerActions={
          selectedCategory && (
            <AppButton
              variant="secondary"
              size="sm"
              onClick={async () => {
                const nextStatus = selectedCategory.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
                await updateCategory({ id: selectedCategory.id, status: nextStatus });
                setIsDrawerOpen(false);
              }}
            >
              Toggle Status ({selectedCategory.status === 'ACTIVE' ? 'Deactivate' : 'Activate'})
            </AppButton>
          )
        }
      >
        {selectedCategory && (
          <div className="space-y-4">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Category Code:</span>
                <span className="font-mono text-cyan-400 font-bold">{selectedCategory.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Parent Service:</span>
                <span className="font-bold text-zinc-200">
                  {selectedCategory.serviceName ||
                    services.find((s) => s.id === selectedCategory.serviceId)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Status:</span>
                <StatusBadge status={selectedCategory.status} />
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Sort Index:</span>
                <span className="font-mono text-zinc-300">#{selectedCategory.displayOrder}</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-zinc-400 font-bold">Description:</span>
              <p className="text-zinc-300 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                {selectedCategory.description}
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
            await deleteCategory(deleteTarget.id);
            setDeleteTarget(null);
          }}
          title="Delete Category"
          message={`Are you sure you want to delete category "${deleteTarget.name}"? This action cannot be undone.`}
          confirmLabel="Delete Permanently"
        />
      )}
    </div>
  );
};
