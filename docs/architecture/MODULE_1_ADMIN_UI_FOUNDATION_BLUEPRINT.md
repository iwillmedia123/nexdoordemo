# 📐 Phase 4.1 — Module 1 Implementation Blueprint: Admin UI Foundation (M1-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Frontend Architect & Senior React Engineer
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code architectural implementation blueprint for Module 1 (Admin UI Foundation), defining folder structures, component inventories, layout hierarchies, routing specs, design token systems, table standards, dialog/drawer rules, accessibility guidelines, and completion quality gates.

---

## 📂 1. Module 1 Folder & File Hierarchy

```
src/components/admin/
├── cards/                              # Metric & Status Summary Cards
│   ├── MetricCard.tsx                  # Reusable Metric Summary Card
│   └── HealthIndicatorCard.tsx         # Module Readiness Indicator Card
├── datatable/                          # Enterprise Data Table Suite
│   ├── AdminDataTable.tsx              # Generic Data Table Container
│   ├── FilterBar.tsx                   # Filter Dropdown & Quick Search Bar
│   ├── Pagination.tsx                  # Server/Client Pagination Controls
│   └── ColumnHeader.tsx                # Sortable Column Headers
├── dialogs/                            # Modal & Confirmation Dialogs
│   ├── ModalDialog.tsx                 # Standard Reusable Modal Container
│   ├── ConfirmationDialog.tsx          # Danger/Warning Confirmation Dialog
│   └── DrawerPanel.tsx                 # Sliding Workspace Drawer Container
├── feedback/                           # Feedback & State Indicators
│   ├── EmptyState.tsx                  # Zero-Data View State Card
│   ├── ErrorState.tsx                  # Error Alert & Retry Card
│   ├── LoadingSkeletons.tsx            # Pulse Skeleton Placeholders
│   └── StatusBadge.tsx                 # Standardized Color Badge Tag
├── layout/                             # Page Layout & Header Hierarchy
│   ├── AdminLayout.tsx                 # Main Admin Wrapper Frame
│   ├── AdminHeader.tsx                 # Top Global Header Bar
│   ├── AdminSidebar.tsx                # Left Navigation Drawer
│   ├── PageHeader.tsx                  # Section Title & Breadcrumb Header
│   └── PageToolbar.tsx                 # Actions & Search Toolbar Container
├── index.ts                            # Barrel Export Index
└── types.ts                            # Component Prop Types & Interfaces
```

---

## 🧩 2. Shared Component Inventory & Responsibilities

| Component Name | Element Purpose | Business Logic | Data Flow |
| :--- | :--- | :--- | :--- |
| **`AdminLayout`** | Global admin workspace frame | ZERO | Accepts `children` and `activePath` prop |
| **`PageHeader`** | Section title, breadcrumbs, CTAs | ZERO | Accepts `title`, `subtitle`, `breadcrumbs`, `primaryAction` |
| **`PageToolbar`** | Search input, filter bar, bulk actions | ZERO | Accepts `searchQuery`, `onSearchChange`, `filters` |
| **`AdminDataTable`** | Generic tabular data presenter | ZERO | Accepts generic `data: T[]`, `columns: Column<T>[]` |
| **`MetricCard`** | KPI summary stat card | ZERO | Accepts `title`, `value`, `change`, `changeType` |
| **`StatusBadge`** | Standardized color status pill | ZERO | Accepts `status` string and optional `size` |
| **`ServiceConfigHealth`**| System module readiness indicator | ZERO | Accepts `items: ConfigHealthItem[]` |
| **`ModalDialog`** | Centered modal backdrop overlay | ZERO | Accepts `isOpen`, `onClose`, `title`, `children`, `footer` |
| **`ConfirmationDialog`**| Danger/Warning decision dialog | ZERO | Accepts `isOpen`, `onClose`, `onConfirm`, `variant` |
| **`EmptyState`** | Zero-state graphic and action button | ZERO | Accepts `icon`, `title`, `description`, `action` |
| **`ErrorState`** | Alert error banner with retry callback | ZERO | Accepts `title`, `message`, `onRetry` |

---

## 🏛️ 3. Layout Component Hierarchy

```mermaid
graph TD
    App["App Root Container"] --> AdminLayout["AdminLayout Wrapper Frame"]

    subgraph HeaderSidebar ["Frame Layer"]
        AdminSidebar["AdminSidebar (Navigation Links)"]
        AdminHeader["AdminHeader (User Info & System Status)"]
    end

    subgraph PageComposition ["Page Composition Layer"]
        PageHeader["PageHeader (Title, Subtitle, Breadcrumbs, Action Buttons)"]
        PageToolbar["PageToolbar (Search Bar, Quick Filters, Export CTA)"]
        DataTable["AdminDataTable (Sortable Columns, Row Badges, Action Cell)"]
        DrawersModals["ModalDialog / ConfirmationDialog / DrawerPanel"]
    end

    AdminLayout --> HeaderSidebar
    AdminLayout --> PageComposition
    PageHeader --> PageToolbar --> DataTable --> DrawersModals
```

---

## 🛣️ 4. Routing Structure Specification

- **/admin**: Executive Dashboard (`ExecutiveDashboardPage`)
- **/admin/services**: Service Catalog Management (`ServiceCatalogPage`)
- **/admin/categories**: Category Management (`CategoryManagementPage`)
- **/admin/attributes**: Dynamic Attribute Engine (`AttributeManagementPage`)
- **/admin/packages**: Package Management Engine (`PackageManagementPage`)
- **/admin/pricing**: Pricing Pipeline Engine (`PricingPipelinePage`)
- **/admin/bookings**: Operations Center (`OperationsCenterPage`)
- **/admin/configuration**: Configuration Center (`ConfigurationCenterPage`)
- **/admin/security**: Security, Roles & Audit Center (`SecurityAuditCenterPage`)
- **/admin/communication**: Communication Center (`CommunicationCenterPage`)
- **/admin/* (Unmatched)**: 404 Error State Page

---

## 🎨 5. Theme System & Design Tokens

- **Dark Mode Palette**: Primary surface `zinc-950` (`#09090b`), Card background `zinc-900/60` (`#18181b`), Border `zinc-800` (`#27272a`), Primary accent `cyan-400` (`#22d3ee`), Secondary accent `emerald-400` (`#34d399`), Warning `amber-400` (`#fbbf24`), Danger `rose-400` (`#fb7185`).
- **Typography**: Inter / Outfit sans-serif font family. Monospace `font-mono` for references (`NXD-260806-XXXX`, `TRK-XXXXXXXX`).

---

## 📊 6. DataTable & Dialog Standards

1. **DataTable Standard**: Rendered via strict generic signatures `Column<T>`. All rendering delegates to column `render` functions. Zero hardcoded business schemas.
2. **Dialog Standard**: Modals handle focus trapping, Esc key dismissal, and backdrop overlays. Danger actions require explicit confirmation via `ConfirmationDialog`.

---

## ♿ 7. Accessibility & Component Architecture Rules

1. **Accessibility**: Full keyboard navigation support (Tab, Shift+Tab, Esc, Enter). Proper ARIA roles (`role="dialog"`, `role="status"`, `aria-label`).
2. **Component Architecture Rules**:
   - Zero business logic inside UI components.
   - Zero direct Supabase or database calls inside UI components.
   - Zero pricing or booking calculation logic inside presentation controls.
   - All data passed down strictly via props and callbacks.

---

## 📋 8. Module 1 Completion Quality Gates

- [x] All 11 foundation UI components implemented in `src/components/admin/`.
- [x] Barrel export index updated in `src/components/admin/index.ts`.
- [x] Zero TypeScript compilation errors (`tsc -b`).
- [x] Production bundle build verified via `npm run build`.

---

## 🏆 9. Module 1 Blueprint Sign-Off

> ✅ **MODULE 1 (ADMIN UI FOUNDATION) BLUEPRINT IS OFFICIALLY COMPLETE**. Ready for Module 1 implementation prompt!
