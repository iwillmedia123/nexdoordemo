# 🏢 Phase 2.5E — Enterprise Operations Center Documentation (OPS-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (Operational Control Workspace)
- **Primary Objective**: Provide an enterprise Operations Center interface for dispatchers and administrators to manage daily booking queues (`bookings`), team assignments, balance payment collections (`booking_payments`), and timeline history (`booking_status_history`).

---

## 🏛️ 1. Operations Center Workspace Component Diagram

```mermaid
graph TD
    UI["OperationsCenterPage (React)"] --> Layout["AdminLayout"]

    subgraph OperationsSuite ["Operational Modules"]
        KPIs["MetricCard Grid (Jobs, Dispatched, Unassigned, Balance Due)"]
        Queue["AdminDataTable (Booking Queue)"]
        Workspace["Booking Workspace Drawer (Full Detail & Snapshot)"]
        AssignModal["Team Assignment Dialog"]
        PaymentModal["Payment Collection Dialog (Cash, UPI, Card)"]
        CancelModal["ConfirmationDialog (Cancel Job)"]

        KPIs --> Queue --> Workspace --> AssignModal --> PaymentModal --> CancelModal
    end

    subgraph OrderLifecycle ["Order Lifecycle Engine Layer"]
        StatusHistory[("booking_status_history")]
        PaymentsLog[("booking_payments")]
        NotesLog[("booking_notes")]

        Workspace --> StatusHistory
        PaymentModal --> PaymentsLog
    end
```

---

## 🔄 2. Operational Dispatch & Payment Workflow

```mermaid
stateDiagram-v2
    [*] --> NEW: Guest Booking Confirmed (25% Deposit Paid)
    NEW --> ASSIGNED: Dispatcher Assigns Professional / Team
    ASSIGNED --> IN_PROGRESS: On-Site Work Commenced
    IN_PROGRESS --> AWAITING_BALANCE: Service Completed
    AWAITING_BALANCE --> COMPLETED: On-Site Balance Collected (UPI/Cash)
    NEW --> CANCELLED: Dispatcher / Guest Cancellation
```

---

## 🔒 3. Build & Verification Status

- **File Created**: [`src/pages/admin/OperationsCenterPage.tsx`](file:///d:/NexDoor/src/pages/admin/OperationsCenterPage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 4. Recommendations for Phase 2.5F (Guest Order Tracking Console)

1. **Phase 2.5F Target**: Implement Guest Order Tracking Console (`/track?token=TRK-W8P4L2ZM`) allowing guest customers to inspect job status without password authentication.
