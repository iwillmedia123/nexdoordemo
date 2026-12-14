# 🎨 Phase 2.5B-R1 — Enterprise Admin UI Foundation Refinement (EUI-R1)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: ARCHITECTURE FROZEN (Design System Locked)
- **Primary Objective**: Formally freeze the Enterprise Admin Design System, layout hierarchy, page composition rules, component reuse policies, and state handling abstractions before constructing business CRUD modules in Phase 2.5C.

---

## 🏛️ 1. Standard Admin Page Composition Rules

Every future Admin module screen **MUST** strictly follow this exact 6-tier vertical composition pattern:

```mermaid
graph TD
    Layout["AdminLayout"] --> PageHeader["1. PageHeader (Title, Subtitle, Breadcrumbs, Primary Actions)"]
    PageHeader --> PageToolbar["2. PageToolbar (Search, Quick Filters, Bulk Actions, Refresh, Export)"]
    PageToolbar --> MetricsGrid["3. MetricCard Grid (4-Column Key Metrics - Optional)"]
    MetricsGrid --> DataTable["4. AdminDataTable / Content Region"]
    DataTable --> States["5. State Handlers (LoadingSkeletons, EmptyState, ErrorState)"]
    States --> Overlays["6. Overlays (ModalDialog, ConfirmationDialog)"]
```

---

## 📦 2. Refined Component Inventory

| Component Name | File Path | Key Features & Refinements |
| :--- | :--- | :--- |
| **`PageHeader`** | [`src/components/admin/PageHeader.tsx`](file:///d:/NexDoor/src/components/admin/PageHeader.tsx) | Standardized page title, subtitle, breadcrumb trail, status badge, primary CTA button, and secondary actions. |
| **`PageToolbar`** | [`src/components/admin/PageToolbar.tsx`](file:///d:/NexDoor/src/components/admin/PageToolbar.tsx) | Unified filter bar with search input, dropdown filters, bulk action triggers, data refresh, and CSV export placeholder. |
| **`AdminDataTable`** | [`src/components/admin/AdminDataTable.tsx`](file:///d:/NexDoor/src/components/admin/AdminDataTable.tsx) | Enterprise table supporting search filtering, column rendering, bulk checkbox selection, pagination, loading skeletons, and empty states. |
| **`EmptyState`** | [`src/components/admin/EmptyState.tsx`](file:///d:/NexDoor/src/components/admin/EmptyState.tsx) | Visual zero-state card replacing plain text "No Data" messages with icon, title, description, and primary/secondary CTAs. |
| **`LoadingSkeletons`**| [`src/components/admin/LoadingSkeletons.tsx`](file:///d:/NexDoor/src/components/admin/LoadingSkeletons.tsx) | Modular loading pulse placeholders (`CardSkeleton`, `TableSkeleton`, `FormSkeleton`, `PageSkeleton`). |
| **`ErrorState`** | [`src/components/admin/ErrorState.tsx`](file:///d:/NexDoor/src/components/admin/ErrorState.tsx) | Standardized error handler featuring alert styling, error explanation, retry callback, and support contact link. |
| **`StatusBadge`** | [`src/components/admin/StatusBadge.tsx`](file:///d:/NexDoor/src/components/admin/StatusBadge.tsx) | 12 status variants with pulsed indicator dots. |
| **`MetricCard`** | [`src/components/admin/MetricCard.tsx`](file:///d:/NexDoor/src/components/admin/MetricCard.tsx) | Metric display cards with trend indicators (`positive`, `negative`, `neutral`), custom icons, and hover glow. |
| **`AdminLayout`** | [`src/components/admin/AdminLayout.tsx`](file:///d:/NexDoor/src/components/admin/AdminLayout.tsx) | Collapsible sidebar, sticky header, breadcrumbs, environment badge, and page container. |
| **`AdminFormControls`**| [`src/components/admin/AdminFormControls.tsx`](file:///d:/NexDoor/src/components/admin/AdminFormControls.tsx) | `FormField`, `AdminInput`, `AdminSelect`, `AdminTextarea`, `AdminSwitch`. |
| **`AdminOverlays`** | [`src/components/admin/AdminOverlays.tsx`](file:///d:/NexDoor/src/components/admin/AdminOverlays.tsx) | `ModalDialog` and `ConfirmationDialog` with backdrop blur. |

---

## 🚫 3. Component Reuse Policy (Strict Guardrail)

1. **Zero Custom UI Duplication**: No future admin screen may implement a custom table, custom search input, custom modal dialog, or custom status badge.
2. **Design Token Inheritance**: All typography, borders, paddings, and color maps must import directly from `@/components/admin`.

---

## 🔮 4. Recommendations for Phase 2.5C (Admin Page Implementations)

1. **Phase 2.5C Target**: Implement Admin Dashboard, Catalog Manager, Pricing Editor, Promotion Manager, and Booking Order Dispatcher pages consuming `AdminApplicationService` and `AdminQueryService`.
