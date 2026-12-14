# 🚀 Phase 2 Implementation Plan — Backend & Database Integration

- **Target Backend**: Supabase (PostgreSQL + PostGIS + Supabase Auth + Supabase Storage)
- **Target Cache**: Upstash Redis
- **Target Payment**: Razorpay API
- **Target Notifications**: Resend (Email) + Twilio / WhatsApp Business API

---

## 📅 Sequential Implementation Roadmap

### Phase 2.1 — Database Migration & Schema Setup
- Create PostgreSQL tables in Supabase (`services`, `categories`, `attributes`, `attribute_values`, `packages`, `bookings`, `customers`, `employees`, `payments`, `coupons`).
- Configure Row Level Security (RLS) policies for customer data isolation.

### Phase 2.2 — Supabase Repositories (`src/infrastructure/repositories/supabase/`)
- Implement `SupabaseServiceRepository` implementing `IServiceRepository`.
- Implement `SupabaseBookingRepository` implementing `IBookingRepository`.
- Implement `SupabaseCustomerRepository` implementing `ICustomerRepository`.

### Phase 2.3 — Authentication & Authorization (`src/infrastructure/providers/supabase/`)
- Implement `SupabaseAuthProvider` implementing `IAuthProvider`.
- Connect phone OTP & email magic link sign-in flows.

### Phase 2.4 — Storage & Media (`src/infrastructure/providers/supabase/`)
- Implement `SupabaseStorageProvider` implementing `IStorageProvider`.
- Configure public & private bucket policies for transformation gallery images.

### Phase 2.5 — Redis Caching (`src/infrastructure/providers/redis/`)
- Implement `UpstashCacheProvider` implementing `ICacheProvider`.
- Enable read-through caching for high-read catalog queries.

### Phase 2.6 — Payment Gateway Integration (`src/infrastructure/providers/razorpay/`)
- Implement `RazorpayPaymentProvider` implementing `IPaymentProvider`.
- Wire Razorpay Checkout modal & webhook signature verification.

### Phase 2.7 — Custom React Hooks & Presentation Wiring
- Create `useServices`, `useBookingWizard`, `usePricingCalculator` in `src/shared/hooks/`.
- Wire approved React components to Application Use Cases with zero visual changes.
