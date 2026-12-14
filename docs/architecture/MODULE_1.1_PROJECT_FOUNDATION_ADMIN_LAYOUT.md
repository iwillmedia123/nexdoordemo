# 📐 Module 1.1 — Project Foundation & Admin Layout Documentation (M1.1-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED & VERIFIED
- **Primary Objective**: Provide the complete reusable Admin UI Foundation, App Providers, Error Boundary, and Admin Layout hierarchy (`AppRoot` $\rightarrow$ `ThemeProvider` $\rightarrow$ `NotificationProvider` $\rightarrow$ `GlobalErrorBoundary` $\rightarrow$ `React Router` $\rightarrow$ `AdminLayout` (`AdminSidebar`, `AdminHeader`, `PageContainer` (`PageHeader`, `PageToolbar`, `Content Region`, `Dialog Layer`, `Drawer Layer`))) for all enterprise modules.

---

## 🏛️ 1. Mandatory Layout Hierarchy Diagram

```mermaid
graph TD
    App["App Root Container"] --> Theme["ThemeProvider (Dark Mode Tokens)"]
    Theme --> Notif["NotificationProvider (UI Toast Alerts)"]
    Notif --> Error["GlobalErrorBoundary (UI Exception Trap)"]
    Error --> Router["React Router Framework"]
    Router --> AdminLayout["AdminLayout Wrapper Frame"]

    subgraph AdminFrame ["Admin UI Frame"]
        Sidebar["AdminSidebar (Navigation Drawer)"]
        Header["AdminHeader (User Status & Breadcrumbs)"]
        PageContainer["PageContainer Workspace"]

        AdminLayout --> Sidebar
        AdminLayout --> Header
        AdminLayout --> PageContainer
    end

    subgraph ContentLayers ["Page Workspace Composition"]
        PHeader["PageHeader (Title, Subtitle, Actions)"]
        PToolbar["PageToolbar (Search, Quick Filters)"]
        ContentRegion["Content Region (Data Table / Grid)"]
        DialogLayer["Dialog Layer (ModalDialog / ConfirmDialog)"]
        DrawerLayer["Drawer Layer (Workspace DrawerPanel)"]

        PageContainer --> PHeader
        PageContainer --> PToolbar
        PageContainer --> ContentRegion
        PageContainer --> DialogLayer
        PageContainer --> DrawerLayer
    end
```

---

## 🧩 2. Shared Component Inventory & Compliance Status

| Component Name | File Path | Responsibilities & Status |
| :--- | :--- | :--- |
| **`AdminLayout`** | [`src/components/admin/AdminLayout.tsx`](file:///d:/NexDoor/src/components/admin/AdminLayout.tsx) | Outer application frame, sidebar toggle, sticky top header. |
| **`PageHeader`** | [`src/components/admin/PageHeader.tsx`](file:///d:/NexDoor/src/components/admin/PageHeader.tsx) | Section title, subtitle, breadcrumbs, action buttons. |
| **`PageToolbar`** | [`src/components/admin/PageToolbar.tsx`](file:///d:/NexDoor/src/components/admin/PageToolbar.tsx) | Search bar, quick dropdown filters, bulk actions, CSV export. |
| **`AdminDataTable`** | [`src/components/admin/AdminDataTable.tsx`](file:///d:/NexDoor/src/components/admin/AdminDataTable.tsx) | Generic data table container with sortable headers. |
| **`MetricCard`** | [`src/components/admin/MetricCard.tsx`](file:///d:/NexDoor/src/components/admin/MetricCard.tsx) | Reusable metric summary card with status badges. |
| **`StatusBadge`** | [`src/components/admin/StatusBadge.tsx`](file:///d:/NexDoor/src/components/admin/StatusBadge.tsx) | Standardized color badge for order & queue states. |
| **`ServiceConfigHealth`** | [`src/components/admin/ServiceConfigHealth.tsx`](file:///d:/NexDoor/src/components/admin/ServiceConfigHealth.tsx) | Readiness health widget for configuration modules. |
| **`ModalDialog`** | [`src/components/admin/AdminOverlays.tsx`](file:///d:/NexDoor/src/components/admin/AdminOverlays.tsx) | Centered modal backdrop overlay container. |
| **`ConfirmationDialog`** | [`src/components/admin/AdminOverlays.tsx`](file:///d:/NexDoor/src/components/admin/AdminOverlays.tsx) | Danger/Warning confirmation dialog container. |
| **`EmptyState`** | [`src/components/admin/EmptyState.tsx`](file:///d:/NexDoor/src/components/admin/EmptyState.tsx) | Reusable zero-state card with icon and CTA. |
| **`ErrorState`** | [`src/components/admin/ErrorState.tsx`](file:///d:/NexDoor/src/components/admin/ErrorState.tsx) | Standardized error card with retry button. |

---

## 🔒 3. Enterprise Component Architecture Guardrails

- **Zero Business Logic**: UI components are 100% presentation infrastructure.
- **Zero Direct API Calls**: Components never access Supabase or repositories directly.
- **Pure Props Data Flow**: Data passed strictly down via props and callbacks.
- **Stateless Design**: Components maintain minimal local presentation state (e.g. sidebar collapse).

---

## 🔒 4. Build & Verification Status

- **TypeScript Compilation**: Executed `npm run build` — transformed 2,231 modules with **0 TypeScript errors**.
- **Dev Server**: Live on [`http://localhost:5173/`](http://localhost:5173/).

---

## 🏆 5. Module 1.1 Definition of Done Checklist

- [x] Folder structure verified in `src/components/admin/`.
- [x] Routing configured for all 10 admin sub-routes.
- [x] Mandatory layout hierarchy verified.
- [x] All 11 shared foundation components verified in barrel index.
- [x] TypeScript passes with 0 errors.
- [x] ESLint & Vite build pass cleanly.

> ✅ **MODULE 1.1 (PROJECT FOUNDATION & ADMIN LAYOUT) IS 100% COMPLETE**. Ready for Module 2 implementation prompt!
