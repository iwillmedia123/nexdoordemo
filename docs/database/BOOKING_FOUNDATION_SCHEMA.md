# 📅 Phase 2.4B — Booking Foundation Database Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `customers`, `bookings`

---

## 📐 Booking Foundation ER Diagram

```mermaid
erdiagram
    customers ||--o{ bookings : "places guest bookings"

    customers {
        uuid id PK
        varchar customer_code UK
        varchar full_name
        varchar phone UK
        varchar email
        jsonb default_address
        varchar status
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    bookings {
        uuid id PK
        varchar booking_number UK
        varchar tracking_token UK
        uuid customer_id FK
        date preferred_service_date
        varchar preferred_time_slot
        varchar booking_status
        numeric advance_amount
        varchar advance_payment_status
        jsonb promotion_summary
        numeric estimated_total_amount
        numeric estimated_balance_amount
        uuid scheduling_reference_id
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }
```

---

## 💡 Key Business Strategy & Code Invariants

### 1. Guest Customer Identification & `customer_code`
- Customers book as Guests without prior registration, password, or OTP login.
- When a mobile number (`phone`) is provided during checkout:
  - If `phone` exists in `customers`, the existing profile is reused.
  - If `phone` is new, a guest customer record is created automatically with a human-readable `customer_code` (e.g. `CUST-000001`).

### 2. Auto-Confirmation & Booking Number (`NXD-YYYYMMDD-XXXXXX`)
- Bookings automatically transition to `CONFIRMED` upon successful advance payment.
- Every booking generates a non-repeating `booking_number` (e.g., `NXD-20260806-000128`) and a 32-character `tracking_token`.

### 3. Scheduling Engine Compatibility
- `scheduling_reference_id` acts as a forward-compatible foreign key slot for Phase 2.4C Scheduling Engine integration.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_customers_phone_active 
ON customers (phone) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_customers_code 
ON customers (customer_code) 
WHERE deleted_at IS NULL;

CREATE INDEX idx_bookings_number 
ON bookings (booking_number) 
WHERE deleted_at IS NULL;

CREATE INDEX idx_bookings_tracking_token 
ON bookings (tracking_token) 
WHERE deleted_at IS NULL;

CREATE INDEX idx_bookings_customer_date 
ON bookings (customer_id, preferred_service_date DESC) 
WHERE deleted_at IS NULL;

CREATE INDEX idx_bookings_status 
ON bookings (booking_status, preferred_service_date) 
WHERE deleted_at IS NULL AND is_active = TRUE;
```
