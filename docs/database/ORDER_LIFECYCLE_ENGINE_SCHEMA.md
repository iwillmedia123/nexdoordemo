# 📜 Phase 2.4E — Order Lifecycle Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `booking_status_history`, `booking_payments`, `booking_notes`

---

## 📐 Order Lifecycle Engine ER Diagram

```mermaid
erdiagram
    bookings ||--o{ booking_status_history : "logs immutable status transitions"
    bookings ||--o{ booking_payments : "logs advance & balance payments"
    bookings ||--o{ booking_notes : "records operational notes"

    booking_status_history {
        uuid id PK
        uuid booking_id FK
        varchar previous_status
        varchar new_status
        varchar changed_by
        varchar changed_source
        text remarks
        timestamptz created_at
    }

    booking_payments {
        uuid id PK
        uuid booking_id FK
        varchar payment_type
        numeric amount
        varchar payment_status
        varchar payment_method
        varchar collected_by
        varchar reference_number
        timestamptz collected_at
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    booking_notes {
        uuid id PK
        uuid booking_id FK
        varchar note_type
        varchar created_by
        text note
        varchar visibility
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }
```

---

## 💡 Key Operational Invariants & Audit Strategy

### 1. Immutable Audit Trail (`booking_status_history`)
- Every status transition creates an immutable row recording `previous_status`, `new_status`, `changed_by`, and `changed_source` (`SYSTEM`, `ADMIN`, `CUSTOMER`, `PAYMENT_GATEWAY`).
- History rows are **NEVER UPDATED OR DELETED**, serving as an audit trail for dispute resolution.

### 2. Multi-Payment Receipt Log (`booking_payments`)
- Supports splitting payments between online advance deposits (`ADVANCE`) and remaining balance collections (`BALANCE`, `CASH`, `UPI`, `GPAY`, `PHONEPE`).
- Tracks collector identity (`collected_by`) and optional transaction reference numbers.

### 3. Operational Notes & Visibility Control (`booking_notes`)
- Supports categorizing notes by type (`INTERNAL`, `CUSTOMER`, `OPERATIONAL`) and controlling visibility (`INTERNAL` vs `CUSTOMER_VISIBLE`).

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_booking_status_hist_booking 
ON booking_status_history (booking_id, created_at DESC);

CREATE INDEX idx_booking_payments_booking 
ON booking_payments (booking_id, collected_at DESC);

CREATE INDEX idx_booking_notes_booking 
ON booking_notes (booking_id, visibility, created_at DESC);
```
