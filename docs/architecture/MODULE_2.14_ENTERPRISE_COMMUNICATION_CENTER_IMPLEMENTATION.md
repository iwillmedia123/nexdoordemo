# Module 2.14 Architecture Report — Enterprise Communication Center

## 🏛️ Executive Summary

The **Module 2.14 Enterprise Communication Center** has been implemented for the **NEXDOOR Cleaning Solutions** platform as the **Single Source of Truth & Single Communication Orchestration Engine** for all customer, staff, and administrator notifications across WhatsApp, Email, SMS, Push, Webhooks, and Internal Admin alerts.

---

## 🔒 Enterprise Architecture Lock Compliance

All 13 previously frozen modules and core infrastructure remain 100% compliant:
- **Application Composition & Router**: Preserved `AppRouter.tsx` structure.
- **CQRS Lite Pattern**: Clear separation of Application Service (`CommunicationApplicationService.ts` for write operations) and Query Service (`CommunicationQueryService.ts` for read operations).
- **Repository Pattern**: Encapsulated state management across 5 repositories (`CommunicationRepository.ts`, `NotificationRepository.ts`, `TemplateRepository.ts`, `DeliveryRepository.ts`, `PreferenceRepository.ts`).
- **No Direct Provider Access**: Modules NEVER communicate directly with email/SMS/WhatsApp providers; all communications flow strictly via `PlatformEventBus` ➔ `NotificationDispatcher` ➔ `CommunicationQueue` ➔ `ProviderRegistry`.

---

## 🚀 Key Modules & Engines Generated

### 1. Domain Types, DTOs & Validation Contracts
- **`src/types/communication.types.ts`**: Defines domain models (`NotificationTemplate`, `CommunicationMessage`, `RecipientPreference`, `ChannelProviderConfig`, `CommunicationHealthMetrics`).
- **`src/dto/communication.dto.ts`**: DTO contracts for notification dispatch, template creation, recipient channel preferences, and provider health.
- **`src/validators/communication.validator.ts`**: Server-side validators enforcing dispatch payload and template rules.
- **`src/constants/communication.constants.ts`**: Default multi-channel template baseline for 16 platform business events, default channel provider drivers, and event list.

### 2. Communication Orchestration Engines
- **`src/services/application/PlatformEventBus.ts`**: Centralized event bus decoupling business modules from notification processing.
- **`src/services/application/NotificationDispatcher.ts`**: Core listener & dispatcher orchestrating template lookup, recipient preference checks, variable interpolation, and queue placement.
- **`src/services/application/TemplateEngine.ts`**: Variable interpolation engine replacing `{{variable}}` placeholders in subject/body patterns.
- **`src/services/application/CommunicationQueue.ts`**: Priority delivery queue manager with worker execution.
- **`src/services/application/RetryPolicyEngine.ts`**: Exponential backoff calculator scheduling retry attempts.
- **`src/services/application/ProviderRegistry.ts`**: Vendor-agnostic provider driver abstraction registry.
- **`src/services/application/ProviderHealthMonitor.ts`**: Real-time health tracker inspecting driver statuses (`HEALTHY`, `DEGRADED`, `OFFLINE`).
- **`src/services/application/DeliveryAnalyticsEngine.ts`**: Delivery success rate, average latency, and queue analytics engine.
- **`src/services/application/CommunicationApplicationService.ts`**: Master write coordinator.
- **`src/services/query/CommunicationQueryService.ts`**: CQRS read service.

### 3. Presentation Hooks (`src/hooks/communication/`)
- `useCommunication.ts`, `useTemplates.ts`, `useDeliveries.ts`, `useChannels.ts`, `usePreferences.ts`.

### 4. Admin UI Communication Workspace (`src/pages/communication/`)
- `CommunicationCenterPage.tsx`: Tabbed command center container.
- **7 Component Views**: `CommunicationDashboard.tsx`, `NotificationTemplates.tsx`, `DeliveryQueue.tsx`, `DeliveryHistory.tsx`, `ChannelManagement.tsx`, `TemplatePreview.tsx`, `CommunicationHealth.tsx`.

### 5. Automated Unit Test Suite
- `src/tests/CommunicationCenter.test.ts`: Automated test suite verifying event bus emission, template rendering/dispatch, channel preference opt-out blocking, provider driver retrieval, exponential backoff calculation, and analytics computation.

---

## 📊 Communication Event Matrix

| Business Event | Default Channel | Template Name | Bound Variables |
|---|---|---|---|
| `BOOKING_CREATED` | WhatsApp | Booking Placed Notification | `guest_name`, `booking_ref`, `service_name`, `total_amount` |
| `BOOKING_CONFIRMED` | Email | Booking Confirmation Email | `guest_name`, `booking_ref`, `service_name`, `service_date`, `time_slot`, `deposit_paid` |
| `TEAM_ASSIGNED` | SMS | Team Assignment SMS Alert | `team_name`, `booking_ref`, `tracking_url` |
| `SECURITY_ALERT` | Internal Admin | High Priority Security Event Notification | `alert_type`, `user_email`, `ip_address`, `result` |

---

## 🏆 Quality Gates Verification

- ✅ **TypeScript Strict**: `npm run build` passed with **0 errors** (2,494 modules transformed).
- ✅ **Oxlint**: `npx oxlint src/` passed with **0 errors**.
- ✅ **Unit Tests**: `runCommunicationCenterTests()` passed **6/6 tests**.
