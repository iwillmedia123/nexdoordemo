import React, { useState } from 'react';
import {
  PageHeader,
  PageToolbar,
  MetricCard,
  AdminDataTable,
  StatusBadge,
  ModalDialog,
  ConfirmationDialog,
  ServiceConfigHealth,
  FormField,
  AdminInput,
  AdminSelect,
  AdminSwitch,
  type Column,
} from '../../components/admin';

export interface AdminAttributeValue {
  id: string;
  valueCode: string;
  label: string;
  storedValue: string;
  displayOrder: number;
  isDefault: boolean;
}

export interface AdminAttributeItem {
  id: string;
  serviceId: string;
  serviceName: string;
  categoryId?: string;
  categoryName?: string;
  attributeGroup: string;
  code: string;
  label: string;
  type: 'select' | 'radio' | 'checkbox' | 'number' | 'text' | 'multiselect' | 'boolean' | 'date';
  isRequired: boolean;
  isPricingEnabled: boolean;
  valuesCount: number;
  status: 'active' | 'draft' | 'archived';
  displayOrder: number;
  updatedAt: string;
}

export const AttributeManagementPage: React.FC = () => {
  const [attributes, setAttributes] = useState<AdminAttributeItem[]>([
    {
      id: 'attr_home_size',
      serviceId: 'srv_house_cleaning',
      serviceName: 'House Cleaning',
      categoryId: 'cat_apartment',
      categoryName: 'Apartment Cleaning',
      attributeGroup: 'Property Details',
      code: 'HOME_SIZE',
      label: 'Home Size / BHK Layout',
      type: 'select',
      isRequired: true,
      isPricingEnabled: true,
      valuesCount: 4,
      status: 'active',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
    {
      id: 'attr_laundry_weight',
      serviceId: 'srv_laundry',
      serviceName: 'Laundry & Dry Cleaning',
      categoryId: 'cat_wash_fold',
      categoryName: 'Wash & Fold',
      attributeGroup: 'Cleaning Preferences',
      code: 'LAUNDRY_WEIGHT',
      label: 'Total Weight (KG)',
      type: 'number',
      isRequired: true,
      isPricingEnabled: true,
      valuesCount: 0,
      status: 'active',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
    {
      id: 'attr_vehicle_type',
      serviceId: 'srv_car_wash',
      serviceName: 'Car Wash & Detailing',
      categoryId: 'cat_suv_wash',
      categoryName: 'SUV Detailing',
      attributeGroup: 'Vehicle Information',
      code: 'VEHICLE_TYPE',
      label: 'Vehicle Model & Class',
      type: 'radio',
      isRequired: true,
      isPricingEnabled: true,
      valuesCount: 3,
      status: 'active',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isArchiveConfirmOpen, setIsArchiveConfirmOpen] = useState(false);
  const [selectedAttribute, setSelectedAttribute] = useState<AdminAttributeItem | null>(null);

  // Values Drawer State
  const [isValuesModalOpen, setIsValuesModalOpen] = useState(false);
  const [attributeValues, setAttributeValues] = useState<AdminAttributeValue[]>([
    { id: 'v1', valueCode: 'BHK_1', label: '1 BHK Apartment', storedValue: '1_bhk', displayOrder: 1, isDefault: false },
    { id: 'v2', valueCode: 'BHK_2', label: '2 BHK Apartment', storedValue: '2_bhk', displayOrder: 2, isDefault: true },
    { id: 'v3', valueCode: 'BHK_3', label: '3 BHK Apartment', storedValue: '3_bhk', displayOrder: 3, isDefault: false },
    { id: 'v4', valueCode: 'BHK_4', label: '4+ BHK / Duplex', storedValue: '4_bhk', displayOrder: 4, isDefault: false },
  ]);

  // Form State
  const [formData, setFormData] = useState({
    serviceId: 'srv_house_cleaning',
    attributeGroup: 'Property Details',
    code: '',
    label: '',
    type: 'select' as AdminAttributeItem['type'],
    isRequired: true,
    isPricingEnabled: true,
    displayOrder: 1,
    status: 'active' as 'active' | 'draft' | 'archived',
  });

  const availableServices = [
    { id: 'srv_house_cleaning', name: 'House Cleaning' },
    { id: 'srv_laundry', name: 'Laundry & Dry Cleaning' },
    { id: 'srv_car_wash', name: 'Car Wash & Detailing' },
  ];

  const handleCreateNew = () => {
    setSelectedAttribute(null);
    setFormData({
      serviceId: 'srv_house_cleaning',
      attributeGroup: 'Property Details',
      code: '',
      label: '',
      type: 'select',
      isRequired: true,
      isPricingEnabled: true,
      displayOrder: attributes.length + 1,
      status: 'active',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (attr: AdminAttributeItem) => {
    setSelectedAttribute(attr);
    setFormData({
      serviceId: attr.serviceId,
      attributeGroup: attr.attributeGroup,
      code: attr.code,
      label: attr.label,
      type: attr.type,
      isRequired: attr.isRequired,
      isPricingEnabled: attr.isPricingEnabled,
      displayOrder: attr.displayOrder,
      status: attr.status,
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.code || !formData.label) return;

    const parentService = availableServices.find((s) => s.id === formData.serviceId);
    const serviceName = parentService ? parentService.name : 'House Cleaning';

    if (selectedAttribute) {
      setAttributes(
        attributes.map((a) =>
          a.id === selectedAttribute.id
            ? {
                ...a,
                serviceId: formData.serviceId,
                serviceName,
                attributeGroup: formData.attributeGroup,
                code: formData.code,
                label: formData.label,
                type: formData.type,
                isRequired: formData.isRequired,
                isPricingEnabled: formData.isPricingEnabled,
                status: formData.status,
                displayOrder: formData.displayOrder,
                updatedAt: new Date().toISOString().split('T')[0],
              }
            : a
        )
      );
    } else {
      const newAttr: AdminAttributeItem = {
        id: `attr_${Date.now()}`,
        serviceId: formData.serviceId,
        serviceName,
        attributeGroup: formData.attributeGroup,
        code: formData.code,
        label: formData.label,
        type: formData.type,
        isRequired: formData.isRequired,
        isPricingEnabled: formData.isPricingEnabled,
        valuesCount: 0,
        status: formData.status,
        displayOrder: formData.displayOrder,
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setAttributes([...attributes, newAttr]);
    }
    setIsModalOpen(false);
  };

  const handleArchiveConfirm = () => {
    if (selectedAttribute) {
      setAttributes(
        attributes.map((a) => (a.id === selectedAttribute.id ? { ...a, status: 'archived' as const } : a))
      );
    }
  };

  const filteredAttributes = attributes.filter((a) => {
    const matchesSearch =
      a.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGroup = groupFilter ? a.attributeGroup === groupFilter : true;
    const matchesType = typeFilter ? a.type === typeFilter : true;
    const matchesStatus = statusFilter ? a.status === statusFilter : true;
    return matchesSearch && matchesGroup && matchesType && matchesStatus;
  });

  const columns: Column<AdminAttributeItem>[] = [
    {
      key: 'label',
      header: 'Attribute Label & Code',
      render: (row: AdminAttributeItem) => (
        <div>
          <div className="font-bold text-white text-sm">{row.label}</div>
          <span className="font-mono text-xs text-cyan-400">{row.code}</span>
        </div>
      ),
    },
    {
      key: 'attributeGroup',
      header: 'UI Group',
      render: (row: AdminAttributeItem) => (
        <span className="rounded-md bg-zinc-800 px-2 py-1 text-xs font-semibold text-zinc-300">
          {row.attributeGroup}
        </span>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (row: AdminAttributeItem) => (
        <span className="font-mono text-xs uppercase tracking-wider text-amber-400">{row.type}</span>
      ),
    },
    {
      key: 'isPricingEnabled',
      header: 'Pricing Enabled',
      render: (row: AdminAttributeItem) => (
        <span
          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold ${
            row.isPricingEnabled
              ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
              : 'border-zinc-500/20 bg-zinc-500/10 text-zinc-400'
          }`}
        >
          {row.isPricingEnabled ? 'YES' : 'NO'}
        </span>
      ),
    },
    {
      key: 'valuesCount',
      header: 'Values',
      render: (row: AdminAttributeItem) => (
        <button
          onClick={() => {
            setSelectedAttribute(row);
            setIsValuesModalOpen(true);
          }}
          className="rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-400 hover:bg-cyan-500/20 transition"
        >
          {row.valuesCount} Options
        </button>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: AdminAttributeItem) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row: AdminAttributeItem) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="rounded px-2 py-1 text-xs font-semibold text-cyan-400 hover:bg-cyan-500/10 transition"
          >
            Edit
          </button>
          <button
            onClick={() => {
              setSelectedAttribute(row);
              setIsArchiveConfirmOpen(true);
            }}
            className="rounded px-2 py-1 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition"
          >
            Archive
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Page Header */}
      <PageHeader
        title="Enterprise Dynamic Attribute Engine"
        subtitle="Configure metadata-driven booking form controls, option values, and pricing modifiers"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Services' }, { label: 'Attributes' }]}
        primaryAction={{
          label: 'Create Attribute',
          onClick: handleCreateNew,
          icon: '⚙️',
        }}
      />

      {/* 2. Metric Cards Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <MetricCard title="Total Attributes" value={attributes.length} change="CONFIGURED" changeType="positive" />
        <MetricCard
          title="Pricing Modifiers"
          value={attributes.filter((a) => a.isPricingEnabled).length}
          change="DYNAMIC"
          changeType="positive"
        />
        <MetricCard title="Attribute Groups" value="3 Groups" change="UI SCOPE" changeType="neutral" />
        <MetricCard title="Engine Readiness" value="100%" change="FROZEN" changeType="positive" />
      </div>

      {/* 3. Attribute Health Readiness Placeholder */}
      <div className="mb-6">
        <ServiceConfigHealth
          items={[
            { key: 'validation', label: 'Validation Rules', status: 'configured', details: 'Required guards set' },
            { key: 'values', label: 'Option Values', status: 'configured', details: 'Option arrays mapped' },
            { key: 'pricing', label: 'Pricing Engine', status: 'configured', details: 'Value prices active' },
            { key: 'dependencies', label: 'Conditional Logic', status: 'pending', details: 'Rule triggers ready' },
          ]}
        />
      </div>

      {/* 4. Page Toolbar */}
      <PageToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search attribute label or code..."
        filters={[
          {
            key: 'group',
            label: 'Group',
            options: [
              { label: 'Property Details', value: 'Property Details' },
              { label: 'Cleaning Preferences', value: 'Cleaning Preferences' },
              { label: 'Vehicle Information', value: 'Vehicle Information' },
            ],
          },
          {
            key: 'type',
            label: 'Type',
            options: [
              { label: 'Select Dropdown', value: 'select' },
              { label: 'Radio Group', value: 'radio' },
              { label: 'Number Input', value: 'number' },
            ],
          },
          {
            key: 'status',
            label: 'Status',
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Draft', value: 'draft' },
              { label: 'Archived', value: 'archived' },
            ],
          },
        ]}
        onFilterChange={(key: string, value: string) => {
          if (key === 'group') setGroupFilter(value);
          if (key === 'type') setTypeFilter(value);
          if (key === 'status') setStatusFilter(value);
        }}
        onRefresh={() => {
          setSearchQuery('');
          setGroupFilter('');
          setTypeFilter('');
          setStatusFilter('');
        }}
        onExportPlaceholder={() => alert('Exporting Attributes to CSV...')}
      />

      {/* 5. Data Table */}
      <AdminDataTable
        columns={columns}
        data={filteredAttributes}
        searchPlaceholder="Filter attribute list..."
        emptyStateText="No attribute records found."
      />

      {/* Create / Edit Attribute Modal */}
      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedAttribute ? 'Edit Dynamic Attribute' : 'Create New Attribute'}
        footer={
          <>
            <button
              onClick={() => setIsModalOpen(false)}
              className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400 transition"
            >
              Save Attribute
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Parent Service" required>
            <AdminSelect
              value={formData.serviceId}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFormData({ ...formData, serviceId: e.target.value })
              }
            >
              {availableServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </AdminSelect>
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Internal Code" required helpText="Immutable uppercase identifier">
              <AdminInput
                value={formData.code}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, code: e.target.value.toUpperCase().replace(/\s+/g, '_') })
                }
                placeholder="e.g. HOME_SIZE"
              />
            </FormField>

            <FormField label="UI Attribute Group" required>
              <AdminSelect
                value={formData.attributeGroup}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setFormData({ ...formData, attributeGroup: e.target.value })
                }
              >
                <option value="Property Details">Property Details</option>
                <option value="Cleaning Preferences">Cleaning Preferences</option>
                <option value="Vehicle Information">Vehicle Information</option>
              </AdminSelect>
            </FormField>
          </div>

          <FormField label="Attribute Display Label" required>
            <AdminInput
              value={formData.label}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, label: e.target.value })}
              placeholder="e.g. Home Size / BHK Layout"
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Control Type">
              <AdminSelect
                value={formData.type}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setFormData({ ...formData, type: e.target.value as any })
                }
              >
                <option value="select">Select Dropdown</option>
                <option value="radio">Radio Buttons</option>
                <option value="checkbox">Checkbox Toggle</option>
                <option value="number">Number Counter</option>
                <option value="text">Text Input</option>
              </AdminSelect>
            </FormField>

            <FormField label="Display Order">
              <AdminInput
                type="number"
                value={formData.displayOrder}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 1 })
                }
              />
            </FormField>
          </div>

          <div className="flex items-center gap-6 pt-2">
            <AdminSwitch
              checked={formData.isRequired}
              onChange={(checked: boolean) => setFormData({ ...formData, isRequired: checked })}
              label="Mandatory Field"
            />
            <AdminSwitch
              checked={formData.isPricingEnabled}
              onChange={(checked: boolean) => setFormData({ ...formData, isPricingEnabled: checked })}
              label="Triggers Price Modifiers"
            />
          </div>
        </div>
      </ModalDialog>

      {/* Attribute Values Manager Modal */}
      <ModalDialog
        isOpen={isValuesModalOpen}
        onClose={() => setIsValuesModalOpen(false)}
        title={`Option Values: ${selectedAttribute?.label || ''}`}
        footer={
          <button
            onClick={() => setIsValuesModalOpen(false)}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400 transition"
          >
            Done
          </button>
        }
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs font-bold uppercase text-zinc-400">Configured Option Values</span>
            <button
              onClick={() => {
                const newVal: AdminAttributeValue = {
                  id: `v_${Date.now()}`,
                  valueCode: `OPT_${attributeValues.length + 1}`,
                  label: 'New Option',
                  storedValue: `opt_${attributeValues.length + 1}`,
                  displayOrder: attributeValues.length + 1,
                  isDefault: false,
                };
                setAttributeValues([...attributeValues, newVal]);
              }}
              className="rounded bg-zinc-800 px-2 py-1 text-[10px] font-bold text-zinc-200 hover:bg-zinc-700"
            >
              + Add Option
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {attributeValues.map((val) => (
              <div key={val.id} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-2.5">
                <div>
                  <div className="text-xs font-bold text-white">{val.label}</div>
                  <span className="font-mono text-[10px] text-cyan-400">{val.valueCode}</span>
                </div>
                <span className="font-semibold text-xs text-zinc-400">Order #{val.displayOrder}</span>
              </div>
            ))}
          </div>
        </div>
      </ModalDialog>

      {/* Archive Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isArchiveConfirmOpen}
        onClose={() => setIsArchiveConfirmOpen(false)}
        onConfirm={handleArchiveConfirm}
        title="Archive Dynamic Attribute"
        message={`Are you sure you want to archive attribute "${selectedAttribute?.label}"? It will be disabled in booking forms.`}
        confirmLabel="Archive Attribute"
        variant="danger"
      />
    </div>
  );
};
