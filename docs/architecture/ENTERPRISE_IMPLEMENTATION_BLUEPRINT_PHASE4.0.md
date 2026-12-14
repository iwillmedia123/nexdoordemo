# 📐 Phase 4.0 — Enterprise Implementation Blueprint & Development Roadmap (BLUEPRINT-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Enterprise Technical Lead & Systems Architect
- **Architecture Freeze Status**: **APPROVED & ARCHITECTURE FROZEN**
- **Primary Objective**: Provide a comprehensive, production-grade Implementation Blueprint detailing folder structures, exact development order, sprint milestone timelines, testing strategies, multi-environment deployment pipelines, and technical debt prevention guardrails.

---

## 🏛️ 1. Complete Codebase Directory & Folder Hierarchy

```
d:\NexDoor\
├── docs/                                # Architecture & Technical Specifications
│   └── architecture/                   # Frozen Phase Documentation Files
├── src/
│   ├── api/                            # Supabase Client & REST API Wrappers
│   │   ├── client.ts                   # Supabase Browser Client Instance
│   │   └── queryClient.ts              # Global Cache & Fetching Client
│   ├── application/                    # Application Layer (CQRS Lite & Services)
│   │   ├── commands/                   # Write Model Handlers (Create, Update, Status)
│   │   ├── queries/                    # Read Model Handlers (Catalog, Availability)
│   │   └── dtos/                       # Data Transfer Objects (DTOs)
│   ├── components/                     # Reusable Component Infrastructure
│   │   ├── admin/                      # Admin UI Design System (Header, Table, Cards)
│   │   ├── layout/                     # Layout Components (Navbar, Footer, AdminLayout)
│   │   └── ui/                         # Atomic Primitive UI Components
│   ├── domain/                         # Domain Entities, Interfaces & Types
│   │   ├── models/                     # Immutable Types (Service, Booking, Snapshot)
│   │   └── validators/                 # Zod Validation Schemas
│   ├── hooks/                          # Custom React Hooks (useBookingWizard, useAvailability)
│   ├── pages/                          # Page Containers & Module Routes
│   │   ├── admin/                      # Enterprise Admin Platform Pages
│   │   │   ├── ServiceCatalogPage.tsx
│   │   │   ├── CategoryManagementPage.tsx
│   │   │   ├── AttributeManagementPage.tsx
│   │   │   ├── PackageManagementPage.tsx
│   │   │   ├── PricingPipelinePage.tsx
│   │   │   ├── OperationsCenterPage.tsx
│   │   │   ├── ExecutiveDashboardPage.tsx
│   │   │   ├── ConfigurationCenterPage.tsx
│   │   │   ├── SecurityAuditCenterPage.tsx
│   │   │   └── CommunicationCenterPage.tsx
│   │   ├── BookingWizardPage.tsx       # 12-Step Guest Booking Wizard Page
│   │   ├── GuestOrderTrackingPage.tsx  # Passwordless Guest Order Tracking Portal
│   │   └── HomePage.tsx                # Customer Landing Page
│   ├── repositories/                   # Supabase PostgreSQL Repository Layer
│   └── utils/                          # Financial Calculators & Date Helpers
├── supabase/                           # Migration Schemas & Seed Data Scripts
├── index.html                          # HTML5 Entry point
├── package.json                        # Dependencies & Scripts
├── tsconfig.json                       # TypeScript Strict Configuration
└── vite.config.ts                      # Vite Bundler & Rolldown Configuration
```

---

## 🔄 2. Exact Module Implementation Sequence

```mermaid
graph TD
    M1["1. Admin UI Foundation"] --> M2["2. Service Catalog (services)"]
    M2 --> M3["3. Category Management (service_categories)"]
    M3 --> M4["4. Dynamic Attribute Engine (service_attributes)"]
    M4 --> M5["5. Package Engine (service_packages)"]
    M5 --> M6["6. 10-Stage Pricing Pipeline Engine"]
    M6 --> M7["7. Availability Management Engine"]
    M7 --> M8["8. 12-Step Guest Booking Wizard"]
    M8 --> M9["9. Order Lifecycle Engine"]
    M9 --> M10["10. Enterprise Operations Center"]
    M10 --> M11["11. Guest Order Tracking Portal (/track)"]
    M11 --> M12["12. Executive BI Dashboard"]
    M12 --> M13["13. Configuration Center"]
    M13 --> M14["14. Security, Roles & Audit Center"]
    M14 --> M15["15. Communication & Notification Center"]
```

---

## 🗓️ 3. Sprint Milestones Roadmap

| Sprint | Phase Focus | Key Deliverables & Output |
| :--- | :--- | :--- |
| **Sprint 1** | Foundation & Catalog | Reusable Admin UI System, Service Catalog, Category Management. |
| **Sprint 2** | Pricing Engine & Packages | Dynamic Attribute Engine, Package Engine, 10-Stage Pricing Pipeline. |
| **Sprint 3** | Booking Wizard & Guest Portal | Availability Engine, 12-Step Booking Wizard, Passwordless Tracking Portal. |
| **Sprint 4** | Operations & Dispatch | Operations Center, Queue Table, Balance Payment Engine, Team Assignment. |
| **Sprint 5** | Governance & BI Analytics | Executive Dashboard, Configuration Center, Security Roles & Audit Center. |
| **Sprint 6** | Production Delivery & Hardening | Communication Center, E2E Test Suite Execution, Production Deployment. |

---

## 🧪 4. Testing & Validation Strategy

1. **Static Analysis & Type Verification**: Strict TypeScript checking (`tsc -b`) enforcing `erasableSyntaxOnly` and `verbatimModuleSyntax`.
2. **Build Verification**: Vite build pipeline (`npm run build`) ensuring 0 compilation errors across 2,231 modules.
3. **Workflow Integration Verification**: End-to-end guest booking sequence (`Payment Success` $\rightarrow$ `Booking Record Creation` $\rightarrow$ `Ref Generation (NXD-YYMMDD-XXXX)` $\rightarrow$ `Snapshot Store` $\rightarrow$ `Token Generation (TRK-XXXXXXXX)` $\rightarrow$ `Confirmation`).

---

## 🚢 5. Multi-Environment Deployment Order

```mermaid
graph LR
    Dev["Local Development (http://localhost:5173/)"] --> Staging["Vercel Staging Environment"]
    Staging --> Prod["Vercel Production (Nexdoor Live)"]
```

---

## 🔒 6. Technical Debt Prevention Standards

- **Strict Type Imports**: Always use `import type { ... }` for type imports.
- **Enums Prohibited**: Use const object maps (`as const`) or union types due to `erasableSyntaxOnly`.
- **Zero Unrequested Tables**: Keep database frozen at 30 approved tables.
- **PII Masking**: Always mask phone numbers (`+91 ***** **210`) in guest-facing components.

---

## 🏆 7. Implementation Sign-Off

> ✅ **PHASE 4.0 ENTERPRISE IMPLEMENTATION BLUEPRINT COMPLETE**. All roadmap specifications, folder structures, sprint timelines, and technical standards are finalized!
