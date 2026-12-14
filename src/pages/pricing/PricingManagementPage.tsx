import React, { useState } from 'react';
import { usePricing } from '../../hooks/pricing/usePricing';
import type { Coupon } from '../../types/pricing.types';
import type { ColumnDef } from '../../components/datatable/datatable.types';
import { AdminDataTable } from '../../components/datatable/AdminDataTable';
import { ModalDialog } from '../../components/dialog/ModalDialog';
import { StatusBadge } from '../../components/composites/StatusBadge';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';
import { AppInput } from '../../components/primitives/AppInput';
import { AppSelect } from '../../components/primitives/AppSelect';
import { useNavigate } from 'react-router-dom';

export const PricingManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const { coupons, isLoading, error, fetchPricingData, createCoupon } = usePricing();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [formData, setFormData] = useState({
    code: '',
    discountType: 'PERCENTAGE' as 'PERCENTAGE' | 'FLAT',
    discountValue: 10,
    minBookingValue: 1500,
    maxDiscountAmount: 500,
    validFrom: '2026-01-01T00:00:00Z',
    validUntil: '2026-12-31T23:59:59Z',
  });

  const handleCreate = async () => {
    try {
      await createCoupon(formData);
      setIsCreateOpen(false);
      setFormData({
        code: '',
        discountType: 'PERCENTAGE',
        discountValue: 10,
        minBookingValue: 1500,
        maxDiscountAmount: 500,
        validFrom: '2026-01-01T00:00:00Z',
        validUntil: '2026-12-31T23:59:59Z',
      });
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Create coupon failed');
    }
  };

  const columns: ColumnDef<Coupon>[] = [
    {
      id: 'code',
      header: 'Coupon Code',
      accessorKey: 'code',
      cell: (row) => <span className="font-mono text-cyan-400 font-bold">{row.code}</span>,
    },
    {
      id: 'discount',
      header: 'Discount Value',
      accessorKey: 'discountValue',
      cell: (row) => (
        <span className="font-bold text-emerald-400">
          {row.discountType === 'PERCENTAGE' ? `${row.discountValue}% OFF` : `₹${row.discountValue} FLAT OFF`}
        </span>
      ),
    },
    {
      id: 'minBookingValue',
      header: 'Min Booking Value',
      accessorKey: 'minBookingValue',
      cell: (row) => <span className="font-mono text-zinc-300">₹{row.minBookingValue.toLocaleString()}</span>,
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
            <h1 className="text-xl font-bold text-white tracking-wide">Enterprise Pricing Engine</h1>
            <HealthIndicator status="Healthy" label="Pricing Engine Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Configure coupons, discount rules, GST tax rates, and test live pricing simulator pipelines.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <AppButton variant="secondary" onClick={() => navigate('/admin/pricing-simulator')}>
            🧮 Launch Pricing Simulator
          </AppButton>
          <AppButton variant="primary" onClick={() => setIsCreateOpen(true)}>
            ➕ Create Coupon Code
          </AppButton>
        </div>
      </div>

      {/* Main Coupon DataTable */}
      <AdminDataTable<Coupon>
        data={coupons}
        columns={columns}
        keyExtractor={(item) => item.id}
        isLoading={isLoading}
        error={error}
        onRefresh={fetchPricingData}
      />

      {/* Create Coupon Modal */}
      <ModalDialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Create Promotional Coupon Code"
        subtitle="Configure discount percentage, flat cuts, and minimum booking thresholds"
        footer={
          <>
            <AppButton variant="secondary" size="sm" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </AppButton>
            <AppButton variant="primary" size="sm" onClick={handleCreate}>
              Save Coupon
            </AppButton>
          </>
        }
      >
        <div className="space-y-3.5">
          <AppInput
            label="Coupon Code (Uppercase Alphanumeric)"
            placeholder="e.g. FESTIVE500"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
          />
          <AppSelect
            label="Discount Mode"
            value={formData.discountType}
            onChange={(e) =>
              setFormData({ ...formData, discountType: e.target.value as 'PERCENTAGE' | 'FLAT' })
            }
            options={[
              { label: 'Percentage (%) Cut', value: 'PERCENTAGE' },
              { label: 'Flat Cash (₹) Cut', value: 'FLAT' },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <AppInput
              label="Discount Value"
              type="number"
              value={formData.discountValue}
              onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
            />
            <AppInput
              label="Min. Booking Subtotal (₹)"
              type="number"
              value={formData.minBookingValue}
              onChange={(e) => setFormData({ ...formData, minBookingValue: Number(e.target.value) })}
            />
          </div>
        </div>
      </ModalDialog>
    </div>
  );
};
