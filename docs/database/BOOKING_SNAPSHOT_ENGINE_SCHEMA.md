# 📸 Phase 2.4C — Booking Transaction Snapshot Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `booking_services`, `booking_service_attributes`, `booking_transaction_snapshots`

---

## 📐 Booking Transaction Snapshot Engine ER Diagram

```mermaid
erdiagram
    bookings ||--o{ booking_services : "contains selected services"
    booking_services ||--o{ booking_service_attributes : "captures attribute selections"
    bookings ||--o{ booking_transaction_snapshots : "stores immutable JSON snapshots"
    services ||--o{ booking_services : "references catalog service"
    service_categories ||--o{ booking_services : "references category variation"
    service_packages ||--o{ booking_services : "references package tier"

    booking_services {
        uuid id PK
        uuid booking_id FK
        uuid service_id FK
        uuid category_id FK
        uuid package_id FK
        integer quantity
        text service_notes
        integer display_order
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    booking_service_attributes {
        uuid id PK
        uuid booking_service_id FK
        uuid attribute_id FK
        uuid selected_value_id FK
        varchar display_label
        text stored_value
        timestamptz created_at
        timestamptz updated_at
    }

    booking_transaction_snapshots {
        uuid id PK
        uuid booking_id FK
        varchar snapshot_type
        integer snapshot_version
        jsonb snapshot_json
        timestamptz created_at
        varchar created_by
    }
```

---

## 💡 Key Snapshot Invariants & Hybrid Storage Strategy

### 1. Relational vs Immutable Snapshot Hybrid Model
- **Structured Relational Tables (`booking_services`, `booking_service_attributes`)**:
  - Store normalized references (`booking_id`, `service_id`, `category_id`, `package_id`, `attribute_id`) for fast SQL reporting, admin filtering, and JOIN queries.
- **Immutable JSON Snapshots (`booking_transaction_snapshots`)**:
  - Store frozen, unalterable JSON payloads (`SERVICE`, `PACKAGE`, `FEATURES`, `PRICING`, `PROMOTION`, `CALCULATION`).
  - Guarantees that future catalog edits, price matrix updates, or feature additions **NEVER MODIFY** historical booking records.

### 2. Snapshot Types (`snapshot_type`)
- `SERVICE`: Frozen service title, category variation, and scope notes.
- `PACKAGE`: Frozen package inclusions, minimum/maximum duration, and team size.
- `FEATURES`: Frozen feature list and inclusion badges (`INCLUDED`, `EXCLUDED`, `ADDON`).
- `PRICING`: Frozen base rate, unit breakdown, and tax calculation.
- `PROMOTION`: Frozen applied promo codes, campaign rules, and discount caps.
- `CALCULATION`: Frozen net subtotal, advance deposit paid, and remaining balance due.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_booking_services_booking 
ON booking_services (booking_id, display_order);

CREATE INDEX idx_booking_service_attrs_bs 
ON booking_service_attributes (booking_service_id);

CREATE INDEX idx_booking_tx_snapshots_lookup 
ON booking_transaction_snapshots (booking_id, snapshot_type);
```
