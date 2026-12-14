# 📁 Module 1.1A — Folder Structure & Workspace Architecture (M1.1A-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise React Engineer & Senior Frontend Architect
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code filesystem architecture specification for Module 1.1A, detailing directory trees, single-responsibility boundaries, strict import rules, naming conventions, barrel export rules, path aliases, and architectural compliance checks.

---

## 📂 1. Complete Production Directory Tree

```
d:\NexDoor\
├── docs/                                # Architectural & Technical Specs
│   └── architecture/                   # Frozen Phase Architectural Specifications
├── public/                             # Public Static Assets (Favicons, Web Manifest)
├── src/
│   ├── app/                            # Application Root Entrypoint & Configuration
│   ├── layouts/                        # Reusable Frame Layouts (AdminLayout, GuestLayout)
│   ├── providers/                      # UI Context Providers (ThemeProvider, NotificationProvider)
│   ├── routes/                         # React Router Configuration & Protected Route Guards
│   ├── pages/                          # Page Composition Containers
│   │   └── admin/                      # Enterprise Admin Suite Pages
│   ├── components/                     # Component Infrastructure
│   │   ├── shared/                     # Reusable Shared UI Primitives
│   │   ├── datatable/                  # Enterprise Data Table Suite
│   │   ├── toolbar/                    # Action & Filter Toolbars
│   │   ├── dialogs/                    # Modal & Confirmation Overlays
│   │   ├── drawers/                    # Sliding Workspace Drawer Panels
│   │   ├── cards/                      # Metric & Health Summary Cards
│   │   ├── forms/                      # Form Fields, Inputs & Controls
│   │   ├── health/                     # Module Configuration Readiness Health Cards
│   │   ├── status/                     # Status Badges & Stepper Indicators
│   │   └── navigation/                 # Sidebar, Headers & Breadcrumbs
│   ├── hooks/                          # Reusable Custom React Hooks
│   ├── contexts/                       # UI Context Definitions
│   ├── services/                       # CQRS Lite Application & Query Services
│   ├── queries/                        # CQRS Read Query Handlers
│   ├── repositories/                   # Supabase PostgreSQL Repository Layer
│   ├── dto/                            # Data Transfer Objects (DTOs)
│   ├── validators/                     # Zod Validation Schemas
│   ├── types/                          # TypeScript Interfaces & Types
│   ├── utils/                          # Financial Calculators & Formatters
│   ├── constants/                      # Action Maps & System Constants
│   ├── styles/                         # CSS Tokens & Global Theme Styles
│   └── assets/                         # SVG Icons, Logos & Static Media
├── supabase/                           # Migration Schemas & Seed Data Scripts
├── index.html                          # HTML5 Entry point
├── package.json                        # Dependency Manifest
├── tsconfig.json                       # TypeScript Configuration
└── vite.config.ts                      # Vite & Rolldown Configuration
```

---

## 🎯 2. Directory Responsibility Breakdown

| Directory Path | Primary Responsibility | Business Logic Allowed? |
| :--- | :--- | :--- |
| `src/layouts/` | Frame layouts (`AdminLayout`) | NO |
| `src/providers/` | Theme & toast providers (`ThemeProvider`) | NO |
| `src/routes/` | Router mapping & route protection | NO |
| `src/pages/` | Page layout composition layer | NO (Composition Only) |
| `src/components/` | Standalone UI presentation controls | NO |
| `src/hooks/` | UI state hooks & query hooks | NO (Presentation State) |
| `src/services/` | CQRS Lite application write services | YES (Orchestration) |
| `src/queries/` | CQRS Lite read query services | YES (Read Models) |
| `src/repositories/` | Database data access layer | NO (PostgreSQL Calls) |
| `src/dto/` | Input/Output Data Transfer Objects | NO (Data Structures) |
| `src/validators/` | Zod schema validation rules | YES (Validation Rules) |

---

## ⛔ 3. Strict Layer Import Boundaries

```mermaid
graph TD
    Pages["Pages (Composition Layer)"] --> Hooks["React Hooks Layer"]
    Hooks --> Services["CQRS Application Services"]
    Services --> Repos["Repository Layer"]
    Repos --> Supabase["Supabase PostgreSQL Client"]

    style Pages fill:#18181b,stroke:#22d3ee,color:#fff
    style Hooks fill:#18181b,stroke:#34d399,color:#fff
    style Services fill:#18181b,stroke:#fbbf24,color:#fff
    style Repos fill:#18181b,stroke:#fb7185,color:#fff
    style Supabase fill:#18181b,stroke:#a855f7,color:#fff
```

### Mandatory Import Restrictions:
1. **Pages & Components MUST NEVER import Repositories or Supabase directly.**
2. **UI Components MUST NEVER import Application Services or Pricing Logic.**
3. **React Hooks MUST NEVER import UI Components or JSX.**
4. **Repositories MUST NEVER import UI components or Application Services.**

---

## 🏷️ 4. Naming & Barrel Export Conventions

- **React Components**: PascalCase (`PageHeader.tsx`, `AdminDataTable.tsx`).
- **Hooks**: camelCase prefixed with `use` (`useBookingWizard.ts`).
- **DTOs & Interfaces**: PascalCase prefixed/suffixed with `DTO` (`CreateBookingDTO.ts`).
- **Barrel Index Files**: Every component folder contains an `index.ts` re-exporting public symbols.

---

## 🔗 5. Path Alias Strategy (`tsconfig.json` & `vite.config.ts`)

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@shared/*": ["./src/components/shared/*"],
      "@components/*": ["./src/components/*"],
      "@layouts/*": ["./src/layouts/*"],
      "@services/*": ["./src/services/*"],
      "@hooks/*": ["./src/hooks/*"],
      "@dto/*": ["./src/dto/*"]
    }
  }
}
```

---

## 🔒 6. Architecture Compliance Verification

- ✅ **Clean Architecture**: Clear separation between UI Presentation, Application, Domain, and Infrastructure.
- ✅ **CQRS Lite**: Segregated read queries (`queries/`) and write commands (`services/`).
- ✅ **Repository Pattern**: Data persistence encapsulated strictly inside `repositories/`.
- ✅ **Enterprise UI Foundation**: UI components are 100% decoupled and reusable across all modules.

---

## 🏆 7. Module 1.1A Sign-Off

> ✅ **MODULE 1.1A (FOLDER STRUCTURE & WORKSPACE ARCHITECTURE) SPECIFICATION COMPLETE**. Ready for the next module prompt!
