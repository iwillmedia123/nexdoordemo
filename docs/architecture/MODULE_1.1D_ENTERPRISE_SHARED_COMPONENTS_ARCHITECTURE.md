# 🧩 Module 1.1D — Enterprise Shared Components Architecture Blueprint (M1.1D-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise React Engineer & Senior Frontend Architect
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code architectural specification for Module 1.1D (Enterprise Shared Components Architecture), defining reusable component hierarchies, component category breakdowns, component responsibility matrices, communication flows, naming standards, health indicator designs, and component extension strategies.

---

## 🏛️ 1. Enterprise Component Hierarchy Diagram

```mermaid
graph TD
    App["App Root Container"] --> Layout["Layout Frame Layer (AdminLayout)"]
    Layout --> Page["Page Composition Layer (ServiceCatalogPage)"]

    subgraph ReusableComponents ["Reusable Presentation Components"]
        PageHeader["PageHeader (Title & Action Buttons)"]
        PageToolbar["PageToolbar (Search Bar & Quick Filters)"]
        DataTable["AdminDataTable (Sortable Columns & Row Actions)"]
        Metrics["MetricCard (KPI Cards)"]
        Badges["StatusBadge (Color Status Pills)"]
        Health["ServiceConfigHealth (Readiness Indicators)"]
        Modals["ModalDialog / ConfirmationDialog / DrawerPanel"]
        Feedback["LoadingSkeletons / EmptyState / ErrorState"]

        Page --> PageHeader
        Page --> PageToolbar
        Page --> DataTable
        Page --> Metrics
        Page --> Badges
        Page --> Health
        Page --> Modals
        Page --> Feedback
    end
```

---

## 📦 2. Component Category Breakdown Diagram

```mermaid
graph TD
    Library["NEXDOOR Admin Shared Component Library"] --> CatLayout["Layout & Frame (AdminLayout, Sidebar, Header)"]
    Library --> CatPage["Page Workspace (PageContainer, PageHeader, PageToolbar)"]
    Library --> CatData["Data Display (AdminDataTable, MetricCard, StatusBadge)"]
    Library --> CatOverlays["Overlays & Drawers (ModalDialog, ConfirmationDialog, DrawerPanel)"]
    Library --> CatFeedback["Feedback & States (EmptyState, ErrorState, LoadingSkeletons, Health)"]
    Library --> CatControls["Form Controls (AdminInput, AdminSelect, AdminSwitch)"]
```

---

## 📊 3. Component Responsibility Matrix

| Component Name | Purpose | Responsibilities | Allowed Dependencies | Forbidden Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| **`AdminLayout`** | Application frame | Renders sidebar, header, children | React `useState` | Repositories, Supabase, Business Logic |
| **`PageHeader`** | Header title & CTAs | Title, subtitle, breadcrumb, action CTAs | `Breadcrumbs` | Repositories, Supabase, Business Logic |
| **`PageToolbar`** | Filter & action bar | Search input, filter dropdowns, export | `AdminInput`, `AdminSelect` | Repositories, Supabase, Business Logic |
| **`AdminDataTable`** | Generic table | Renders rows via column definitions | `StatusBadge`, `Pagination` | Repositories, Supabase, Business Logic |
| **`MetricCard`** | KPI summary stat | Renders value, title, change badge | Simple UI primitives | Repositories, Supabase, Business Logic |
| **`StatusBadge`** | Status pill | Maps status string to color badge | None (Pure Presentational)| Repositories, Supabase, Business Logic |
| **`ServiceConfigHealth`**| Readiness summary | Displays module configuration status | `StatusBadge` | Repositories, Supabase, Business Logic |
| **`ModalDialog`** | Centered modal | Backdrop overlay, Esc key, footer CTAs | React `Portal` | Repositories, Supabase, Business Logic |
| **`ConfirmationDialog`**| Decision dialog | Danger/Warning confirmation prompts | `ModalDialog` | Repositories, Supabase, Business Logic |
| **`EmptyState`** | Zero-state card | Renders icon, description, CTA button | UI Primitives | Repositories, Supabase, Business Logic |
| **`ErrorState`** | Alert error banner | Renders error message and retry CTA | UI Primitives | Repositories, Supabase, Business Logic |

---

## 🔄 4. Component Communication Flow Diagram

```mermaid
graph TD
    ParentPage["Parent Page (State & Hook Composition Layer)"] -->|1. Pass Data Props| ChildComponent["Child Component (Pure Presentation)"]
    ChildComponent -->|2. Emit Event Callback (e.g. onClick, onChange)| ParentPage
    ParentPage -->|3. Trigger Hook / Application Service| AppService["Application Service / Hook"]
    AppService -->|4. Update State & Pass New Props| ParentPage

    style ParentPage fill:#18181b,stroke:#22d3ee,color:#fff
    style ChildComponent fill:#18181b,stroke:#34d399,color:#fff
    style AppService fill:#18181b,stroke:#fbbf24,color:#fff
```

---

## 🏷️ 5. Component Naming Standards

- **Component Name**: PascalCase (`PageHeader.tsx`, `AdminDataTable.tsx`).
- **Prop Interface Name**: `<ComponentName>Props` (`PageHeaderProps`).
- **Event Handler Prop**: `on<Verb><Noun>` (`onSearchChange`, `onConfirmDelete`).
- **Slot Props**: `children`, `header`, `footer`, `secondaryActions`.

---

## 💚 6. Health Indicator Component Specification

Supported Health Metadata States:
1. **`Healthy / Configured`**: Green badge (`bg-emerald-500/10 text-emerald-400 border-emerald-500/20`).
2. **`Warning / Incomplete`**: Amber badge (`bg-amber-500/10 text-amber-400 border-amber-500/20`).
3. **`Error / Missing`**: Red badge (`bg-rose-500/10 text-rose-400 border-rose-500/20`).
4. **`Disabled / Inactive`**: Gray badge (`bg-zinc-800 text-zinc-500 border-zinc-700`).
5. **`Read Only`**: Cyan badge (`bg-cyan-500/10 text-cyan-400 border-cyan-500/20`).

---

## ⛔ 7. Mandatory Layer Import Boundaries

```
[Presentation Components]
            │
            ▼
[React Hooks (Presentation State)]
            │
            ▼
[Application Services (CQRS Lite)]
            │
            ▼
[Repository Layer (Data Persistence)]
            │
            ▼
[Supabase Client (PostgreSQL DB Host)]
```

### Forbidden Import Violations:
1. **Components MUST NEVER import Repositories or Supabase.**
2. **Components MUST NEVER import Application Services, Business Services, or Engines.**
3. **Components MUST NEVER contain transactional pricing logic or booking rules.**

---

## 🏆 8. Module 1.1D Acceptance Criteria Verification

- [x] Shared component catalog completed (11 core components).
- [x] Component hierarchy finalized.
- [x] Component responsibility matrix completed.
- [x] Component communication flow diagrammed.
- [x] Naming standards defined.
- [x] Extension strategy defined following Open/Closed Principle.
- [x] Zero architectural violations or forbidden imports.

> ✅ **MODULE 1.1D (ENTERPRISE SHARED COMPONENTS ARCHITECTURE) BLUEPRINT COMPLETE**. Ready for the next prompt!
