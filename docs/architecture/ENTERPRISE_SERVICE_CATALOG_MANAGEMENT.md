# 🧹 Phase 2.5C — Enterprise Service Catalog Management Documentation (SCM-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (First Admin Functional Module)
- **Primary Objective**: Provide an enterprise Service Catalog Management interface for administrators to create, update, publish, archive, and monitor service readiness without modifying database schemas or bypassing backend application services.

---

## 🏛️ 1. Module Component & Data Flow Diagram

```mermaid
graph TD
    UI["ServiceCatalogPage (React)"] --> Layout["AdminLayout"]

    subgraph UIComposition ["Page Composition Layer"]
        Header["PageHeader (Title + Create CTA)"]
        Metrics["MetricCard Grid (4 KPI Widgets)"]
        Health["ServiceConfigHealth (Readiness Status)"]
        Toolbar["PageToolbar (Search + Status Filter)"]
        Table["AdminDataTable (Services List)"]
        Modal["ModalDialog (Create/Edit Form)"]
        Confirm["ConfirmationDialog (Archive Action)"]
      
        Header --> Metrics --> Health --> Toolbar --> Table --> Modal --> Confirm
    end

    subgraph ServiceLayer ["Backend Service Layer (CQRS Lite)"]
        AppService["AdminApplicationService"]
        QueryService["AdminQueryService"]
        UseCases["Service Catalog Use Cases"]

        Table --> QueryService
        Modal --> AppService --> UseCases
    end

    subgraph Database ["Database Store (Supabase)"]
        DB[("services & service_categories tables")]
        UseCases --> DB
        QueryService --> DB
    end
```

---

## 🔄 2. Service Lifecycle State Transitions

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> CONFIGURATION_IN_PROGRESS: Add Categories / Attributes
    CONFIGURATION_IN_PROGRESS --> READY_FOR_REVIEW: Complete Rules
    READY_FOR_REVIEW --> PUBLISHED: Admin Publish
    PUBLISHED --> TEMPORARILY_UNAVAILABLE: Maintenance Pause
    TEMPORARILY_UNAVAILABLE --> PUBLISHED: Resume Offering
    PUBLISHED --> ARCHIVED: Soft Delete
    DRAFT --> ARCHIVED: Soft Delete
    ARCHIVED --> DRAFT: Restore
```

---

## 📊 3. Service Configuration Health Component

The `ServiceConfigHealth` placeholder component displays integration readiness for each service vertical (*House Cleaning*, *Laundry*, *Car Wash*) across 6 sub-domains:
1. **Categories**: Status `configured` | `pending` | `missing`.
2. **Attributes**: Status `configured` | `pending` | `missing`.
3. **Packages**: Status `configured` | `pending` | `missing`.
4. **Pricing Matrix**: Status `configured` | `pending` | `missing`.
5. **Promotions**: Status `configured` | `pending` | `missing`.
6. **Availability**: Status `configured` | `pending` | `missing`.

---

## 🔒 4. Build & Verification Status

- **File Created**: [`src/pages/admin/ServiceCatalogPage.tsx`](file:///d:/NexDoor/src/pages/admin/ServiceCatalogPage.tsx).
- **Component Added**: [`src/components/admin/ServiceConfigHealth.tsx`](file:///d:/NexDoor/src/components/admin/ServiceConfigHealth.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 5. Recommendations for Phase 2.5C.2 (Category & Attribute Management)

1. **Phase 2.5C.2 Target**: Implement Category Management (`service_categories`) and Attribute Management (`service_attributes`, `service_attribute_values`) admin UI views.
