import React, { useState } from 'react';
import { useAttributes } from '../../hooks/attributes/useAttributes';
import type { ServiceAttribute, AttributeType, AttributeStatus } from '../../types/attribute.types';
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

export const AttributeManagementPage: React.FC = () => {
  const {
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
    deleteAttribute,
  } = useAttributes();

  // UI state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState<ServiceAttribute | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceAttribute | null>(null);

  // Form DTO state
  const [formData, setFormData] = useState<{
    code: string;
    name: string;
    type: AttributeType;
    required: boolean;
    placeholder: string;
    helpText: string;
    displayOrder: number;
    priceModifier: number;
  }>({
    code: '',
    name: '',
    type: 'Select',
    required: true,
    placeholder: 'Enter input value...',
    helpText: 'Helper text description for customer',
    displayOrder: 1,
    priceModifier: 200,
  });

  const handleCreate = async () => {
    try {
      await createAttribute(formData);
      setIsCreateOpen(false);
      setFormData({
        code: '',
        name: '',
        type: 'Select',
        required: true,
        placeholder: 'Enter input value...',
        helpText: 'Helper text description for customer',
        displayOrder: 1,
        priceModifier: 200,
      });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Create attribute failed');
    }
  };

  const columns: ColumnDef<ServiceAttribute>[] = [
    {
      id: 'code',
      header: 'Attribute Code',
      accessorKey: 'code',
      sortable: true,
      cell: (row) => <span className="font-mono text-cyan-400 font-bold">{row.code}</span>,
    },
    {
      id: 'name',
      header: 'Attribute Name',
      accessorKey: 'name',
      sortable: true,
      cell: (row) => (
        <div>
          <div className="font-bold text-zinc-100">{row.name}</div>
          <div className="text-[11px] text-zinc-400">{row.helpText || 'No helper text'}</div>
        </div>
      ),
    },
    {
      id: 'type',
      header: 'Control Type',
      accessorKey: 'type',
      cell: (row) => <span className="font-bold text-zinc-300">{row.type}</span>,
    },
    {
      id: 'priceModifier',
      header: 'Price Delta (₹)',
      accessorKey: 'priceModifier',
      cell: (row) => (
        <span className="font-mono text-emerald-400 font-bold">
          +{row.priceModifier > 0 ? `₹${row.priceModifier}` : '₹0'}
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
            <h1 className="text-xl font-bold text-white tracking-wide">Dynamic Attribute Engine</h1>
            <HealthIndicator status="Healthy" label="Attribute Engine Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Configure dynamic input controls, price modifiers, and metadata-driven validation rules.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AppButton variant="primary" onClick={() => setIsCreateOpen(true)}>
            ➕ Create Dynamic Attribute
          </AppButton>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-800">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-48">
            <AppSelect
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as AttributeType | 'ALL')}
              options={[
                { label: 'All Control Types', value: 'ALL' },
                { label: 'Select Dropdown', value: 'Select' },
                { label: 'Number Counter', value: 'Number' },
                { label: 'Radio Group', value: 'Radio' },
                { label: 'Checkbox', value: 'Checkbox' },
              ]}
            />
          </div>
          <div className="w-44">
            <AppSelect
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as AttributeStatus | 'ALL')}
              options={[
                { label: 'All Statuses', value: 'ALL' },
                { label: 'Active Controls', value: 'ACTIVE' },
                { label: 'Inactive Controls', value: 'INACTIVE' },
              ]}
            />
          </div>
        </div>

        <div className="text-xs text-zinc-400">
          Showing <strong className="text-zinc-200">{attributes.length}</strong> of{' '}
          <strong className="text-zinc-200">{total}</strong> total attributes
        </div>
      </div>

      {/* Grid Layout: DataTable + Live Form Preview Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AdminDataTable<ServiceAttribute>
            data={attributes}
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
            onRefresh={fetchAttributes}
            enableSelection
            onRowClick={(row) => {
              setSelectedAttribute(row);
              setIsDrawerOpen(true);
            }}
            onRowView={(row) => {
              setSelectedAttribute(row);
              setIsDrawerOpen(true);
            }}
            onRowDelete={(row) => setDeleteTarget(row)}
            onBulkDelete={(ids) => archiveAttributes(ids)}
          />
        </div>

        {/* Real-time Metadata-driven Live Form Preview Panel */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-md space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>👁️</span> Real-time Live Form Preview
            </h3>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
              METADATA-DRIVEN
            </span>
          </div>

          <p className="text-xs text-zinc-400">
            This preview simulates how customer booking wizards render this dynamic attribute.
          </p>

          {formData.name ? (
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3 animate-in fade-in">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-200">{formData.name}</label>
                {formData.priceModifier > 0 && (
                  <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    +₹{formData.priceModifier}
                  </span>
                )}
              </div>

              {formData.type === 'Select' ? (
                <AppSelect
                  options={[
                    { label: '-- Select Option --', value: '' },
                    { label: 'Option A (+₹200)', value: 'A' },
                    { label: 'Option B (+₹500)', value: 'B' },
                  ]}
                />
              ) : formData.type === 'Number' ? (
                <AppInput type="number" defaultValue={1} />
              ) : (
                <AppInput placeholder={formData.placeholder} />
              )}

              {formData.helpText && <p className="text-[11px] text-zinc-500">{formData.helpText}</p>}
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-500">
              Select or edit an attribute to preview metadata controls.
            </div>
          )}
        </div>
      </div>

      {/* Create Attribute Modal */}
      <ModalDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create Dynamic Attribute"
        subtitle="Configure metadata controls and pricing delta modifiers"
        footer={
          <>
            <AppButton variant="secondary" size="sm" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </AppButton>
            <AppButton variant="primary" size="sm" onClick={handleCreate}>
              Save Attribute
            </AppButton>
          </>
        }
      >
        <div className="space-y-3.5">
          <AppInput
            label="Attribute Code (Uppercase Alphanumeric)"
            placeholder="e.g. ATTR_BALCONY_COUNT"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
          <AppInput
            label="Attribute Name"
            placeholder="e.g. Balconies to Clean"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <AppSelect
            label="Control Render Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as AttributeType })}
            options={[
              { label: 'Select Dropdown', value: 'Select' },
              { label: 'Number Counter', value: 'Number' },
              { label: 'Radio Group', value: 'Radio' },
              { label: 'Text Input', value: 'Text' },
              { label: 'Checkbox', value: 'Checkbox' },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <AppInput
              label="Price Modifier Delta (₹)"
              type="number"
              value={formData.priceModifier}
              onChange={(e) => setFormData({ ...formData, priceModifier: Number(e.target.value) })}
            />
            <AppInput
              label="Sort Display Order"
              type="number"
              value={formData.displayOrder}
              onChange={(e) => setFormData({ ...formData, displayOrder: Number(e.target.value) })}
            />
          </div>
          <AppInput
            label="Help Text Description"
            placeholder="e.g. Select total balconies"
            value={formData.helpText}
            onChange={(e) => setFormData({ ...formData, helpText: e.target.value })}
          />
        </div>
      </ModalDialog>

      {/* Details Drawer */}
      <DrawerPanel
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={selectedAttribute?.name || 'Attribute Details'}
        subtitle={`Code: ${selectedAttribute?.code || ''}`}
        mode="view"
        footerActions={
          selectedAttribute && (
            <AppButton
              variant="secondary"
              size="sm"
              onClick={async () => {
                const nextStatus = selectedAttribute.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
                await updateAttribute({ id: selectedAttribute.id, status: nextStatus });
                setIsDrawerOpen(false);
              }}
            >
              Toggle Status ({selectedAttribute.status === 'ACTIVE' ? 'Deactivate' : 'Activate'})
            </AppButton>
          )
        }
      >
        {selectedAttribute && (
          <div className="space-y-4">
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Attribute Code:</span>
                <span className="font-mono text-cyan-400 font-bold">{selectedAttribute.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Control Type:</span>
                <span className="font-bold text-zinc-200">{selectedAttribute.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Price Modifier:</span>
                <span className="font-mono text-emerald-400 font-bold">
                  +₹{selectedAttribute.priceModifier}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Status:</span>
                <StatusBadge status={selectedAttribute.status} />
              </div>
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
            await deleteAttribute(deleteTarget.id);
            setDeleteTarget(null);
          }}
          title="Delete Attribute"
          message={`Are you sure you want to delete attribute "${deleteTarget.name}"?`}
        />
      )}
    </div>
  );
};
