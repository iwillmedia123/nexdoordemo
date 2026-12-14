# 🧊 NEXDOOR Architecture Freeze Document

- **Architecture Version**: `v1.0.0-FROZEN`
- **Architecture Status**: `ACCEPTED & FROZEN`
- **Current Architecture Readiness**: `100 / 100`
- **Effective Date**: 2026-08-05
- **Scope**: Phase 1 Clean Architecture, Domain Layer, DTOs, Mappers, Contracts, Local Adapters, Use Cases, and Composition Root.

---

## 🔒 Frozen Layers

The following architectural layers are **FORMALLY FROZEN**:
1. **Domain Layer (`src/domain/`)**: Entities, Value Objects, Repository Contracts, Provider Contracts.
2. **Application Layer (`src/application/`)**: DTOs, Mappers, Application Service Contracts, Use Cases.
3. **Infrastructure Abstractions (`src/infrastructure/di/`)**: Dependency Registries & Provider Registration.
4. **Composition Root (`src/app/bootstrap/`)**: Single-point startup wiring (`ApplicationBootstrap`).
5. **Presentation UI Layer (`src/features/`, `src/pages/`, `src/components/`)**: Approved UI/UX, layouts, styling, animations, and routing.

---

## ✅ Allowed Changes (Phase 2 & Beyond)

1. Creating concrete Supabase Repositories in `src/infrastructure/repositories/supabase/`.
2. Creating concrete Supabase Auth & Storage Providers in `src/infrastructure/providers/supabase/`.
3. Connecting Upstash Redis inside `UpstashCacheProvider`.
4. Connecting Razorpay SDK inside `RazorpayPaymentProvider`.
5. Wiring React state hooks (`useServices`, `useBookingWizard`) to invoke Application Use Cases.

---

## 🛑 Forbidden Changes

1. **NO UI/UX Changes**: Do not modify styling, animations, layouts, or component structures.
2. **NO Upward Layer Import Violations**: Domain Layer must never import from Application Layer or Infrastructure Layer.
3. **NO Bypass of Use Cases**: UI components must never query repositories or databases directly.
4. **NO Service Locator Patterns**: Do not reintroduce global mutable state locators.

---

## 📜 Extension Governance Rules

- Any proposed architectural modification to a frozen layer requires a new Architecture Decision Record (e.g. `ADR-016-*.md`) approved by the Chief Software Architect.
