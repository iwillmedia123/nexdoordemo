# 🎨 Phase 2.5B — Enterprise Admin UI Foundation Documentation (EUI-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED & COMPONENT APPROVED
- **Primary Objective**: Establish a unified, accessible, keyboard-friendly, dark/light theme ready Enterprise Admin Design System for future management dashboards.

---

## 🏛️ 1. Design Tokens & Variant Specs

```typescript
import { StatusBadge, MetricCard, AdminDataTable, AdminLayout } from '@/components/admin';
```

- **Color Palette**: Dark-mode primary (`bg-zinc-950`), surface borders (`border-zinc-800`), accents (`text-cyan-400`, `text-emerald-400`, `text-amber-400`, `text-rose-400`).
- **Typography**: Inter / System sans-serif with uppercase micro-headers (`tracking-wider`, `text-xs font-semibold`).

---

## 📦 2. Reusable Component Inventory

| Component Name | File Path | Key Features & Responsibilities |
| :--- | :--- | :--- |
| **`StatusBadge`** | [`src/components/admin/StatusBadge.tsx`](file:///d:/NexDoor/src/components/admin/StatusBadge.tsx) | 12 status variants (`active`, `draft`, `confirmed`, `pending`, `completed`, `cancelled`, `error`, etc.) with pulsed status dots. |
| **`MetricCard`** | [`src/components/admin/MetricCard.tsx`](file:///d:/NexDoor/src/components/admin/MetricCard.tsx) | Metric display cards with trend indicators (`positive`, `negative`, `neutral`), custom icons, and hover glow effects. |
| **`AdminDataTable`** | [`src/components/admin/AdminDataTable.tsx`](file:///d:/NexDoor/src/components/admin/AdminDataTable.tsx) | Full-featured data table supporting searching, column rendering, bulk checkbox selection, pagination, loading skeletons, and empty states. |
| **`AdminLayout`** | [`src/components/admin/AdminLayout.tsx`](file:///d:/NexDoor/src/components/admin/AdminLayout.tsx) | Responsive collapsible sidebar, sticky top header, breadcrumb trail, environment indicator, and page content container. |
| **`AdminFormControls`** | [`src/components/admin/AdminFormControls.tsx`](file:///d:/NexDoor/src/components/admin/AdminFormControls.tsx) | `FormField`, `AdminInput`, `AdminSelect`, `AdminTextarea`, `AdminSwitch` with error states and validation indicators. |
| **`AdminOverlays`** | [`src/components/admin/AdminOverlays.tsx`](file:///d:/NexDoor/src/components/admin/AdminOverlays.tsx) | `ModalDialog` and `ConfirmationDialog` with backdrop blur, keyboard accessibility, and variant action buttons. |

---

## 📐 3. Component Hierarchy Diagram

```mermaid
graph TD
    App["Admin Portal Page"] --> Layout["AdminLayout"]

    subgraph Layout ["Admin Layout Framework"]
        Sidebar["AdminSidebar (Collapsible)"]
        Header["AdminHeader (Sticky + Breadcrumbs)"]
        Container["AdminPageContainer"]
    end

    Container --> Metrics["MetricCard Grid"]
    Container --> Controls["FilterBar & SearchBar"]
    Container --> Table["AdminDataTable"]
    Container --> Overlays["ModalDialog & ConfirmationDialog"]

    Table --> Badges["StatusBadge Variants"]
```

---

## 🔮 4. Recommendations for Phase 2.5C (Admin Page Implementations)

1. **Phase 2.5C Target**: Implement Admin Dashboard, Catalog Management, Pricing Matrix Editor, Promotions Manager, and Booking Order Dispatcher pages consuming `AdminApplicationService` and `AdminQueryService`.
2. **Theme Switcher**: Integrate light/dark mode CSS token toggling if required in future releases.
