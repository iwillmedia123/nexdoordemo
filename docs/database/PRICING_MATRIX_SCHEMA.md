# 💰 Phase 2.3A — Pricing Matrix Foundation Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `pricing_matrix_versions`, `pricing_matrix_items`

---

## 📐 Pricing Matrix ER Diagram

```mermaid
erdiagram
    services ||--o{ pricing_matrix_items : "has base pricing rules"
    service_packages ||--o{ pricing_matrix_items : "has package pricing rules"
    pricing_matrix_versions ||--o{ pricing_matrix_items : "contains versioned prices"

    pricing_matrix_versions {
        uuid id PK
        varchar version_code UK
        varchar version_name
        text description
        timestamptz effective_from
        timestamptz effective_to
        varchar status
        integer priority
        boolean is_default
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    pricing_matrix_items {
        uuid id PK
        uuid pricing_version_id FK
        uuid service_id FK
        uuid package_id FK
        varchar pricing_code UK
        numeric base_price
        varchar currency_code
        integer priority
        integer min_quantity
        integer max_quantity
        jsonb metadata
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }
```

---

## 💡 Key Design & Versioning Invariants

### 1. Zero Price Overwrite Strategy
- Base prices are **NEVER OVERWRITTEN** in-place.
- Every price update creates a new `pricing_matrix_versions` record (e.g. `V2026_Q3_INR` $\rightarrow$ `V2026_Q4_INR`).
- Historical bookings retain a permanent reference to the exact `pricing_version_id` active at booking creation time.

### 2. Version Status Lifecycle
- `DRAFT`: Under administrative preparation.
- `SCHEDULED`: Scheduled to activate automatically at `effective_from`.
- `ACTIVE`: Active production version queried by `CalculatePricingEstimateUseCase`.
- `EXPIRED`: Automatically deactivated when `effective_to` is reached.
- `ARCHIVED`: Archived historical baseline.

### 3. Immutable Business Codes
- `version_code` (e.g. `V2026_Q3_INR`) and `pricing_code` (e.g. `PRICING_HC_PREM_2BHK`) are immutable, system-level identifiers.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_pricing_versions_active 
ON pricing_matrix_versions (status, effective_from, effective_to) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_pricing_items_lookup 
ON pricing_matrix_items (pricing_version_id, service_id, package_id) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_pricing_items_code 
ON pricing_matrix_items (pricing_code) 
WHERE deleted_at IS NULL;
```
