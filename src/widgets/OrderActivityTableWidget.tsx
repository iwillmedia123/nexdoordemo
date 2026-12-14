import React, { useState } from 'react';
import { useOrderLifecycle } from '../hooks/orders/useOrderLifecycle';
import { AdminDataTable, type Column } from '../components/admin/AdminDataTable';
import { StatusBadge } from '../components/admin/StatusBadge';
import { RowActionMenu } from '../components/datatable/RowActionMenu';
import { useNotification } from '../providers/NotificationProvider';
import { DrawerPanel } from '../components/drawer/DrawerPanel';

export const OrderActivityTableWidget: React.FC = () => {
  const { orders, isLoading, error, fetchOrders } = useOrderLifecycle();
  const { addToast } = useNotification();
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const columns: Column<any>[] = [
    {
      key: 'orderId',
      header: 'Order ID',
      render: (row) => (
        <span className="font-mono font-bold text-slate-900 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-xs">
          {row.orderId}
        </span>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center">
            {row.customerName.charAt(0)}
          </div>
          <span className="font-medium text-slate-800">{row.customerName}</span>
        </div>
      ),
    },
    {
      key: 'serviceName',
      header: 'Service',
      render: (row) => (
        <span className="font-medium text-slate-700 bg-slate-50 border border-slate-200/80 px-2 py-0.5 rounded text-[11px]">
          {row.serviceName}
        </span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Date & Time',
      render: (row) => (
        <span className="text-slate-500 text-xs">
          {new Date(row.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      ),
    },
    {
      key: 'currentStatus',
      header: 'Status',
      render: (row) => <StatusBadge status={row.currentStatus} size="xs" />,
    },
    {
      key: 'totalAmount',
      header: 'Amount',
      align: 'right',
      render: (row) => (
        <span className="font-bold text-slate-900 font-mono">
          ₹{row.totalAmount?.toLocaleString()}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Action',
      align: 'right',
      render: (row) => (
        <RowActionMenu
          row={row}
          onView={(r) => setSelectedOrder(r)}
          onEdit={(r) =>
            addToast({
              type: 'info',
              title: 'Order Edit Requested',
              description: `Opening edit workflow for order ${r.orderId}`,
            })
          }
        />
      ),
    },
  ];

  const formattedData = orders.map((o) => ({
    ...o,
    id: o.orderId,
  }));

  return (
    <div className="space-y-3">
      <AdminDataTable
        columns={columns}
        data={formattedData}
        loading={isLoading}
        error={error}
        searchPlaceholder="Filter order activity by ID, customer, or service..."
        emptyStateText="No recent order activity found."
        onRefresh={fetchOrders}
        onRowClick={(row) => setSelectedOrder(row)}
      />

      {/* Order Details Drawer */}
      <DrawerPanel
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order ${selectedOrder?.orderId}`}
        subtitle={`Customer: ${selectedOrder?.customerName}`}
        mode="view"
      >
        {selectedOrder && (
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Tracking ID:</span>
                <span className="font-bold font-mono text-slate-900">{selectedOrder.trackingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Service Name:</span>
                <span className="font-bold text-slate-900">{selectedOrder.serviceName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Current Status:</span>
                <StatusBadge status={selectedOrder.currentStatus} size="xs" />
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Total Amount:</span>
                <span className="font-bold font-mono text-slate-900">₹{selectedOrder.totalAmount?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Deposit Paid:</span>
                <span className="font-semibold text-emerald-700">₹{selectedOrder.depositPaid?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Balance Due:</span>
                <span className="font-semibold text-amber-700">₹{selectedOrder.balanceDue?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </DrawerPanel>
    </div>
  );
};
