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

export interface AdminPackageFeature {
  id: string;
  groupId: string;
  groupName: 'Included' | 'Excluded' | 'Optional Add-ons' | 'Additional Benefits';
  title: string;
  description?: string;
  displayOrder: number;
}

export interface AdminPackageItem {
  id: string;
  serviceId: string;
  serviceName: string;
  categoryId?: string;
  categoryName?: string;
  name: string;
  slug: string;
  shortDescription: string;
  estimatedDuration: string;
  teamSize: string;
  badgeLabel?: string;
  isHighlighted: boolean;
  status: 'published' | 'draft' | 'archived';
  displayOrder: number;
  updatedAt: string;
}

export const PackageManagementPage: React.FC = () => {
  const [packages, setPackages] = useState<AdminPackageItem[]>([
    {
      id: 'pkg_standard_hc',
      serviceId: 'srv_house_cleaning',
      serviceName: 'House Cleaning',
      categoryId: 'cat_apartment',
      categoryName: 'Apartment Cleaning',
      name: 'Standard Deep Clean',
      slug: 'standard-deep-clean',
      shortDescription: 'Essential deep cleaning for 1-2 BHK apartments',
      estimatedDuration: '3 - 4 Hours',
      teamSize: '2 Cleaners',
      badgeLabel: 'Most Popular',
      isHighlighted: true,
      status: 'published',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
    {
      id: 'pkg_premium_hc',
      serviceId: 'srv_house_cleaning',
      serviceName: 'House Cleaning',
      categoryId: 'cat_villa',
      categoryName: 'Villa Cleaning',
      name: 'Premium Villa Sanitize',
      slug: 'premium-villa-sanitize',
      shortDescription: 'Complete multi-story villa deep scrubbing & steam sanitize',
      estimatedDuration: '6 - 8 Hours',
      teamSize: '4 Cleaners',
      badgeLabel: 'Premium',
      isHighlighted: false,
      status: 'published',
      displayOrder: 2,
      updatedAt: '2026-08-06',
    },
    {
      id: 'pkg_express_laundry',
      serviceId: 'srv_laundry',
      serviceName: 'Laundry & Dry Cleaning',
      categoryId: 'cat_wash_fold',
      categoryName: 'Wash & Fold',
      name: 'Express Wash & Iron',
      slug: 'express-wash-iron',
      shortDescription: 'Same-day 24h wash, steam iron, and folded delivery',
      estimatedDuration: '24 Hours',
      teamSize: '1 Specialist',
      badgeLabel: 'Best Value',
      isHighlighted: false,
      status: 'published',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isArchiveConfirmOpen, setIsArchiveConfirmOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<AdminPackageItem | null>(null);

  // Features Drawer State
  const [isFeaturesModalOpen, setIsFeaturesModalOpen] = useState(false);
  const [packageFeatures, setPackageFeatures] = useState<AdminPackageFeature[]>([
    { id: 'f1', groupId: 'g1', groupName: 'Included', title: 'Deep Kitchen Degreasing & Scrubbing', displayOrder: 1 },
    { id: 'f2', groupId: 'g1', groupName: 'Included', title: 'Bathroom Floor & Tile Disinfection', displayOrder: 2 },
    { id: 'f3', groupId: 'g2', groupName: 'Excluded', title: 'Exterior High-Rise Window Washing', displayOrder: 1 },
    { id: 'f4', groupId: 'g3', groupName: 'Optional Add-ons', title: 'Balcony Pressure Wash (+₹350)', displayOrder: 1 },
  ]);

  // Form State
  const [formData, setFormData] = useState({
    serviceId: 'srv_house_cleaning',
    categoryId: 'cat_apartment',
    name: '',
    slug: '',
    shortDescription: '',
    fullDescription: '',
    estimatedDuration: '3 - 4 Hours',
    teamSize: '2 Cleaners',
    badgeLabel: 'Most Popular',
    isHighlighted: false,
    displayOrder: 1,
    status: 'draft' as 'published' | 'draft' | 'archived',
    isVisible: true,
  });

  const availableServices = [
    { id: 'srv_house_cleaning', name: 'House Cleaning' },
    { id: 'srv_laundry', name: 'Laundry & Dry Cleaning' },
    { id: 'srv_car_wash', name: 'Car Wash & Detailing' },
  ];

  const handleCreateNew = () => {
    setSelectedPackage(null);
    setFormData({
      serviceId: 'srv_house_cleaning',
      categoryId: 'cat_apartment',
      name: '',
      slug: '',
      shortDescription: '',
      fullDescription: '',
      estimatedDuration: '3 - 4 Hours',
      teamSize: '2 Cleaners',
      badgeLabel: 'Most Popular',
      isHighlighted: false,
      displayOrder: packages.length + 1,
      status: 'draft',
      isVisible: true,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (pkg: AdminPackageItem) => {
    setSelectedPackage(pkg);
    setFormData({
      serviceId: pkg.serviceId,
      categoryId: pkg.categoryId || '',
      name: pkg.name,
      slug: pkg.slug,
      shortDescription: pkg.shortDescription,
      fullDescription: pkg.shortDescription,
      estimatedDuration: pkg.estimatedDuration,
      teamSize: pkg.teamSize,
      badgeLabel: pkg.badgeLabel || 'Most Popular',
      isHighlighted: pkg.isHighlighted,
      displayOrder: pkg.displayOrder,
      status: pkg.status,
      isVisible: true,
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.slug) return;

    const parentService = availableServices.find((s) => s.id === formData.serviceId);
    const serviceName = parentService ? parentService.name : 'House Cleaning';

    if (selectedPackage) {
      setPackages(
        packages.map((p) =>
          p.id === selectedPackage.id
            ? {
                ...p,
                serviceId: formData.serviceId,
                serviceName,
                name: formData.name,
                slug: formData.slug,
                shortDescription: formData.shortDescription,
                estimatedDuration: formData.estimatedDuration,
                teamSize: formData.teamSize,
                badgeLabel: formData.badgeLabel,
                isHighlighted: formData.isHighlighted,
                status: formData.status,
                displayOrder: formData.displayOrder,
                updatedAt: new Date().toISOString().split('T')[0],
              }
            : p
        )
      );
    } else {
      const newPkg: AdminPackageItem = {
        id: `pkg_${Date.now()}`,
        serviceId: formData.serviceId,
        serviceName,
        name: formData.name,
        slug: formData.slug,
        shortDescription: formData.shortDescription,
        estimatedDuration: formData.estimatedDuration,
        teamSize: formData.teamSize,
        badgeLabel: formData.badgeLabel,
        isHighlighted: formData.isHighlighted,
        status: formData.status,
        displayOrder: formData.displayOrder,
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setPackages([...packages, newPkg]);
    }
    setIsModalOpen(false);
  };

  const handleArchiveConfirm = () => {
    if (selectedPackage) {
      setPackages(
        packages.map((p) => (p.id === selectedPackage.id ? { ...p, status: 'archived' as const } : p))
      );
    }
  };

  const filteredPackages = packages.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = serviceFilter ? p.serviceId === serviceFilter : true;
    const matchesStatus = statusFilter ? p.status === statusFilter : true;
    return matchesSearch && matchesService && matchesStatus;
  });

  const columns: Column<AdminPackageItem>[] = [
    {
      key: 'name',
      header: 'Package Name',
      render: (row: AdminPackageItem) => (
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 text-sm">{row.name}</span>
            {row.badgeLabel && (
              <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold text-sky-700 border border-sky-200">
                {row.badgeLabel}
              </span>
            )}
          </div>
          <div className="text-xs text-slate-500 font-medium mt-0.5">{row.shortDescription}</div>
        </div>
      ),
    },
    {
      key: 'serviceName',
      header: 'Service Scope',
      render: (row: AdminPackageItem) => (
        <span className="rounded-md bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {row.serviceName}
        </span>
      ),
    },
    {
      key: 'estimatedDuration',
      header: 'Duration & Team',
      render: (row: AdminPackageItem) => (
        <div className="text-xs font-medium text-slate-700 space-y-0.5">
          <div>⏱️ {row.estimatedDuration}</div>
          <div className="text-slate-500">👥 {row.teamSize}</div>
        </div>
      ),
    },
    {
      key: 'features',
      header: 'Features',
      render: (row: AdminPackageItem) => (
        <button
          onClick={() => {
            setSelectedPackage(row);
            setIsFeaturesModalOpen(true);
          }}
          className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 hover:bg-sky-100 transition shadow-2xs"
        >
          {packageFeatures.length} Features
        </button>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: AdminPackageItem) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row: AdminPackageItem) => (
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleEdit(row)}
            className="text-xs font-bold text-sky-600 hover:text-sky-800 transition"
          >
            Edit
          </button>
          <button
            onClick={() => {
              setSelectedPackage(row);
              setIsArchiveConfirmOpen(true);
            }}
            className="text-xs font-bold text-rose-600 hover:text-rose-800 transition"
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
        title="Enterprise Package Management Engine"
        subtitle="Configure sellable service packages, feature groups, inclusions, and presentation ribbons"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Services' }, { label: 'Packages' }]}
        primaryAction={{
          label: 'Create Package',
          onClick: handleCreateNew,
          icon: '📦',
        }}
      />

      {/* 2. Metric Cards Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <MetricCard title="Total Packages" value={packages.length} change="CONFIGURED" changeType="positive" />
        <MetricCard
          title="Published Packages"
          value={packages.filter((p) => p.status === 'published').length}
          change="LIVE"
          changeType="positive"
        />
        <MetricCard title="Featured Packages" value={packages.filter((p) => p.isHighlighted).length} change="PROMOTED" changeType="neutral" />
        <MetricCard title="Engine Readiness" value="100%" change="FROZEN" changeType="positive" />
      </div>

      {/* 3. Package Configuration Health Readiness Component */}
      <div className="mb-6">
        <ServiceConfigHealth
          items={[
            { key: 'features', label: 'Feature Inclusions', status: 'configured', details: 'Feature groups mapped' },
            { key: 'attributes', label: 'Attribute Rules', status: 'configured', details: 'Value limits active' },
            { key: 'pricing', label: 'Pricing Matrix', status: 'configured', details: 'Base rates active V2026_Q3' },
            { key: 'availability', label: 'Availability Profile', status: 'configured', details: 'Slot profiles active' },
            { key: 'presentation', label: 'Presentation Ribbons', status: 'configured', details: 'Most Popular badge' },
          ]}
        />
      </div>

      {/* 4. Page Toolbar */}
      <PageToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search package name or slug..."
        filters={[
          {
            key: 'service',
            label: 'Service',
            options: availableServices.map((s) => ({ label: s.name, value: s.id })),
          },
          {
            key: 'status',
            label: 'Status',
            options: [
              { label: 'Published', value: 'published' },
              { label: 'Draft', value: 'draft' },
              { label: 'Archived', value: 'archived' },
            ],
          },
        ]}
        onFilterChange={(key: string, value: string) => {
          if (key === 'service') setServiceFilter(value);
          if (key === 'status') setStatusFilter(value);
        }}
        onRefresh={() => {
          setSearchQuery('');
          setServiceFilter('');
          setStatusFilter('');
        }}
        onExportPlaceholder={() => alert('Exporting Packages to CSV...')}
      />

      {/* 5. Data Table */}
      <AdminDataTable
        columns={columns}
        data={filteredPackages}
        searchPlaceholder="Filter package list..."
        emptyStateText="No package records found."
      />

      {/* Create / Edit Package Modal */}
      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedPackage ? 'Edit Package Offering' : 'Create New Package'}
        footer={
          <>
            <button
              onClick={() => setIsModalOpen(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition shadow-2xs"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-700 transition shadow-sm"
            >
              Save Package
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

          <FormField label="Package Name" required>
            <AdminInput
              value={formData.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                  slug: e.target.value.toLowerCase().replace(/\s+/g, '-'),
                })
              }
              placeholder="e.g. Standard Deep Clean"
            />
          </FormField>

          <FormField label="URL Slug" required helpText="Route identifier for booking wizard">
            <AdminInput
              value={formData.slug}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="standard-deep-clean"
            />
          </FormField>

          <FormField label="Short Description" required>
            <AdminInput
              value={formData.shortDescription}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Brief summary for package comparison card"
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Estimated Duration">
              <AdminInput
                value={formData.estimatedDuration}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, estimatedDuration: e.target.value })}
                placeholder="e.g. 3 - 4 Hours"
              />
            </FormField>

            <FormField label="Team Size">
              <AdminInput
                value={formData.teamSize}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, teamSize: e.target.value })}
                placeholder="e.g. 2 Cleaners"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Presentation Badge">
              <AdminSelect
                value={formData.badgeLabel}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, badgeLabel: e.target.value })}
              >
                <option value="Most Popular">⭐ Most Popular</option>
                <option value="Best Value">💰 Best Value</option>
                <option value="Premium">👑 Premium</option>
                <option value="Eco Friendly">🌿 Eco Friendly</option>
              </AdminSelect>
            </FormField>

            <FormField label="Status">
              <AdminSelect
                value={formData.status}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, status: e.target.value as any })}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </AdminSelect>
            </FormField>
          </div>

          <AdminSwitch
            checked={formData.isHighlighted}
            onChange={(checked: boolean) => setFormData({ ...formData, isHighlighted: checked })}
            label="Highlight Package (Featured Card Border)"
          />
        </div>
      </ModalDialog>

      {/* Package Features Manager Drawer Modal */}
      <ModalDialog
        isOpen={isFeaturesModalOpen}
        onClose={() => setIsFeaturesModalOpen(false)}
        title={`Feature Inclusions: ${selectedPackage?.name || ''}`}
        footer={
          <button
            onClick={() => setIsFeaturesModalOpen(false)}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400 transition"
          >
            Done
          </button>
        }
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <span className="text-xs font-bold uppercase text-zinc-400">Configured Feature Groups</span>
            <button
              onClick={() => {
                const newFeat: AdminPackageFeature = {
                  id: `f_${Date.now()}`,
                  groupId: 'g1',
                  groupName: 'Included',
                  title: 'New Feature Item',
                  displayOrder: packageFeatures.length + 1,
                };
                setPackageFeatures([...packageFeatures, newFeat]);
              }}
              className="rounded bg-zinc-800 px-2 py-1 text-[10px] font-bold text-zinc-200 hover:bg-zinc-700"
            >
              + Add Feature
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {packageFeatures.map((feat) => (
              <div key={feat.id} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-2.5">
                <div>
                  <div className="text-xs font-bold text-white">{feat.title}</div>
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-400">
                    {feat.groupName}
                  </span>
                </div>
                <span className="font-semibold text-xs text-zinc-500">#{feat.displayOrder}</span>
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
        title="Archive Package"
        message={`Are you sure you want to archive package "${selectedPackage?.name}"? It will no longer be bookable by customers.`}
        confirmLabel="Archive Package"
        variant="danger"
      />
    </div>
  );
};
