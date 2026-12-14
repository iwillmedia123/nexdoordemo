# ⚡ NEXDOOR Database Indexing Guide

## 🎯 Enterprise Indexing Philosophy

1. **Covering High-Frequency Read Queries**: Every query executed by Application Service Contracts must be supported by an index.
2. **Partial Index Optimization**: Index only active records (`WHERE deleted_at IS NULL AND is_active = TRUE`) to keep index sizes small and within Supabase Free Tier RAM limits.
3. **Trigram Full-Text Search**: Use `gin` trigram indexes for instant catalog search.

---

## 🔍 Planned Index Patterns (Phase 2 Roadmap)

### 1. Partial Active Indexes
```sql
-- Fast active service lookups
CREATE INDEX idx_services_slug_active 
ON services (slug) 
WHERE deleted_at IS NULL AND is_active = TRUE;

-- Fast active customer lookup by phone
CREATE INDEX idx_customers_phone_active 
ON customers (phone) 
WHERE deleted_at IS NULL AND is_active = TRUE;
```

### 2. Composite Query Indexes
```sql
-- Fast customer booking history
CREATE INDEX idx_bookings_customer_created 
ON bookings (customer_id, created_at DESC) 
WHERE deleted_at IS NULL;
```

### 3. Trigram Search Index
```sql
-- Trigram catalog search for SearchServicesUseCase
CREATE INDEX idx_trgm_services_name 
ON services USING gin (name gin_trgm_ops) 
WHERE deleted_at IS NULL AND is_active = TRUE;
```
