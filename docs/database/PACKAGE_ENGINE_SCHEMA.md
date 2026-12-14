# 📦 Phase 2.2C — Package & Feature Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `services`, `service_categories`, `service_attributes`, `service_attribute_values`, `service_packages`, `package_feature_groups`, `package_features`, `package_attribute_rules`

---

## 📐 Package & Feature Engine ER Diagram

```mermaid
erdiagram
    services ||--o{ service_packages : "offers curated packages"
    services ||--o{ package_feature_groups : "defines feature categories"
    service_packages ||--o{ package_features : "contains features"
    package_feature_groups ||--o{ package_features : "groups features"
    service_packages ||--o{ package_attribute_rules : "constrains attribute values"
    service_attributes ||--o{ package_attribute_rules : "governs attribute choices"

    service_packages {
        uuid id PK
        uuid service_id FK
        varchar package_code UK
        varchar name
        varchar slug
        text short_description
        text description
        integer estimated_duration_min
        integer estimated_duration_max
        integer recommended_team_size
        integer display_order
        boolean is_recommended
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    package_feature_groups {
        uuid id PK
        uuid service_id FK
        varchar group_code UK
        varchar name
        text description
        integer display_order
        boolean is_active
    }

    package_features {
        uuid id PK
        uuid package_id FK
        uuid group_id FK
        varchar feature_code UK
        varchar name
        text description
        integer display_order
        varchar status
        jsonb metadata
        boolean is_active
    }

    package_attribute_rules {
        uuid id PK
        uuid package_id FK
        uuid attribute_id FK
        varchar rule_type
        uuid_array allowed_value_ids
        uuid default_value_id
        integer max_limit
        jsonb validation_rules
        boolean is_active
    }
```

---

## 💡 Key Design & Code Stability Invariants

### 1. `package_code` Immutability
- `package_code` (e.g., `STANDARD`, `PREMIUM`, `EXPRESS`, `DEEP_CLEAN`) is an immutable, system-level key.
- Pricing engines and UI selection flows query `package_code`, **never localized display names**.

### 2. `feature_code` Immutability
- `feature_code` (e.g., `FLOOR_SCRUB`, `MIRROR_POLISH`, `STEAM_IRON`, `OIL_DEGREASE`) remains stable across content updates.

### 3. Feature Status Strategy
Feature statuses are strictly constrained via check constraint `ck_package_features_status`:
- `INCLUDED`: Highlighted with a green check icon.
- `EXCLUDED`: Shown with a grey strike-through / cross icon.
- `OPTIONAL`: Shown with an optional badge.
- `ADDON`: Shown as a paid add-on item.
- `COMING_SOON`: Shown with a coming soon badge.

### 4. Attribute Rule Engine Strategy
`package_attribute_rules` bridges packages with the attribute engine, dictating which attribute values (e.g., *2 BHK*, *3 BHK*, *SUV*) are valid for a given package choice without duplicating attribute definitions.

---

## 💡 Why Pricing Is Intentionally Excluded

In strict adherence to Clean Architecture and DDD:
1. **Separation of Concerns**: Packages define **WHAT** inclusions a customer receives; Pricing matrices define **HOW MUCH** it costs in a given city or promo tier.
2. **Multi-City Pricing Matrix**: The same `PREMIUM` package may cost ₹2,999 in Mumbai and ₹2,499 in Pune. Storing price on `service_packages` would break multi-city capability.
3. **Phase 2.3 Pricing Engine**: Dynamic pricing matrices and deposit calculation rules will be implemented in Phase 2.3.
