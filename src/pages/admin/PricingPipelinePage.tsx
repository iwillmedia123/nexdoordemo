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
  type Column,
} from '../../components/admin';

export interface PricingVersionItem {
  id: string;
  versionCode: string;
  versionName: string;
  serviceName: string;
  basePriceAmount: number;
  currencyCode: string;
  gstPercentage: number;
  advancePercentage: number;
  status: 'active' | 'draft' | 'archived';
  effectiveFrom: string;
}

export interface PricingPipelineSimulationResult {
  packagePrice: number;
  attributeModifiers: number;
  addonCharges: number;
  promoDiscount: number;
  gstAmount: number;
  subtotal: number;
  grandTotal: number;
  advanceRequired: number;
  balanceDue: number;
}

export const PricingPipelinePage: React.FC = () => {
  const [pricingVersions, setPricingVersions] = useState<PricingVersionItem[]>([
    {
      id: 'pv_1',
      versionCode: 'V2026_Q3_INR',
      versionName: 'Q3 Standard Base Rates',
      serviceName: 'House Cleaning',
      basePriceAmount: 1999,
      currencyCode: 'INR',
      gstPercentage: 18,
      advancePercentage: 25,
      status: 'active',
      effectiveFrom: '2026-07-01',
    },
    {
      id: 'pv_2',
      versionCode: 'V2026_Q3_LAUNDRY',
      versionName: 'Q3 Laundry Unit Rates',
      serviceName: 'Laundry & Dry Cleaning',
      basePriceAmount: 399,
      currencyCode: 'INR',
      gstPercentage: 18,
      advancePercentage: 20,
      status: 'active',
      effectiveFrom: '2026-07-01',
    },
    {
      id: 'pv_3',
      versionCode: 'V2026_Q3_CARWASH',
      versionName: 'Q3 Vehicle Detailing Matrix',
      serviceName: 'Car Wash & Detailing',
      basePriceAmount: 899,
      currencyCode: 'INR',
      gstPercentage: 18,
      advancePercentage: 25,
      status: 'active',
      effectiveFrom: '2026-07-01',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isArchiveConfirmOpen, setIsArchiveConfirmOpen] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState<PricingVersionItem | null>(null);

  // Simulator Inputs & Calculation State
  const [simInput, setSimInput] = useState({
    basePackageRate: 2499,
    bhkAttributeAdder: 600,
    addonCharge: 350,
    couponDiscount: 500,
    gstRate: 18,
    advanceRate: 25,
  });

  // Calculate 10-Stage Pipeline Breakdown Realtime
  const subtotalBeforeDiscount = simInput.basePackageRate + simInput.bhkAttributeAdder + simInput.addonCharge;
  const netTaxableSubtotal = Math.max(0, subtotalBeforeDiscount - simInput.couponDiscount);
  const calculatedGst = (netTaxableSubtotal * simInput.gstRate) / 100;
  const calculatedGrandTotal = netTaxableSubtotal + calculatedGst;
  const calculatedAdvance = (calculatedGrandTotal * simInput.advanceRate) / 100;
  const calculatedBalance = calculatedGrandTotal - calculatedAdvance;

  // Form State
  const [formData, setFormData] = useState({
    versionCode: 'V2026_Q4_INR',
    versionName: 'Q4 Standard Rates',
    serviceName: 'House Cleaning',
    basePriceAmount: 2499,
    currencyCode: 'INR',
    gstPercentage: 18,
    advancePercentage: 25,
    status: 'draft' as 'active' | 'draft' | 'archived',
  });

  const handleCreateNew = () => {
    setSelectedVersion(null);
    setFormData({
      versionCode: `V2026_Q4_${Date.now().toString().slice(-4)}`,
      versionName: 'New Pricing Matrix',
      serviceName: 'House Cleaning',
      basePriceAmount: 1999,
      currencyCode: 'INR',
      gstPercentage: 18,
      advancePercentage: 25,
      status: 'draft',
    });
    setIsModalOpen(true);
  };

  const handleEdit = (item: PricingVersionItem) => {
    setSelectedVersion(item);
    setFormData({
      versionCode: item.versionCode,
      versionName: item.versionName,
      serviceName: item.serviceName,
      basePriceAmount: item.basePriceAmount,
      currencyCode: item.currencyCode,
      gstPercentage: item.gstPercentage,
      advancePercentage: item.advancePercentage,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.versionCode || !formData.versionName) return;

    if (selectedVersion) {
      setPricingVersions(
        pricingVersions.map((v) =>
          v.id === selectedVersion.id
            ? {
                ...v,
                versionCode: formData.versionCode,
                versionName: formData.versionName,
                serviceName: formData.serviceName,
                basePriceAmount: formData.basePriceAmount,
                currencyCode: formData.currencyCode,
                gstPercentage: formData.gstPercentage,
                advancePercentage: formData.advancePercentage,
                status: formData.status,
              }
            : v
        )
      );
    } else {
      const newVersion: PricingVersionItem = {
        id: `pv_${Date.now()}`,
        versionCode: formData.versionCode,
        versionName: formData.versionName,
        serviceName: formData.serviceName,
        basePriceAmount: formData.basePriceAmount,
        currencyCode: formData.currencyCode,
        gstPercentage: formData.gstPercentage,
        advancePercentage: formData.advancePercentage,
        status: formData.status,
        effectiveFrom: new Date().toISOString().split('T')[0],
      };
      setPricingVersions([...pricingVersions, newVersion]);
    }
    setIsModalOpen(false);
  };

  const handleArchiveConfirm = () => {
    if (selectedVersion) {
      setPricingVersions(
        pricingVersions.map((v) => (v.id === selectedVersion.id ? { ...v, status: 'archived' as const } : v))
      );
    }
  };

  const filteredVersions = pricingVersions.filter((v) => {
    const matchesSearch =
      v.versionCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.versionName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter ? v.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const columns: Column<PricingVersionItem>[] = [
    {
      key: 'versionCode',
      header: 'Version Code & Name',
      render: (row: PricingVersionItem) => (
        <div>
          <div className="font-bold text-white text-sm">{row.versionName}</div>
          <span className="font-mono text-xs text-cyan-400">{row.versionCode}</span>
        </div>
      ),
    },
    {
      key: 'serviceName',
      header: 'Service Scope',
      render: (row: PricingVersionItem) => (
        <span className="rounded-md bg-zinc-800 px-2 py-1 text-xs font-semibold text-zinc-300">
          {row.serviceName}
        </span>
      ),
    },
    {
      key: 'basePriceAmount',
      header: 'Base Rate',
      render: (row: PricingVersionItem) => (
        <span className="font-bold text-white text-sm">
          ₹{row.basePriceAmount.toLocaleString('en-IN')} {row.currencyCode}
        </span>
      ),
    },
    {
      key: 'gstPercentage',
      header: 'GST / Deposit',
      render: (row: PricingVersionItem) => (
        <div className="text-xs text-zinc-300">
          <div>GST: <strong className="text-emerald-400">{row.gstPercentage}%</strong></div>
          <div>Advance: <strong className="text-cyan-400">{row.advancePercentage}%</strong></div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: PricingVersionItem) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row: PricingVersionItem) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="rounded px-2 py-1 text-xs font-semibold text-cyan-400 hover:bg-cyan-500/10 transition"
          >
            Edit
          </button>
          <button
            onClick={() => {
              setSelectedVersion(row);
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
        title="Enterprise Pricing Pipeline Engine"
        subtitle="Manage 10-stage isolated pricing calculation rules, GST rates, deposit matrices, and price versions"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Pricing Engine' }]}
        primaryAction={{
          label: 'Create Pricing Matrix',
          onClick: handleCreateNew,
          icon: '💰',
        }}
        secondaryActions={[
          {
            label: 'Run Pipeline Simulator',
            onClick: () => setIsSimulatorOpen(true),
            icon: '⚡',
          },
        ]}
      />

      {/* 2. Metric Cards Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <MetricCard title="Active Matrices" value={pricingVersions.filter((v) => v.status === 'active').length} change="V2026_Q3" changeType="positive" />
        <MetricCard title="GST Rate" value="18%" change="CONFIGURED" changeType="positive" />
        <MetricCard title="Default Deposit" value="25%" change="CONFIGURED" changeType="positive" />
        <MetricCard title="Engine Readiness" value="100%" change="FROZEN" changeType="positive" />
      </div>

      {/* 3. Pricing Health Readiness Placeholder Component */}
      <div className="mb-6">
        <ServiceConfigHealth
          items={[
            { key: 'base', label: 'Base Pricing', status: 'configured', details: 'Base rates active V2026_Q3' },
            { key: 'attr_rules', label: 'Attribute Rules', status: 'configured', details: 'BHK/Weight adders active' },
            { key: 'pkg_rules', label: 'Package Rules', status: 'configured', details: 'Package modifiers active' },
            { key: 'promotions', label: 'Promotion Engine', status: 'configured', details: 'WELCOME20 active' },
            { key: 'gst', label: 'GST Configuration', status: 'configured', details: '18% tax rule active' },
            { key: 'advance', label: 'Advance Deposit', status: 'configured', details: '25% deposit matrix' },
          ]}
        />
      </div>

      {/* 4. Page Toolbar */}
      <PageToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search version code or name..."
        filters={[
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
        onFilterChange={(_: string, value: string) => setStatusFilter(value)}
        onRefresh={() => setSearchQuery('')}
        onExportPlaceholder={() => alert('Exporting Pricing Versions to CSV...')}
      />

      {/* 5. Data Table */}
      <AdminDataTable
        columns={columns}
        data={filteredVersions}
        searchPlaceholder="Filter pricing matrix list..."
        emptyStateText="No pricing matrix versions found."
      />

      {/* 10-Stage Pipeline Simulator Modal */}
      <ModalDialog
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        title="10-Stage Pricing Pipeline Evaluator & Simulator"
        footer={
          <button
            onClick={() => setIsSimulatorOpen(false)}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400 transition"
          >
            Close Evaluator
          </button>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
            <div>
              <label className="text-[10px] uppercase font-bold text-zinc-400">Stage 1-2: Base Package Rate</label>
              <AdminInput
                type="number"
                value={simInput.basePackageRate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSimInput({ ...simInput, basePackageRate: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-zinc-400">Stage 3: Attribute Adder (2 BHK)</label>
              <AdminInput
                type="number"
                value={simInput.bhkAttributeAdder}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSimInput({ ...simInput, bhkAttributeAdder: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-zinc-400">Stage 5: Addon Charge (Balcony)</label>
              <AdminInput
                type="number"
                value={simInput.addonCharge}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSimInput({ ...simInput, addonCharge: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
            <div>
              <label className="text-[10px] uppercase font-bold text-zinc-400">Stage 6: Promo Discount (WELCOME20)</label>
              <AdminInput
                type="number"
                value={simInput.couponDiscount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSimInput({ ...simInput, couponDiscount: parseFloat(e.target.value) || 0 })
                }
              />
            </div>
          </div>

          {/* Pipeline Stage Output Breakdown */}
          <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-4 space-y-2 text-xs">
            <div className="flex justify-between text-zinc-300">
              <span>Subtotal Before Discount:</span>
              <strong className="text-white">₹{subtotalBeforeDiscount.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between text-emerald-400">
              <span>Stage 6 Discount Deduction:</span>
              <strong>- ₹{simInput.couponDiscount.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between text-zinc-300">
              <span>Stage 7 GST (18%):</span>
              <strong className="text-emerald-400">+ ₹{calculatedGst.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between text-sm font-bold text-white border-t border-zinc-800 pt-2">
              <span>Grand Total:</span>
              <span className="text-cyan-400">₹{calculatedGrandTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-amber-400">
              <span>Stage 8 Advance Deposit Required (25%):</span>
              <strong>₹{calculatedAdvance.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between text-xs text-zinc-400">
              <span>Stage 9 Remaining Balance (On-Site):</span>
              <strong>₹{calculatedBalance.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </ModalDialog>

      {/* Create / Edit Pricing Matrix Modal */}
      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedVersion ? 'Edit Pricing Matrix Version' : 'Create Pricing Matrix Version'}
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
              Save Matrix
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Version Code" required helpText="Immutable identifier e.g. V2026_Q4_INR">
            <AdminInput
              value={formData.versionCode}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({ ...formData, versionCode: e.target.value.toUpperCase().replace(/\s+/g, '_') })
              }
            />
          </FormField>

          <FormField label="Version Name" required>
            <AdminInput
              value={formData.versionName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, versionName: e.target.value })}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Base Rate Amount">
              <AdminInput
                type="number"
                value={formData.basePriceAmount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, basePriceAmount: parseFloat(e.target.value) || 0 })
                }
              />
            </FormField>

            <FormField label="Currency Code">
              <AdminSelect
                value={formData.currencyCode}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, currencyCode: e.target.value })}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="AED">AED (د.إ)</option>
              </AdminSelect>
            </FormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="GST Percentage">
              <AdminInput
                type="number"
                value={formData.gstPercentage}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, gstPercentage: parseFloat(e.target.value) || 0 })
                }
              />
            </FormField>

            <FormField label="Advance Deposit (%)">
              <AdminInput
                type="number"
                value={formData.advancePercentage}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, advancePercentage: parseFloat(e.target.value) || 0 })
                }
              />
            </FormField>
          </div>
        </div>
      </ModalDialog>

      {/* Archive Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isArchiveConfirmOpen}
        onClose={() => setIsArchiveConfirmOpen(false)}
        onConfirm={handleArchiveConfirm}
        title="Archive Pricing Matrix"
        message={`Are you sure you want to archive pricing version "${selectedVersion?.versionCode}"? Existing bookings will retain historical reference.`}
        confirmLabel="Archive Matrix"
        variant="danger"
      />
    </div>
  );
};
