# ⏰ Phase 2.4D — Availability Management Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `availability_profiles`, `time_slots`, `blocked_dates`, `blocked_time_slots`, `slot_capacity`

---

## 📐 Availability Management Engine ER Diagram

```mermaid
erdiagram
    services ||--o{ availability_profiles : "configured via"
    services ||--o{ slot_capacity : "capacity per service"
    time_slots ||--o{ slot_capacity : "capacity per slot"
    time_slots ||--o{ blocked_time_slots : "blocked slot template"
    services ||--o{ blocked_time_slots : "blocked for service"

    availability_profiles {
        uuid id PK
        uuid service_id FK
        varchar profile_code UK
        varchar profile_name
        jsonb working_days
        time working_hours_start
        time working_hours_end
        integer slot_duration_minutes
        integer buffer_before_minutes
        integer buffer_after_minutes
        integer max_advance_days
        varchar holiday_behavior
        varchar status
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    time_slots {
        uuid id PK
        varchar slot_code UK
        varchar display_name
        time start_time
        time end_time
        integer duration_minutes
        integer display_order
        varchar status
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    blocked_dates {
        uuid id PK
        date blocked_date UK
        varchar reason
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    blocked_time_slots {
        uuid id PK
        date blocked_date
        uuid slot_id FK
        uuid service_id FK
        varchar reason
        varchar block_type
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    slot_capacity {
        uuid id PK
        uuid service_id FK
        uuid slot_id FK
        integer max_capacity
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }
```

---

## 💡 Key Architectural Invariants & Dynamic Slot Generation

### 1. Dynamic Slot Generation Strategy (Zero Permanent Storage)
- **Time Slots as Reusable Templates (`time_slots`)**:
  - `time_slots` stores abstract slot templates (`SLOT_0810`, `SLOT_1012`, `SLOT_1416`).
  - Slots are **NEVER** pre-generated or written permanently to database tables for future dates.
  - The backend `AvailabilityEngine.canAcceptBooking(request)` generates active slot availability dynamically at runtime by combining `availability_profiles` + `time_slots` - `blocked_dates` - `blocked_time_slots` - active bookings.

### 2. Free-Tier Optimization Strategy
- **Minimal Writes**: Booking validation queries `bookings` table via indexed `(preferred_service_date, preferred_time_slot)` count lookups.
- **Upstash Redis Compatibility**: Read-through cache stores calculated availability for 5 minutes; invalidates upon new booking insertion.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_avail_profiles_service 
ON availability_profiles (service_id, status) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_time_slots_order 
ON time_slots (display_order) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_blocked_dates_date 
ON blocked_dates (blocked_date) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_blocked_time_slots_lookup 
ON blocked_time_slots (blocked_date, slot_id, service_id) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_slot_capacity_lookup 
ON slot_capacity (service_id, slot_id) 
WHERE deleted_at IS NULL AND is_active = TRUE;
```
