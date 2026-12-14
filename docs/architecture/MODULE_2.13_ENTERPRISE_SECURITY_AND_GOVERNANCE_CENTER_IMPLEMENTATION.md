# Module 2.13 Architecture Report — Enterprise Security & Governance Center

## 🏛️ Executive Summary

The **Module 2.13 Enterprise Security & Governance Center** has been implemented for the **NEXDOOR Cleaning Solutions** platform as the **Single Source of Truth** for identity access governance, Role-Based Access Control (RBAC) with hierarchical inheritance, fine-grained permission matrix enforcement, centralized security policy engine, active session management, domain-categorized audit logging, API key management, webhook delivery registry, rate limits, and platform compliance.

---

## 🔒 Enterprise Architecture Lock Compliance

All 12 previously frozen modules and core infrastructure remain 100% compliant:
- **Application Composition & Router**: Preserved `AppRouter.tsx` structure.
- **CQRS Lite Pattern**: Clear separation of Application Service (`SecurityApplicationService.ts` for write operations) and Query Service (`SecurityQueryService.ts` for read operations).
- **Repository Pattern**: Encapsulated state management across 6 repositories (`SecurityRepository.ts`, `RoleRepository.ts`, `PermissionRepository.ts`, `AuditRepository.ts`, `ApiKeyRepository.ts`, `WebhookRepository.ts`).
- **No Business Logic in Presentation Layer**: UI components delegate all authorization decisions to `PermissionEngine`, `SecurityPolicyEngine`, and presentation hooks (`usePermission()`, `useRole()`, `useSecurityPolicy()`).

---

## 🚀 Key Modules & Engines Generated

### 1. Domain Types, DTOs & Validation Contracts
- **`src/types/security.types.ts`**: Defines domain models (`RoleDefinition`, `PermissionRule`, `PermissionMatrixMap`, `AuditLogEntry`, `UserSession`, `ApiKeyRecord`, `WebhookRecord`, `SecurityPolicyState`, `ComplianceCheckItem`).
- **`src/dto/security.dto.ts`**: DTO contracts for role creation, permission mutation, API key generation/revocation, webhook registration, and session termination.
- **`src/validators/security.validator.ts`**: Server-side validators enforcing role, API key, webhook URL, and policy inputs.
- **`src/constants/security.constants.ts`**: Default role baseline, 14-module permission matrix defaults, default security policy, and compliance check registry.

### 2. Security Engines & CQRS Services
- **`src/services/application/PermissionEngine.ts`**: RBAC evaluation engine supporting hierarchical role inheritance (`Super Admin` ➔ `Administrator` ➔ `Operations Manager` ➔ `Operations Executive` ➔ `Read Only`).
- **`src/services/application/SecurityPolicyEngine.ts`**: Centralized engine managing session timeouts, failed login lockout rules, rate limits, and MFA policies.
- **`src/services/application/AuditService.ts`**: Immutable audit logger recording events categorized across 11 security & business domains (`configuration`, `security`, `authentication`, `authorization`, `booking`, `pricing`, `availability`, `communication`, `api`, `webhook`, `system`).
- **`src/services/application/SessionManager.ts`**: Active session tracking, device footprint inspection, and force-logout manager.
- **`src/services/application/SecurityApplicationService.ts`**: Master write coordinator.
- **`src/services/query/SecurityQueryService.ts`**: CQRS read service.

### 3. Reusable UI Hooks (`src/hooks/security/`)
- `useSecurity.ts`, `useRoles.ts`, `usePermissions.ts`, `useAuditLogs.ts`, `useSessions.ts`, `useApiKeys.ts`.
- **`usePermission.ts`**: Reusable hook exposing `can(module, action)` for zero-permission-logic UI components.
- **`useSecurityPolicy.ts`**: Reusable hook exposing platform policy configuration.

### 4. Admin UI Workspace (`src/pages/security/`)
- `SecurityCenterPage.tsx`: Tabbed command center container.
- **8 Component Views**: `SecurityDashboard.tsx`, `RoleManagement.tsx`, `PermissionMatrix.tsx`, `AuditLogs.tsx`, `SessionManagement.tsx`, `ApiKeyManagement.tsx`, `WebhookManagement.tsx`, `ComplianceCenter.tsx`.

### 5. Automated Unit Test Suite
- `src/tests/SecurityCenter.test.ts`: Automated test suite verifying RBAC hierarchical inheritance, session timeout detection, domain-categorized audit logging, session force logout, API key revocation, and webhook delivery logging.

---

## ⚡ Performance & Cloud Free Tier Strategy

- **Vercel & Supabase Free Optimization**: In-memory caching and singleton repository pattern eliminate unnecessary database reads.
- **Audit Log Virtualization**: Domain-categorized filtering enables high-throughput audit log processing without memory overload.
- **Lazy Loading**: Route-level code splitting ensures optimal bundle size.

---

## 🏆 Quality Gates Verification

- ✅ **TypeScript Strict**: `npm run build` passed with **0 errors** (2,465 modules transformed).
- ✅ **Oxlint**: `npx oxlint src/` passed with **0 errors**.
- ✅ **Unit Tests**: `runSecurityCenterTests()` passed **6/6 tests**.
