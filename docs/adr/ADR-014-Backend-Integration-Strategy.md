# ADR-014: Supabase & Edge Cloud Integration Strategy

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Define Phase 2 backend integration strategy via Supabase (PostgreSQL, Auth, Storage, Edge Functions). `SupabaseServiceRepository`, `SupabaseBookingRepository`, and `SupabaseAuthProvider` will be created in `src/infrastructure/repositories/supabase/` and registered via `RepositoryRegistry.ts`.

## 💡 Context
Phase 2 requires live database persistence, user auth, and file uploads while strictly preserving the approved React UI/UX.

## 🚀 Rationale & Advantages
- Guaranteed zero UI changes when Supabase repositories are activated.
- Row Level Security (RLS) policies align 1-to-1 with `CustomerEntity` & `BookingEntity`.
