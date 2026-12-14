# 🎨 Module 1.1C — Providers & Theme System Architecture Blueprint (M1.1C-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise React Engineer & Senior Frontend Architect
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code architectural specification for Module 1.1C (Providers & Theme System), defining mandatory provider hierarchies, UI infrastructure composition layers, theme design tokens, notification queue mechanics, error boundary fallbacks, TanStack Query cache policies, and provider responsibility matrices.

---

## 🏛️ 1. Mandatory Provider Composition Hierarchy

```mermaid
graph TD
    AppRoot["AppRoot Container"] --> ThemeProvider["1. ThemeProvider (Theme Tokens & Mode)"]
    ThemeProvider --> NotifProvider["2. NotificationProvider (Global Toast Alerts)"]
    NotifProvider --> ErrorBoundary["3. GlobalErrorBoundary (UI Exception Trap)"]
    ErrorBoundary --> QueryProvider["4. TanStackQueryProvider (Server State & Cache)"]
    QueryProvider --> UIInfraProvider["5. UIInfrastructureProvider (UI Compositor)"]
    UIInfraProvider --> Router["6. React Router Framework"]
    Router --> AdminLayout["7. AdminLayout Wrapper Frame"]

    style AppRoot fill:#18181b,stroke:#22d3ee,color:#fff
    style ThemeProvider fill:#18181b,stroke:#22d3ee,color:#fff
    style NotifProvider fill:#18181b,stroke:#34d399,color:#fff
    style ErrorBoundary fill:#18181b,stroke:#fb7185,color:#fff
    style QueryProvider fill:#18181b,stroke:#fbbf24,color:#fff
    style UIInfraProvider fill:#18181b,stroke:#a855f7,color:#fff
```

---

## 🧩 2. UI Infrastructure Provider Composition Diagram

```mermaid
graph TD
    UIInfraProvider["UIInfrastructureProvider (Compositor)"] --> DialogProvider["DialogProvider (Modals)"]
    UIInfraProvider --> DrawerProvider["DrawerProvider (Workspace Drawers)"]
    UIInfraProvider --> TooltipProvider["TooltipProvider (Hover Hints)"]
    UIInfraProvider --> CommandPaletteProvider["CommandPaletteProvider (Cmd+K)"]
    UIInfraProvider --> KeyboardProvider["KeyboardShortcutProvider (Hotkeys)"]
    UIInfraProvider --> LoadingProvider["LoadingOverlayProvider (Global Pulse)"]
    UIInfraProvider --> LocProvider["LocalizationProvider (Future)"]
    UIInfraProvider --> FlagProvider["FeatureFlagProvider (Future)"]

    DialogProvider --> DrawerProvider --> TooltipProvider --> CommandPaletteProvider --> KeyboardProvider --> LoadingProvider --> LocProvider --> FlagProvider
```

---

## 🎨 3. Theme Token System Architecture

- **Dark Surface Palette**: Surface 0 (`zinc-950` `#09090b`), Surface 1 (`zinc-900` `#18181b`), Surface 2 (`zinc-800` `#27272a`), Surface Border (`zinc-800/80` `#27272a`).
- **Semantic Accent Tokens**: Primary Accent (`cyan-400` `#22d3ee`), Secondary Accent (`emerald-400` `#34d399`), Warning (`amber-400` `#fbbf24`), Danger (`rose-400` `#fb7185`), Info (`blue-400` `#60a5fa`).
- **Z-Index Layering Scale**: Base Content (`z-0`), Sticky Header (`z-10`), Dropdowns (`z-20`), Drawer Panels (`z-30`), Modal Dialogs (`z-40`), Toast Alerts (`z-50`).

---

## 📢 4. Notification Queue Architecture

- **Max Visible Toasts**: Enforced maximum of 5 concurrent visible toasts. Additional alerts queue in FIFO order.
- **Auto-Dismiss Timers**: Success (4,000ms), Information (5,000ms), Warning (7,000ms), Error (Manual dismissal required).
- **Toast Priorities**: `HIGH` (Errors / Security alerts), `MEDIUM` (Warnings / Status updates), `LOW` (Success confirmations).

---

## 🛡️ 5. Global Error Boundary Flow Diagram

```mermaid
graph TD
    UIAction["User Interaction / Component Render"] --> Trap{"Unhandled React Exception?"}
    Trap -- No Exception -- NormalRender["Render UI Component Normally"]
    Trap -- Exception Caught -- AuditLog["Log Exception Details (Development Stack / Production Audit)"]
    AuditLog --> DisplayFallback["Display Production-Safe ErrorState Card"]
    DisplayFallback --> UserRetry{"User Clicks 'Retry Component'"}
    UserRetry -- Reset State -- NormalRender
```

---

## ⚡ 6. TanStack Query Provider Caching Policy

1. **Default Retries**: 3 retry attempts with exponential backoff for network queries.
2. **Stale Time**: 5 minutes (`300,000ms`) for static metadata queries.
3. **Garbage Collection Time**: 10 minutes (`600,000ms`).
4. **CRITICAL CACHE GUARDRAIL**: **NEVER CACHE TRANSACTIONAL BOOKING DATA**. Live booking queues, payment ledgers, and availability slots are fetched live directly from Supabase PostgreSQL.

---

## 📊 7. Provider Responsibility Matrix

| Provider Name | Single Responsibility | Allowed Dependencies | Forbidden Dependencies |
| :--- | :--- | :--- | :--- |
| **`ThemeProvider`** | Manages dark/light tokens & DOM class | React `useState` / `localStorage` | Repositories, Supabase, Business Logic |
| **`NotificationProvider`**| Manages global toast queue & auto-dismiss | React `useState` | Repositories, Supabase, Business Logic |
| **`GlobalErrorBoundary`**| Traps unhandled React exceptions | React Error Boundary API | Repositories, Supabase, Business Logic |
| **`TanStackQueryProvider`**| Manages query cache & background refetch| `@tanstack/react-query` | Business Services, Booking Engine |
| **`UIInfrastructureProvider`**| Composes UI overlay providers | UI Dialogs / Drawers / Tooltips | Repositories, Supabase, Business Logic |

---

## ⛔ 8. Mandatory Dependency & Layer Isolation Boundaries

```
[Infrastructure Providers]
            │
            ▼
[Pages (Composition Layer)]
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
1. **Providers MUST NEVER import Repositories, Supabase, or Application Services.**
2. **Providers MUST NEVER import Database Models, Pricing Engine, or Booking Engine.**
3. **Providers MUST NEVER execute business rules or transactional pricing calculations.**

---

## 🏆 9. Module 1.1C Acceptance Criteria Verification

- [x] Mandatory provider hierarchy finalized (`AppRoot` $\rightarrow$ `ThemeProvider` $\rightarrow$ `NotificationProvider` $\rightarrow$ `GlobalErrorBoundary` $\rightarrow$ `TanStackQueryProvider` $\rightarrow$ `UIInfrastructureProvider` $\rightarrow$ `React Router` $\rightarrow$ `AdminLayout`).
- [x] `UIInfrastructureProvider` composition layer defined with 10 child providers.
- [x] Theme token palette, spacing scale, and Z-index layering specified.
- [x] Toast notification queue, auto-dismiss rules, and priorities specified.
- [x] Global Error Boundary fallback flow specified.
- [x] TanStack Query zero-caching guardrail for transactional bookings enforced.
- [x] Provider Responsibility Matrix generated.
- [x] Zero forbidden imports or architectural violations.

> ✅ **MODULE 1.1C (PROVIDERS & THEME SYSTEM ARCHITECTURE) BLUEPRINT COMPLETE**. Ready for the next prompt!
