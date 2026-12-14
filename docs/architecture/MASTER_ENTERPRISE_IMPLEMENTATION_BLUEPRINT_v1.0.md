# 📘 NEXDOOR — Master Enterprise Implementation Blueprint (v1.0)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise Full Stack Engineer
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the definitive, non-code master implementation guide and development roadmap for the NEXDOOR Cleaning Solutions platform.

---

## 📂 1. Complete Project Folder Structure

```
d:\NexDoor\
├── docs/                                # Architecture & Technical Specifications
│   └── architecture/                   # Frozen Phase Architectural Specifications
├── public/                             # Public Static Assets (Favicon, Manifest)
├── src/
│   ├── api/                            # Supabase Client & API Initialization
│   │   ├── client.ts                   # Supabase Browser Client Instance
│   │   └── queryClient.ts              # TanStack Query Client & Cache Options
│   ├── application/                    # Application Layer (CQRS Lite & Services)
│   │   ├── commands/                   # Write Handlers (Create, Update, Status)
│   │   ├── queries/                    # Read Handlers (Catalog, Availability)
│   │   ├── dtos/                       # Data Transfer Objects (DTOs)
│   │   └── services/                   # Application Services
│   ├── components/                     # Component Infrastructure
│   │   ├── admin/                      # Admin UI Design System (Header, Table, Cards)
│   │   ├── layout/                     # Page Layouts (Navbar, Footer, AdminLayout)
│   │   ├── ui/                         # Atomic Primitives (Button, Modal, Input)
│   │   └── dialogs/                    # Enterprise Confirmation & Workspace Drawers
│   ├── domain/                         # Core Domain Layer
│   │   ├── constants/                  # System Constants & Action Maps
│   │   ├── models/                     # Immutable Types (Service, Booking, Snapshot)
│   │   └── validators/                 # Zod Validation Schemas
│   ├── hooks/                          # Custom React Hooks (useBookingWizard, useAvailability)
│   ├── infrastructure/                 # Storage & External Integration Infrastructure
│   │   └── redis/                      # Upstash Redis Metadata Caching Client
│   ├── pages/                          # Page Containers & Routing
│   │   ├── admin/                      # Enterprise Admin Suite Pages
│   │   ├── BookingWizardPage.tsx       # 12-Step Guest Booking Wizard Page
│   │   ├── GuestOrderTrackingPage.tsx  # Passwordless Guest Order Tracking Portal
│   │   └── HomePage.tsx                # Customer Landing Page
│   ├── repositories/                   # Supabase PostgreSQL Repositories
│   └── utils/                          # Financial Calculators & Formatters
├── supabase/                           # Migration Schemas & Seed Data Scripts
├── index.html                          # HTML5 Entrypoint
├── package.json                        # Dependency Manifest
├── tsconfig.json                       # TypeScript Configuration
└── vite.config.ts                      # Vite & Rolldown Configuration
```

---

## 🔗 2. Module Dependency Graph & Non-Circular Verification

```mermaid
graph TD
    Sub1["Admin UI Foundation"] --> Sub2["Service Catalog"]
    Sub2 --> Sub3["Category Management"]
    Sub3 --> Sub4["Dynamic Attribute Engine"]
    Sub4 --> Sub5["Package Engine"]
    Sub5 --> Sub6["10-Stage Pricing Pipeline"]
    Sub6 --> Sub7["Availability Engine"]
    Sub7 --> Sub8["12-Step Booking Wizard"]
    Sub8 --> Sub9["Order Lifecycle Engine"]
    Sub9 --> Sub10["Operations Center"]
    Sub10 --> Sub11["Guest Tracking Portal"]
    Sub11 --> Sub12["Executive BI Dashboard"]
    Sub12 --> Sub13["Configuration Center"]
    Sub13 --> Sub14["Security & Audit Center"]
    Sub14 --> Sub15["Communication Center"]
```
*Non-Circular Verification*: Verified 100% acyclic dependency DAG.

---

## 🔄 3. Exact Module Implementation Sequence

1. **Admin UI Foundation System**
2. **Service Catalog Management**
3. **Category Management**
4. **Dynamic Attribute Engine**
5. **Package Management Engine**
6. **10-Stage Pricing Pipeline Engine**
7. **Availability Engine**
8. **12-Step Guest Booking Wizard**
9. **Order Lifecycle Engine**
10. **Enterprise Operations Center**
11. **Guest Order Tracking Portal (`/track`)**
12. **Executive Dashboard & BI**
13. **Enterprise Configuration Center**
14. **Security, Roles & Audit Center**
15. **Communication & Notification Center**

---

## 🗓️ 4. Sprint Planning & Milestones Timeline

- **Sprint 1**: UI Foundation, Service Catalog & Categories.
- **Sprint 2**: Dynamic Attributes, Packages & Pricing Pipeline.
- **Sprint 3**: Availability Engine, 12-Step Booking Wizard & Guest Tracking.
- **Sprint 4**: Operations Center, Dispatch Queue & Balance Payments.
- **Sprint 5**: Executive Dashboard, Configuration & Security Audit.
- **Sprint 6**: Communication Center, Production Verification & Delivery.

---

## 📏 5. Development & Coding Standards

- **TypeScript Strict**: `erasableSyntaxOnly: true`, `verbatimModuleSyntax: true`. Use `as const` object maps or union types instead of enums. Type imports must use `import type { ... }`.
- **Frameworks**: React 19, Vite, TanStack Query, React Hook Form, Zod, Supabase PostgreSQL 17, Lucide Icons.
- **Styling**: Vanilla CSS / Tailwind CSS preserving design tokens.

---

## 💾 6. State Management & Caching Standards

- **Server State**: Managed via TanStack Query and Supabase Repositories.
- **Metadata Caching Policy**: Static metadata (services, categories, packages, pricing matrices) cached in Upstash Redis.
- **Transactional Booking Data**: **NEVER CACHED**. Live booking status, payments, and availability are fetched directly from PostgreSQL.

---

## 🚨 7. Error Handling Standards

- **Global Error Boundary**: Standardized fallback container in [`src/components/admin/ErrorState.tsx`](file:///d:/NexDoor/src/components/admin/ErrorState.tsx).
- **Validation Errors**: Form validation errors rendered inline via Zod schemas.

---

## ⚡ 8. Performance Standards

- **Free-Tier Optimization**: Strict compliance with Supabase Free, Vercel Free, and Upstash Free Redis limits.
- **Build Performance**: Sub-1s production builds (618ms - 952ms).

---

## 🧪 9. Testing Strategy

1. **Static Type Checking**: Execution of `tsc -b` on every commit.
2. **Production Bundle Verification**: Verification of `npm run build` producing clean bundle assets.
3. **Workflow Integration Verification**: End-to-end verification of booking creation (`Payment Success` $\rightarrow$ `Booking Record Creation` $\rightarrow$ `NXD-YYMMDD-XXXX Ref` $\rightarrow$ `Snapshot Store` $\rightarrow$ `TRK-XXXXXXXX Token` $\rightarrow$ `Confirmation View`).

---

## 🌿 10. Git & CI/CD Strategy

- **Branching**: `main` (Production), `staging` (Verification), `feature/*` (Sprints).
- **Git Directive**: **DO NOT PUSH TO GIT WITHOUT EXPLICIT USER PERMISSION**.

---

## 📝 11. Documentation & Quality Gates

Every completed module requires:
1. Architectural Specification file in `docs/architecture/`.
2. Clean `npm run build` verification.
3. Zero TypeScript lint/type errors.

---

## 🔒 12. Enterprise Architecture Freeze Report

- **Database Consistency**: All 30 database tables are **OFFICIALLY FROZEN**.
- **Module Boundaries**: All CQRS Lite services, DTOs, and Repositories are **FROZEN**.
- **Admin UI System**: All components in `@/components/admin` are **FROZEN**.

---

## 🏆 13. Master Blueprint Approval

> ✅ **MASTER ENTERPRISE IMPLEMENTATION BLUEPRINT (v1.0) IS OFFICIALLY APPROVED & ARCHITECTURALLY FROZEN**. Ready for implementation prompts!
