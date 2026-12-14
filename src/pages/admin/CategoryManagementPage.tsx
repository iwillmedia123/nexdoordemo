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

export interface AdminCategoryItem {
  id: string;
  parentServiceId: string;
  parentServiceName: string;
  name: string;
  slug: string;
  shortDescription: string;
  status: 'published' | 'draft' | 'archived';
  displayOrder: number;
  updatedAt: string;
}

export const CategoryManagementPage: React.FC = () => {
  const [categories, setCategories] = useState<AdminCategoryItem[]>([
    {
      id: 'cat_apartment',
      parentServiceId: 'srv_house_cleaning',
      parentServiceName: 'House Cleaning',
      name: 'Apartment Cleaning',
      slug: 'apartment-cleaning',
      shortDescription: 'Full apartment deep sanitization',
      status: 'published',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
    {
      id: 'cat_villa',
      parentServiceId: 'srv_house_cleaning',
      parentServiceName: 'House Cleaning',
      name: 'Villa Cleaning',
      slug: 'villa-cleaning',
      shortDescription: 'Multi-story villa & estate deep cleaning',
      status: 'published',
      displayOrder: 2,
      updatedAt: '2026-08-06',
    },
    {
      id: 'cat_wash_fold',
      parentServiceId: 'srv_laundry',
      parentServiceName: 'Laundry & Dry Cleaning',
      name: 'Wash & Fold',
      slug: 'wash-and-fold',
      shortDescription: 'Daily clothing wash, dry, and neat fold',
      status: 'published',
      displayOrder: 1,
      updatedAt: '2026-08-06',
    },
    {
      id: 'cat_suv_wash',
      parentServiceId: 'srv_car_wash',
      parentServiceName: 'Car Wash & Detailing',
      name: 'SUV Detailing',
      slug: 'suv-detailing',
      shortDescription: 'Full exterior foam wash & interior foam detail for SUVs',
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
  const [selectedCategory, setSelectedCategory] = useState<AdminCategoryItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    parentServiceId: 'srv_house_cleaning',
    name: '',
    slug: '',
    shortDescription: '',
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
    setSelectedCategory(null);
    setFormData({
      parentServiceId: 'srv_house_cleaning',
      name: '',
      slug: '',
      shortDescription: '',
      displayOrder: categories.length + 1,
      status: 'draft',
      isVisible: true,
    });
    setIsModalOpen(true);
  };

  const handleEdit = (category: AdminCategoryItem) => {
    setSelectedCategory(category);
    setFormData({
      parentServiceId: category.parentServiceId,
      name: category.name,
      slug: category.slug,
      shortDescription: category.shortDescription,
      displayOrder: category.displayOrder,
      status: category.status,
      isVisible: true,
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.slug) return;

    const parentService = availableServices.find((s) => s.id === formData.parentServiceId);
    const parentServiceName = parentService ? parentService.name : 'House Cleaning';

    if (selectedCategory) {
      setCategories(
        categories.map((c) =>
          c.id === selectedCategory.id
            ? {
                ...c,
                parentServiceId: formData.parentServiceId,
                parentServiceName,
                name: formData.name,
                slug: formData.slug,
                shortDescription: formData.shortDescription,
                status: formData.status,
                displayOrder: formData.displayOrder,
                updatedAt: new Date().toISOString().split('T')[0],
              }
            : c
        )
      );
    } else {
      const newCategory: AdminCategoryItem = {
        id: `cat_${Date.now()}`,
        parentServiceId: formData.parentServiceId,
        parentServiceName,
        name: formData.name,
        slug: formData.slug,
        shortDescription: formData.shortDescription,
        status: formData.status,
        displayOrder: formData.displayOrder,
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setCategories([...categories, newCategory]);
    }
    setIsModalOpen(false);
  };

  const handleArchiveConfirm = () => {
    if (selectedCategory) {
      setCategories(
        categories.map((c) => (c.id === selectedCategory.id ? { ...c, status: 'archived' as const } : c))
      );
    }
  };

  const filteredCategories = categories.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.slug.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesService = serviceFilter ? c.parentServiceId === serviceFilter : true;
    const matchesStatus = statusFilter ? c.status === statusFilter : true;
    return matchesSearch && matchesService && matchesStatus;
  });

  const columns: Column<AdminCategoryItem>[] = [
    {
      key: 'name',
      header: 'Category Name',
      render: (row: AdminCategoryItem) => (
        <div>
          <div className="font-bold text-white text-sm">{row.name}</div>
          <div className="text-xs text-zinc-400">{row.shortDescription}</div>
        </div>
      ),
    },
    {
      key: 'parentServiceName',
      header: 'Parent Service',
      render: (row: AdminCategoryItem) => (
        <span className="rounded-md bg-zinc-800 px-2 py-1 text-xs font-semibold text-zinc-300">
          {row.parentServiceName}
        </span>
      ),
    },
    {
      key: 'slug',
      header: 'Slug',
      render: (row: AdminCategoryItem) => <span className="font-mono text-xs text-cyan-400">/{row.slug}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: AdminCategoryItem) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'displayOrder',
      header: 'Order',
      render: (row: AdminCategoryItem) => <span className="font-semibold text-zinc-300">#{row.displayOrder}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row: AdminCategoryItem) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleEdit(row)}
            className="rounded px-2 py-1 text-xs font-semibold text-cyan-400 hover:bg-cyan-500/10 transition"
          >
            Edit
          </button>
          <button
            onClick={() => {
              setSelectedCategory(row);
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
        title="Enterprise Category Management"
        subtitle="Manage service categories, parent service associations, and category configuration readiness"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Services' }, { label: 'Categories' }]}
        primaryAction={{
          label: 'Create Category',
          onClick: handleCreateNew,
          icon: '📁',
        }}
      />

      {/* 2. Metric Cards Grid */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <MetricCard title="Total Categories" value={categories.length} change="ACTIVE" changeType="positive" />
        <MetricCard
          title="Published Categories"
          value={categories.filter((c) => c.status === 'published').length}
          change="LIVE"
          changeType="positive"
        />
        <MetricCard title="Parent Services" value={availableServices.length} change="CATALOG" changeType="neutral" />
        <MetricCard title="Category Readiness" value="100%" change="FROZEN" changeType="positive" />
      </div>

      {/* 3. Category Configuration Health Readiness Placeholder */}
      <div className="mb-6">
        <ServiceConfigHealth
          items={[
            { key: 'attributes', label: 'Attribute Readiness', status: 'configured', details: 'All categories assigned' },
            { key: 'packages', label: 'Package Readiness', status: 'configured', details: 'Standard/Premium mapped' },
            { key: 'pricing', label: 'Pricing Matrix', status: 'configured', details: 'Matrix V2026_Q3 active' },
            { key: 'availability', label: 'Availability Profile', status: 'configured', details: 'Slot profiles active' },
          ]}
        />
      </div>

      {/* 4. Page Toolbar */}
      <PageToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search category name or slug..."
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
        onExportPlaceholder={() => alert('Exporting Categories to CSV...')}
      />

      {/* 5. Data Table */}
      <AdminDataTable
        columns={columns}
        data={filteredCategories}
        searchPlaceholder="Filter category list..."
        emptyStateText="No category records found."
      />

      {/* Create / Edit Category Modal */}
      <ModalDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedCategory ? 'Edit Category' : 'Create New Category'}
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
              Save Category
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Parent Service" required>
            <AdminSelect
              value={formData.parentServiceId}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setFormData({ ...formData, parentServiceId: e.target.value })
              }
            >
              {availableServices.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </AdminSelect>
          </FormField>

          <FormField label="Category Name" required>
            <AdminInput
              value={formData.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                  slug: e.target.value.toLowerCase().replace(/\s+/g, '-'),
                })
              }
              placeholder="e.g. Apartment Cleaning"
            />
          </FormField>

          <FormField label="URL Slug" required helpText="Route identifier under service scope">
            <AdminInput
              value={formData.slug}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="apartment-cleaning"
            />
          </FormField>

          <FormField label="Short Description" required>
            <AdminInput
              value={formData.shortDescription}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, shortDescription: e.target.value })}
              placeholder="Brief summary for category selection"
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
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

            <FormField label="Display Order">
              <AdminInput
                type="number"
                value={formData.displayOrder}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, displayOrder: parseInt(e.target.value) || 1 })}
              />
            </FormField>
          </div>

          <AdminSwitch
            checked={formData.isVisible}
            onChange={(checked: boolean) => setFormData({ ...formData, isVisible: checked })}
            label="Visible in Customer Booking Wizard"
          />
        </div>
      </ModalDialog>

      {/* Archive Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isArchiveConfirmOpen}
        onClose={() => setIsArchiveConfirmOpen(false)}
        onConfirm={handleArchiveConfirm}
        title="Archive Category"
        message={`Are you sure you want to archive category "${selectedCategory?.name}"? It will be removed from customer booking selection.`}
        confirmLabel="Archive Category"
        variant="danger"
      />
    </div>
  );
};
