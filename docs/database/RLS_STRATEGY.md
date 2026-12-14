# 🛡️ NEXDOOR Row Level Security (RLS) Strategy

## 🔑 Access Level Definitions

Every table in Supabase will have Row Level Security (`ALTER TABLE <name> ENABLE ROW LEVEL SECURITY`) with policies enforcing 5 role levels:

1. **`anon` (Anonymous Visitor)**:
   - READ: Public catalog (`services`, `categories`, `gallery_images`, `faqs`, `blogs`, `service_areas`).
   - WRITE: None.
2. **`authenticated_customer` (Customer)**:
   - READ: Own customer profile, own bookings (`auth.uid() = customer_id`), own transactions.
   - WRITE: Create bookings, update own profile (`auth.uid() = customer_id`).
3. **`employee` (Service Partner)**:
   - READ: Assigned bookings (`assigned_employee_id = auth.uid()`).
   - WRITE: Update booking status (`IN_PROGRESS`, `COMPLETED`).
4. **`admin` (Branch Admin)**:
   - READ/WRITE: Management of branch bookings, schedules, customers.
5. **`super_admin` (Platform Owner)**:
   - READ/WRITE: Full system settings, pricing rules, global metrics.

---

## 📜 RLS Template Policies

```sql
-- Enable RLS
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Customer self-read policy
CREATE POLICY customer_read_own_bookings ON bookings
  FOR SELECT TO authenticated
  USING (auth.uid() = customer_id);

-- Public read policy for service catalog
CREATE POLICY public_read_active_services ON services
  FOR SELECT TO anon, authenticated
  USING (deleted_at IS NULL AND is_active = TRUE);
```
