# 📑 Phase 2.2A — Service Catalog Foundation Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `services`, `service_categories`

---

## 📐 Service Catalog Entity Relationship (ER) Diagram

```mermaid
erdiagram
    services ||--o{ service_categories : "has variation categories"

    services {
        uuid id PK
        varchar name
        varchar slug UK
        text description
        text short_description
        integer display_order
        varchar icon
        text banner_image
        text thumbnail
        boolean is_featured
        boolean is_active
        varchar seo_title
        text seo_description
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
        varchar created_by
        varchar updated_by
        integer version
    }

    service_categories {
        uuid id PK
        uuid service_id FK
        varchar name
        varchar slug
        text description
        integer display_order
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
        varchar created_by
        varchar updated_by
        integer version
    }
```

---

## 📊 Table Relationship & Column Summary

### 1. `services` Table
The `services` table represents high-level service offerings (e.g. *House Cleaning*, *Laundry*, *Car Wash*, *Upholstery Cleaning*).

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY` | Unique identifier generated via `gen_random_uuid()`. |
| `name` | `VARCHAR(255)` | `NOT NULL` | Display title (e.g., "Full House Deep Cleaning"). |
| `slug` | `VARCHAR(255)` | `UNIQUE NOT NULL` | URL slug (e.g., "house-cleaning"). |
| `description` | `TEXT` | `NOT NULL DEFAULT ''` | Full detailed markdown description. |
| `short_description` | `TEXT` | `NOT NULL DEFAULT ''` | Brief summary card text. |
| `display_order` | `INTEGER` | `NOT NULL DEFAULT 0` | Catalog sorting order. |
| `icon` | `VARCHAR(255)` | `NOT NULL DEFAULT ''` | Lucide icon identifier. |
| `banner_image` | `TEXT` | `NOT NULL DEFAULT ''` | Hero banner asset URL. |
| `thumbnail` | `TEXT` | `NOT NULL DEFAULT ''` | Card thumbnail image URL. |
| `is_featured` | `BOOLEAN` | `NOT NULL DEFAULT FALSE`| Landing page featured flag. |
| `is_active` | `BOOLEAN` | `NOT NULL DEFAULT TRUE` | Active visibility state. |
| `seo_title` | `VARCHAR(255)` | `NOT NULL DEFAULT ''` | Meta title tag. |
| `seo_description` | `TEXT` | `NOT NULL DEFAULT ''` | Meta description tag. |

### 2. `service_categories` Table
The `service_categories` table models selectable size/type variations under a service (e.g. *1 BHK*, *2 BHK*, *Villa* for House Cleaning; *Hatchback*, *SUV* for Car Wash; *1 KG*, *5 KG* for Laundry).

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PRIMARY KEY` | Unique category identifier. |
| `service_id` | `UUID` | `FK (services.id)` | Parent service reference. |
| `name` | `VARCHAR(255)` | `NOT NULL` | Variation name (e.g., "2 BHK Apartment"). |
| `slug` | `VARCHAR(255)` | `NOT NULL` | Variation slug (e.g., "2-bhk"). |
| `description` | `TEXT` | `NOT NULL DEFAULT ''` | Scope overview description. |
| `display_order` | `INTEGER` | `NOT NULL DEFAULT 0` | UI tab sorting position. |
| `is_active` | `BOOLEAN` | `NOT NULL DEFAULT TRUE` | Visibility state. |

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_services_slug_active 
ON services (slug) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_services_featured 
ON services (is_featured, display_order) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_service_categories_service_id 
ON service_categories (service_id, display_order) 
WHERE deleted_at IS NULL AND is_active = TRUE;
```

---

## 💡 Why Pricing & Attributes Are Excluded

In strict adherence to Domain-Driven Design (DDD) and Clean Architecture:
1. **Separation of Concerns**: Core service definitions do not change when pricing rules or promotional discounts fluctuate.
2. **Multi-City Pricing Support**: Pricing varies across geographic service areas and package types. Hardcoding `price` in `services` would break multi-city capability.
3. **Configuration-Driven Engine**: Attributes (e.g., *number of rooms*, *vehicle type*, *wash method*) and Pricing Matrix will be implemented in Phase 2.2B in `service_attributes`, `service_attribute_values`, and `service_pricing`.
