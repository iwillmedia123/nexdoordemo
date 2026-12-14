# ⚙️ Phase 2.2B — Service Attribute Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `services`, `service_categories`, `service_attributes`, `service_attribute_values`

---

## 📐 Service Attribute Engine ER Diagram

```mermaid
erdiagram
    services ||--o{ service_attributes : "defines dynamic attributes"
    service_attributes ||--o{ service_attribute_values : "has discrete selectable options"

    services {
        uuid id PK
        varchar name
        varchar slug UK
    }

    service_attributes {
        uuid id PK
        uuid service_id FK
        varchar attribute_code UK
        varchar name
        varchar slug
        text description
        varchar input_type
        integer display_order
        varchar placeholder
        text help_text
        boolean is_required
        boolean is_visible
        boolean is_searchable
        boolean is_filterable
        text default_value
        jsonb validation_rules
        boolean system_defined
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    service_attribute_values {
        uuid id PK
        uuid attribute_id FK
        varchar value_code UK
        varchar label
        text stored_value
        varchar slug
        integer display_order
        boolean is_default
        jsonb metadata
        boolean system_defined
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }
```

---

## 💡 Metadata & Code Stability Strategy

### 1. Immutable `attribute_code` vs Changeable `name`
- `attribute_code` (e.g., `HOME_SIZE`, `WEIGHT`, `VEHICLE_TYPE`, `CLEANING_DATE`) is an immutable, system-level identifier.
- Business rules and pricing calculators query `attribute_code`, **never `name`**.
- Display names can be updated freely by admins without breaking backend pricing engines or booking calculations.

### 2. Immutable `value_code` vs Changeable `label`
- `value_code` (e.g., `BHK_1`, `BHK_2`, `SUV`, `SEDAN`, `EXPRESS`) remains stable across schema updates.
- Labels (e.g., "1 BHK (Apartment)") can be re-labeled or localized without breaking stored user choices.

### 3. Supported Input Types
- `SELECT`: Single dropdown option.
- `RADIO`: Radio button set.
- `CHECKBOX`: Single boolean checkbox.
- `MULTISELECT`: Multi-selection pill selector.
- `NUMBER`: Stepper / counter input.
- `TEXT` / `TEXTAREA`: Custom text entry.
- `DATE` / `TIME`: Date picker & time slot picker.
- `BOOLEAN`: Toggle switch.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_service_attributes_service 
ON service_attributes (service_id, display_order) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_service_attributes_code 
ON service_attributes (service_id, attribute_code) 
WHERE deleted_at IS NULL;

CREATE INDEX idx_service_attribute_values_attr 
ON service_attribute_values (attribute_id, display_order) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_service_attribute_values_code 
ON service_attribute_values (attribute_id, value_code) 
WHERE deleted_at IS NULL;
```
