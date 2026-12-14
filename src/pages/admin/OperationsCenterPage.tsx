import React, { useState } from 'react';
import {
  PageHeader,
  PageToolbar,
  MetricCard,
  AdminDataTable,
  StatusBadge,
  ModalDialog,
  ConfirmationDialog,
  FormField,
  AdminInput,
  AdminSelect,
  type Column,
} from '../../components/admin';

export interface AdminBookingQueueItem {
  id: string;
  bookingNumber: string; // NXD-260806-XXXX
  trackingToken: string; // TRK-XXXXXXXX
  guestName: string;
  guestPhone: string;
  serviceName: string;
  packageName: string;
  scheduledDate: string;
  scheduledTimeSlot: string;
  grandTotal: number;
  advancePaid: number;
  balanceDue: number;
  paymentStatus: 'ADVANCE_PAID' | 'FULLY_PAID' | 'PENDING';
  assignedTeam: string;
  status: 'NEW' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export const OperationsCenterPage: React.FC = () => {
  const [bookings, setBookings] = useState<AdminBookingQueueItem[]>([
    {
      id: 'bkg_101',
      bookingNumber: 'NXD-260806-A72F',
      trackingToken: 'TRK-W8P4L2ZM',
      guestName: 'Rahul Sharma',
      guestPhone: '+91 9876543210',
      serviceName: 'House Cleaning',
      packageName: 'Standard Deep Clean',
      scheduledDate: '2026-08-06',
      scheduledTimeSlot: '10:00 AM - 12:00 PM',
      grandTotal: 2948.82,
      advancePaid: 737.21,
      balanceDue: 2211.61,
      paymentStatus: 'ADVANCE_PAID',
      assignedTeam: 'Cleaning Crew Alpha',
      status: 'IN_PROGRESS',
      createdAt: '2026-08-06 08:30',
    },
    {
      id: 'bkg_102',
      bookingNumber: 'NXD-260806-M8KQ',
      trackingToken: 'TRK-9X4L7P2K',
      guestName: 'Priya Patel',
      guestPhone: '+91 9812345678',
      serviceName: 'Laundry Services',
      packageName: 'Express Wash & Iron',
      scheduledDate: '2026-08-06',
      scheduledTimeSlot: '02:00 PM - 04:00 PM',
      grandTotal: 470.82,
      advancePaid: 117.71,
      balanceDue: 353.11,
      paymentStatus: 'ADVANCE_PAID',
      assignedTeam: 'Unassigned',
      status: 'NEW',
      createdAt: '2026-08-06 09:15',
    },
    {
      id: 'bkg_103',
      bookingNumber: 'NXD-260805-P4TX',
      trackingToken: 'TRK-3M8N2Q1L',
      guestName: 'Anish Kumar',
      guestPhone: '+91 9988776655',
      serviceName: 'Car Wash & Detailing',
      packageName: 'SUV Detailing',
      scheduledDate: '2026-08-05',
      scheduledTimeSlot: '11:00 AM - 01:00 PM',
      grandTotal: 1060.82,
      advancePaid: 1060.82,
      balanceDue: 0.0,
      paymentStatus: 'FULLY_PAID',
      assignedTeam: 'Detailing Team 1',
      status: 'COMPLETED',
      createdAt: '2026-08-05 10:00',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<AdminBookingQueueItem | null>(null);

  // Modals & Drawers State
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isCancelConfirmOpen, setIsCancelConfirmOpen] = useState(false);

  // Forms State
  const [assignedTeamInput, setAssignedTeamInput] = useState('Cleaning Crew Alpha');
  const [paymentForm, setPaymentForm] = useState({
    amount: 0,
    method: 'UPI' as 'Cash' | 'UPI' | 'Card' | 'Bank Transfer',
    reference: '',
  });

  const handleOpenWorkspace = (booking: AdminBookingQueueItem) => {
    setSelectedBooking(booking);
    setIsWorkspaceOpen(true);
  };

  const handleAssignTeam = () => {
    if (selectedBooking) {
      setBookings(
        bookings.map((b) =>
          b.id === selectedBooking.id
            ? { ...b, assignedTeam: assignedTeamInput, status: 'ASSIGNED' as const }
            : b
        )
      );
    }
    setIsAssignModalOpen(false);
  };

  const handleRecordPayment = () => {
    if (selectedBooking) {
      setBookings(
        bookings.map((b) =>
          b.id === selectedBooking.id
            ? {
                ...b,
                advancePaid: b.grandTotal,
                balanceDue: 0,
                paymentStatus: 'FULLY_PAID' as const,
              }
            : b
        )
      );
    }
    setIsPaymentModalOpen(false);
  };

  const handleCancelConfirm = () => {
    if (selectedBooking) {
      setBookings(
        bookings.map((b) => (b.id === selectedBooking.id ? { ...b, status: 'CANCELLED' as const } : b))
      );
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.bookingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.trackingToken.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter ? b.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  const columns: Column<AdminBookingQueueItem>[] = [
    {
      key: 'bookingNumber',
      header: 'Booking Ref & Token',
      render: (row: AdminBookingQueueItem) => (
        <div>
          <div className="font-bold text-cyan-400 font-mono text-xs">{row.bookingNumber}</div>
          <div className="text-[11px] text-zinc-500 font-mono">{row.trackingToken}</div>
        </div>
      ),
    },
    {
      key: 'guestName',
      header: 'Guest Customer',
      render: (row: AdminBookingQueueItem) => (
        <div>
          <div className="font-bold text-white text-xs">{row.guestName}</div>
          <div className="text-[11px] text-zinc-400">{row.guestPhone}</div>
        </div>
      ),
    },
    {
      key: 'serviceName',
      header: 'Service & Package',
      render: (row: AdminBookingQueueItem) => (
        <div>
          <div className="font-bold text-zinc-200 text-xs">{row.serviceName}</div>
          <div className="text-[11px] text-zinc-400">{row.packageName}</div>
        </div>
      ),
    },
    {
      key: 'scheduledDate',
      header: 'Schedule & Slot',
      render: (row: AdminBookingQueueItem) => (
        <div className="text-xs text-zinc-300">
          <div>📅 {row.scheduledDate}</div>
          <div className="text-[11px] text-zinc-400">⏱️ {row.scheduledTimeSlot}</div>
        </div>
      ),
    },
    {
      key: 'balanceDue',
      header: 'Financials',
      render: (row: AdminBookingQueueItem) => (
        <div className="text-xs text-zinc-300">
          <div>Total: <strong className="text-white">₹{row.grandTotal}</strong></div>
          {row.balanceDue > 0 ? (
            <div className="text-amber-400 font-semibold text-[11px]">Due: ₹{row.balanceDue}</div>
          ) : (
            <div className="text-emerald-400 font-semibold text-[11px]">Fully Paid</div>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row: AdminBookingQueueItem) => <StatusBadge status={row.status.toLowerCase()} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row: AdminBookingQueueItem) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleOpenWorkspace(row)}
            className="rounded px-2.5 py-1 text-xs font-semibold text-cyan-400 hover:bg-cyan-500/10 transition"
          >
            Workspace
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Page Header */}
      <PageHeader
        title="Enterprise Operations Center"
        subtitle="Operational hub for dispatchers, booking queues, team assignments, payment collection, and timeline history"
        breadcrumbs={[{ label: 'Admin' }, { label: 'Operations Center' }]}
      />

      {/* 2. Operational KPI Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <MetricCard title="Today's Jobs" value={bookings.length} change="OPERATIONAL" changeType="positive" />
        <MetricCard
          title="In Progress"
          value={bookings.filter((b) => b.status === 'IN_PROGRESS').length}
          change="DISPATCHED"
          changeType="positive"
        />
        <MetricCard
          title="Unassigned Queue"
          value={bookings.filter((b) => b.assignedTeam === 'Unassigned').length}
          change="ACTION REQ."
          changeType="neutral"
        />
        <MetricCard
          title="Balance Due Total"
          value={`₹${bookings.reduce((sum, b) => sum + b.balanceDue, 0).toFixed(0)}`}
          change="ON-SITE DUE"
          changeType="neutral"
        />
      </div>

      {/* 3. Page Toolbar */}
      <PageToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search booking ref, tracking token, or guest name..."
        filters={[
          {
            key: 'status',
            label: 'Queue Filter',
            options: [
              { label: 'New Bookings', value: 'NEW' },
              { label: 'In Progress', value: 'IN_PROGRESS' },
              { label: 'Completed', value: 'COMPLETED' },
              { label: 'Cancelled', value: 'CANCELLED' },
            ],
          },
        ]}
        onFilterChange={(_: string, value: string) => setStatusFilter(value)}
        onRefresh={() => setSearchQuery('')}
        onExportPlaceholder={() => alert('Exporting Operations Queue to CSV...')}
      />

      {/* 4. Booking Queue Data Table */}
      <AdminDataTable
        columns={columns}
        data={filteredBookings}
        searchPlaceholder="Filter queue..."
        emptyStateText="No operational bookings found."
      />

      {/* Booking Detail Workspace Modal Drawer */}
      <ModalDialog
        isOpen={isWorkspaceOpen}
        onClose={() => setIsWorkspaceOpen(false)}
        title={`Booking Workspace: ${selectedBooking?.bookingNumber || ''}`}
        footer={
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setPaymentForm({ amount: selectedBooking?.balanceDue || 0, method: 'UPI', reference: '' });
                setIsPaymentModalOpen(true);
              }}
              disabled={selectedBooking?.balanceDue === 0}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 disabled:opacity-40"
            >
              💵 Record Payment
            </button>
            <button
              onClick={() => setIsAssignModalOpen(true)}
              className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400"
            >
              👥 Assign Team
            </button>
            <button
              onClick={() => setIsCancelConfirmOpen(true)}
              className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-400 hover:bg-rose-500/20"
            >
              Cancel Job
            </button>
          </div>
        }
      >
        {selectedBooking && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
              <div>
                <span className="text-zinc-500 uppercase font-semibold text-[10px]">Booking Reference</span>
                <div className="font-bold font-mono text-cyan-400 text-sm">{selectedBooking.bookingNumber}</div>
              </div>
              <div>
                <span className="text-zinc-500 uppercase font-semibold text-[10px]">Guest Tracking Token</span>
                <div className="font-bold font-mono text-zinc-200">{selectedBooking.trackingToken}</div>
              </div>
              <div>
                <span className="text-zinc-500 uppercase font-semibold text-[10px]">Guest Name & Contact</span>
                <div className="font-bold text-white">{selectedBooking.guestName} ({selectedBooking.guestPhone})</div>
              </div>
              <div>
                <span className="text-zinc-500 uppercase font-semibold text-[10px]">Assigned Dispatch Team</span>
                <div className="font-bold text-amber-400">{selectedBooking.assignedTeam}</div>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 space-y-2">
              <div className="text-[11px] font-bold uppercase text-zinc-400">Financial Ledger Snapshot</div>
              <div className="flex justify-between text-zinc-300">
                <span>Grand Total Amount:</span>
                <strong className="text-white">₹{selectedBooking.grandTotal}</strong>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Advance Deposit Paid:</span>
                <strong>- ₹{selectedBooking.advancePaid}</strong>
              </div>
              <div className="flex justify-between border-t border-zinc-800 pt-2 text-amber-400 font-bold">
                <span>Remaining Balance Due (On-Site):</span>
                <span>₹{selectedBooking.balanceDue}</span>
              </div>
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Team Assignment Modal */}
      <ModalDialog
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        title="Assign Operational Team"
        footer={
          <button
            onClick={handleAssignTeam}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400"
          >
            Confirm Assignment
          </button>
        }
      >
        <FormField label="Select Team / Professional">
          <AdminSelect
            value={assignedTeamInput}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setAssignedTeamInput(e.target.value)}
          >
            <option value="Cleaning Crew Alpha">Cleaning Crew Alpha (2 Members)</option>
            <option value="Sanitation Team Bravo">Sanitation Team Bravo (3 Members)</option>
            <option value="Detailing Specialist 1">Detailing Specialist 1</option>
          </AdminSelect>
        </FormField>
      </ModalDialog>

      {/* Record Payment Modal */}
      <ModalDialog
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Record On-Site Balance Payment"
        footer={
          <button
            onClick={handleRecordPayment}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950"
          >
            Record ₹{selectedBooking?.balanceDue} Payment
          </button>
        }
      >
        <div className="space-y-3">
          <FormField label="Payment Method">
            <AdminSelect
              value={paymentForm.method}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setPaymentForm({ ...paymentForm, method: e.target.value as any })
              }
            >
              <option value="UPI">UPI Digital Payment</option>
              <option value="Cash">Cash Handover</option>
              <option value="Card">Card POS Terminal</option>
              <option value="Bank Transfer">Direct Bank Transfer</option>
            </AdminSelect>
          </FormField>

          <FormField label="Transaction / Reference ID">
            <AdminInput
              value={paymentForm.reference}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPaymentForm({ ...paymentForm, reference: e.target.value })
              }
              placeholder="e.g. UPI/1029384756"
            />
          </FormField>
        </div>
      </ModalDialog>

      {/* Cancel Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isCancelConfirmOpen}
        onClose={() => setIsCancelConfirmOpen(false)}
        onConfirm={handleCancelConfirm}
        title="Cancel Operational Booking"
        message={`Are you sure you want to cancel booking "${selectedBooking?.bookingNumber}"?`}
        confirmLabel="Cancel Booking"
        variant="danger"
      />
    </div>
  );
};
