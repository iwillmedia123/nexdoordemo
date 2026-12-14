# Module 2.12 Architecture Report — Enterprise Platform Configuration Engine

## 🏛️ Executive Summary

The **Module 2.12 Enterprise Platform Configuration Engine** has been implemented for the **NEXDOOR Cleaning Solutions** platform as the **Single Source of Truth** for all business rules, pricing settings, availability parameters, booking constraints, feature flags, notification templates, regional/branding settings, system preferences, configuration versioning, and draft-publish workflows.

---

## 🔒 Enterprise Architecture Lock Compliance

All 11 previously frozen modules and core infrastructure remain 100% compliant:
- **Application Composition & Router**: Preserved `AppRouter.tsx` structure.
- **CQRS Lite Pattern**: Clear separation of Application Service (`ConfigurationApplicationService.ts` for writes) and Query Service (`ConfigurationQueryService.ts` for reads).
- **Repository Pattern**: `ConfigurationRepository.ts` encapsulates all state, draft sessions, historical versions, and audit logs.
- **No Direct Supabase UI Imports**: 0 direct database calls in pages/components.

---

## 🚀 Key Modules Generated

### 1. Domain Types & Contracts
- **`src/types/configuration.types.ts`**: Defines domain models (`BusinessProfileConfig`, `BookingConfig`, `AvailabilityConfig`, `PricingConfig`, `NotificationTemplate`, `FeatureFlagsConfig`, `RegionalConfig`, `BrandingConfig`, `SystemPreferencesConfig`, `HolidayCalendarEntry`, `WorkingHoursSetting`), version history snapshots (`ConfigVersion`), audit log entries (`AuditTrailEntry`), and validation error contracts (`CrossDomainValidationError`).
- **`src/dto/configuration.dto.ts`**: Input DTO contracts for updates, draft actions, and rollbacks.
- **`src/validators/configuration.validator.ts`**: Field-level validation functions and server-side cross-domain dependency rule engine (`validateCrossDomainDependencies`).
- **`src/constants/configuration.constants.ts`**: Initial default platform state baseline (`DEFAULT_PLATFORM_CONFIG`) and domain metadata registry (`CONFIGURATION_DOMAINS`).

### 2. Data Layer, Cache & CQRS Services
- **`src/repositories/ConfigurationRepository.ts`**: Singleton repository managing current published configuration, draft edits, version history snapshots, and audit log history.
- **`src/services/application/ConfigurationCache.ts`**: In-memory cache manager implementing 5-minute TTL, invalidation triggers, and optimistic updates.
- **`src/services/application/ConfigurationApplicationService.ts`**: Application service handling write operations, DTO validations, cross-domain dependency rule checks, draft ➔ validate ➔ publish lifecycle, and rollback operations.
- **`src/services/query/ConfigurationQueryService.ts`**: CQRS Query Service providing cached read access for Pricing Engine, Availability Engine, Booking Wizard, Order Lifecycle, Operations Center, Executive Dashboard, and Communication Center.

### 3. Custom Presentation Hooks (`src/hooks/configuration/`)
- `useConfiguration.ts`: Top-level hook for configuration state, validation errors, version history, publishing, and rollback actions.
- `useBusinessProfile.ts`, `useBookingConfiguration.ts`, `useAvailabilityConfiguration.ts`, `usePricingConfiguration.ts`, `useFeatureFlags.ts`.

### 4. Admin UI Workspace (`src/pages/configuration/`)
- `PlatformConfigurationPage.tsx`: Top-level tabbed settings dashboard with search filtering, pending draft warning banner, cross-domain error toasts, publish reason prompt, and version history modal with one-click rollback.
- 11 Domain Setting Components: `BusinessProfileSettings.tsx`, `BookingConfiguration.tsx`, `AvailabilityConfiguration.tsx`, `PricingConfiguration.tsx`, `NotificationTemplates.tsx`, `FeatureFlags.tsx`, `RegionalSettings.tsx`, `BrandingSettings.tsx`, `SystemPreferences.tsx`, `HolidayCalendar.tsx`, `WorkingHoursSettings.tsx`.

### 5. Automated Unit Test Suite
- `src/tests/PlatformConfiguration.test.ts`: Test suite verifying repository initialization, query service domain reads, draft state preservation, cross-domain rule validation, publish version promotion (`v1` ➔ `v2`), and rollback history operations (`v1` restoration).

---

## 📊 Configuration Consumption Matrix

| Consuming Engine / Module | Configuration Domains Consumed | Primary Query Method |
|---|---|---|
| **Pricing Engine** | Pricing, Tax, Deposit %, Coupons | `queryService.getPricingConfig()` |
| **Availability Engine** | Working Hours, Holidays, Capacity, Slot Buffer | `queryService.getAvailabilityConfig()` |
| **Booking Wizard** | Advance Window, Min Notice, Timeout, Slot Duration | `queryService.getBookingConfig()` |
| **Order Lifecycle** | Auto Confirmation, Cancellation Rules | `queryService.getBookingConfig()` |
| **Operations Center** | Working Hours, Team Assignment Flag, Capacity | `queryService.getWorkingHours()` |
| **Executive Dashboard** | Analytics Flag, Default Dashboard, Currency Symbol | `queryService.getFeatureFlags()` |
| **Communication Center** | WhatsApp, SMS & Email Templates | `queryService.getNotificationTemplates()` |

---

## ⚡ Cache Strategy & Performance

- **Cache TTL**: 5 minutes (300,000 ms) in-memory cache to eliminate redundant queries for Vercel Free & Supabase Free optimization.
- **Optimistic Updates**: Immediate local state feedback on form edits before publication.
- **Invalidation**: Automatic cache purging upon `publishConfiguration()` or `rollbackToVersion()`.

---

## 🏆 Quality Gates Verification

- ✅ **TypeScript Strict**: `npm run build` passed with **0 errors**.
- ✅ **Oxlint**: `npx oxlint src/` passed with **0 errors**.
- ✅ **Unit Tests**: `runPlatformConfigurationTests()` passed **6/6 tests**.
