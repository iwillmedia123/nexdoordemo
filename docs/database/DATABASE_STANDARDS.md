# 🗄️ NEXDOOR Enterprise Database Standards

- **Target Engine**: PostgreSQL 15+ (Supabase Managed PostgreSQL)
- **Primary Objective**: Provide an ultra-scalable, multi-service, multi-city database foundation strictly aligned with Domain Entities (`BaseEntity`).

---

## 🏛️ Standard Audit Columns (`BaseEntity` Mapping)

Every table in the NEXDOOR database must include the following 8 standard audit columns:

```sql
id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
deleted_at  TIMESTAMPTZ DEFAULT NULL,
created_by  VARCHAR(255) NOT NULL DEFAULT 'system',
updated_by  VARCHAR(255) NOT NULL DEFAULT 'system',
version     INTEGER NOT NULL DEFAULT 1,
is_active   BOOLEAN NOT NULL DEFAULT TRUE
```

| Column Name | Data Type | Nullable | Default | Description | Domain Entity Alignment |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `id` | `UUID` | ❌ No | `gen_random_uuid()` | Universally Unique Identifier | `BaseEntity.id` |
| `created_at` | `TIMESTAMPTZ` | ❌ No | `NOW()` | ISO UTC timestamp of creation | `BaseEntity.createdAt` |
| `updated_at` | `TIMESTAMPTZ` | ❌ No | `NOW()` | ISO UTC timestamp of last update | `BaseEntity.updatedAt` |
| `deleted_at` | `TIMESTAMPTZ` | ✅ Yes | `NULL` | Soft deletion timestamp | `BaseEntity.deletedAt` |
| `created_by` | `VARCHAR(255)` | ❌ No | `'system'` | User ID / Auth ID creator | `BaseEntity.createdBy` |
| `updated_by` | `VARCHAR(255)` | ❌ No | `'system'` | User ID / Auth ID modifier | `BaseEntity.updatedBy` |
| `version` | `INTEGER` | ❌ No | `1` | Optimistic locking counter | `BaseEntity.version` |
| `is_active` | `BOOLEAN` | ❌ No | `TRUE` | Soft active indicator flag | `BaseEntity.isActive` |

---

## 🧩 Required PostgreSQL Extensions

Only enable essential, enterprise-vetted PostgreSQL extensions:

```sql
-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enable Trigonometric / Fuzzy Full-Text Search
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "unaccent";
```

### Extension Rationale
1. **`pgcrypto` / `uuid-ossp`**: Native v4 UUID generation for primary keys (`gen_random_uuid()`).
2. **`pg_trgm`**: Trigram index support for fast fuzzy catalog search (`searchServices`).
3. **`unaccent`**: Case-insensitive and accent-insensitive text search filtering.

---

## 🔒 Soft Delete Standard

- Hard `DELETE FROM` statements are **STRICTLY PROHIBITED** on transactional tables.
- Soft deletion updates `deleted_at = NOW()` and `is_active = FALSE`.
- Every read query or view must include `WHERE deleted_at IS NULL AND is_active = TRUE`.
