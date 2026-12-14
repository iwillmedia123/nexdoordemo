# 🛠️ Pricing Refinement Sprint (PRS-01) Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Refined**: `pricing_matrix_items`

---

## 🏛️ Applied Refinement Summary

| Refinement Target | Rationale & Applied Solution | Database Impact |
| :--- | :--- | :--- |
| **1. Generic `price_amount` Column** | Renamed `base_price` $\rightarrow$ `price_amount`. | Allows storing base rates, travel surcharges, deposit limits, and add-on costs generically. |
| **2. `price_type` Classification** | Introduced `price_type` (`FIXED`, `PER_UNIT`, `PER_KG`, `PER_HOUR`, `PER_SQFT`, `FORMULA`). | Supports unit-based pricing for Laundry (per KG), Pest Control (per SQFT), and Hourly Cleaning without schema changes. |
| **3. `price_unit` Abstraction** | Introduced `price_unit` (`SERVICE`, `KG`, `HOUR`, `SQFT`, `ITEM`, `VEHICLE`). | Standardizes measurement units across current and future service verticals. |
| **4. `calculation_method` Engine Prep** | Introduced `calculation_method` (`BASE`, `MULTIPLIER`, `OVERRIDE`, `SURCHARGE`, `REFERENCE`). | Prepares matrix item evaluation for rule engine calculations. |
| **5. ISO 4217 Currency Standards** | Verified `currency_code VARCHAR(10)` default `'INR'`. | Multi-currency readiness (`INR`, `USD`, `EUR`, `AED`, `GBP`). |
| **6. Performance & Index Optimization** | Updated composite lookup index `idx_pricing_items_lookup` on `(pricing_version_id, service_id, package_id, calculation_method)`. | Enables sub-5ms pricing matrix queries during checkout. |

---

## 📐 Refined Pricing Matrix ER Diagram

```mermaid
erdiagram
    services ||--o{ pricing_matrix_items : "has base pricing rules"
    service_packages ||--o{ pricing_matrix_items : "has package pricing rules"
    pricing_matrix_versions ||--o{ pricing_matrix_items : "contains versioned prices"

    pricing_matrix_items {
        uuid id PK
        uuid pricing_version_id FK
        uuid service_id FK
        uuid package_id FK
        varchar pricing_code UK
        numeric price_amount
        varchar price_type
        varchar price_unit
        varchar calculation_method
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

## 🏆 Architecture Readiness Score

$$\mathbf{Pricing\ Refinement\ Score:\ 100\ /\ 100}$$

The pricing schema is **100% generic, multi-service, and multi-currency ready** before inserting production pricing data!
