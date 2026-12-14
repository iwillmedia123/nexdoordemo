# 🛣️ Module 1.1B — Routing & Navigation Architecture Blueprint (M1.1B-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise React Engineer & Senior Frontend Architect
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code architectural routing and navigation specification for Module 1.1B, defining route hierarchies, route metadata tables, navigation state persistence rules, deep linking specs, route guards, error fallbacks, and layer isolation boundaries.

---

## 🏛️ 1. Complete Route Hierarchy Diagram

```mermaid
graph TD
    Root["App Router Root ('/')"] --> PublicGroup["Public Routes Group"]
    Root --> AdminGroup["Admin Protected Group ('/admin')"]
    Root --> ErrorGroup["Error & Fallback Routes Group"]

    subgraph PublicRoutes ["Public Guest Space"]
        Home["'/' - Customer Landing Page"]
        Wizard["'/booking' - 12-Step Guest Booking Wizard"]
        Track["'/track' - Passwordless Guest Order Tracking"]
    end

    subgraph AdminRoutes ["Enterprise Admin Suite"]
        AdminGroup --> Dash["'/admin/dashboard' - Executive BI Dashboard"]
        AdminGroup --> Services["'/admin/services' - Service Catalog Management"]
        AdminGroup --> Categories["'/admin/categories' - Category Management"]
        AdminGroup --> Attributes["'/admin/attributes' - Dynamic Attribute Engine"]
        AdminGroup --> Packages["'/admin/packages' - Package Management Engine"]
        AdminGroup --> Pricing["'/admin/pricing' - 10-Stage Pricing Pipeline"]
        AdminGroup --> Availability["'/admin/availability' - Availability Engine"]
        AdminGroup --> Queue["'/admin/bookings' - Operations Center Queue"]
        AdminGroup --> Config["'/admin/configuration' - Configuration Center"]
        AdminGroup --> Security["'/admin/security' - Security & Audit Center"]
        AdminGroup --> Comms["'/admin/communication' - Communication Center"]
    end

    subgraph ErrorRoutes ["Fallback Error Handlers"]
        E404["'*' - 404 Page Not Found"]
        E403["'/403' - 403 Forbidden"]
        E500["'/500' - 500 System Error"]
    end

    PublicGroup --> PublicRoutes
    ErrorGroup --> ErrorRoutes
```

---

## 📊 2. Enterprise Route Metadata Table

| Route Path | Route Name | Page Title | Breadcrumb Label | Sidebar Label | Icon | Permission Placeholder | Health Support |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `/admin/dashboard` | `Dashboard` | Executive Dashboard | Executive BI | Dashboard | 📊 | `VIEW_REPORTS` | `Configured` |
| `/admin/services` | `Services` | Service Catalog | Catalog | Service Catalog | 🧹 | `MANAGE_SERVICES` | `Configured` |
| `/admin/categories` | `Categories` | Category Management | Categories | Category Engine | 📁 | `MANAGE_SERVICES` | `Configured` |
| `/admin/attributes` | `Attributes` | Dynamic Attributes | Attributes | Dynamic Attributes | ⚙️ | `MANAGE_SERVICES` | `Configured` |
| `/admin/packages` | `Packages` | Package Management | Packages | Package Engine | 📦 | `MANAGE_SERVICES` | `Configured` |
| `/admin/pricing` | `Pricing` | Pricing Pipeline | Pricing Matrix | Pricing Pipeline | 💰 | `MANAGE_PRICING` | `Configured` |
| `/admin/availability`| `Availability`| Availability Engine | Availability | Availability Rules | ⏰ | `MANAGE_AVAILABILITY`| `Configured` |
| `/admin/bookings` | `Bookings` | Operations Center | Operations Queue | Operations Center | 📅 | `MANAGE_BOOKINGS` | `Configured` |
| `/admin/configuration`|`Config` | System Settings | Configuration | System Config | ⚙️ | `MANAGE_CONFIG` | `Configured` |
| `/admin/security` | `Security` | Security & Governance | Audit Trail | Security & Audit | 🔐 | `MANAGE_SECURITY` | `Configured` |
| `/admin/communication`|`Comms` | Communication Center | Templates | Communication Center| 📢 | `MANAGE_COMMS` | `Configured` |

---

## 🧭 3. Navigation Behavior & State Persistence

- **Collapsible Sidebar**: Toggle state persisted in `localStorage` key `nexdoor_admin_sidebar_collapsed`.
- **Automatic Breadcrumb Generation**: Pure metadata-driven breadcrumb resolver reading the active route hierarchy (`Admin / Operations Queue / Booking Workspace`).
- **URL Parameter & Filter Persistence**: Table filters, search terms, and page numbers sync bi-directionally with URL query parameters (`?status=IN_PROGRESS&page=1&search=NXD`).
- **Drawer & Modal Deep Linking**: Opening workspace drawers syncs URL query parameters (`?workspace=bkg_101`).

---

## 🛡️ 4. Route Guard Architecture

```mermaid
graph TD
    Navigation["Route Request"] --> GuardAuth{"Auth Guard (Session Check)"}
    GuardAuth -- Denied -- LoginRedirect["Redirect to Login Placeholder"]
    GuardAuth -- Allowed -- GuardFeature{"Feature Flag Guard"}
    GuardFeature -- Disabled -- MaintRedirect["Redirect to Feature Disabled Screen"]
    GuardFeature -- Enabled -- GuardPerm{"Permission Guard (RBAC Check)"}
    GuardPerm -- Denied -- E403Redirect["Redirect to 403 Forbidden"]
    GuardPerm -- Allowed -- RenderPage["Render Admin Page Container"]
```

---

## ⛔ 5. Mandatory Layer Import Boundaries

```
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
1. **Pages & Navigation Components MUST NEVER import Repositories or Supabase.**
2. **Components MUST NEVER import Application Services or Pricing Logic.**
3. **React Hooks MUST NEVER import JSX UI controls.**
4. **Repositories MUST NEVER import React components.**

---

## 🏆 6. Module 1.1B Sign-Off

> ✅ **MODULE 1.1B (ROUTING & NAVIGATION ARCHITECTURE) BLUEPRINT COMPLETE**. Ready for the next prompt!
