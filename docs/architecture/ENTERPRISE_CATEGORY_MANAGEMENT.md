# 📁 Phase 2.5C.2 — Enterprise Category Management Documentation (CAT-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (Second Admin Functional Module)
- **Primary Objective**: Provide an enterprise Category Management interface for administrators to create, update, publish, archive, and map categories under parent services (`services` $\rightarrow$ `service_categories`).

---

## 🏛️ 1. Module Component & Parent Service Relationship Diagram

```mermaid
graph TD
    Services["Parent Services (services)"] --> Categories["Service Categories (service_categories)"]

    subgraph ServicesCatalog ["Service Scope"]
        HC["House Cleaning"]
        LND["Laundry & Dry Cleaning"]
        CW["Car Wash & Detailing"]
    end

    subgraph CategoriesCatalog ["Category Variations"]
        HC --> Apt["Apartment Cleaning"]
        HC --> Villa["Villa Cleaning"]
        LND --> WashFold["Wash & Fold"]
        CW --> SUV["SUV Detailing"]
    end

    UI["CategoryManagementPage (React)"] --> Layout["AdminLayout"]
    UI --> Table["AdminDataTable"]
    UI --> Health["Category Config Health"]
    UI --> Modal["ModalDialog (Create/Edit)"]
```

---

## 🔄 2. Category Lifecycle State Transitions

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> READY: Map Attributes & Packages
    READY --> PUBLISHED: Admin Publish
    PUBLISHED --> TEMPORARILY_UNAVAILABLE: Pause Category
    TEMPORARILY_UNAVAILABLE --> PUBLISHED: Resume Category
    PUBLISHED --> ARCHIVED: Soft Delete
    ARCHIVED --> DRAFT: Restore
```

---

## 📊 3. Category Configuration Health Component

The `ServiceConfigHealth` placeholder component displays integration readiness for each category across 4 sub-domains:
1. **Attribute Readiness**: Status `configured` | `pending` | `missing`.
2. **Package Readiness**: Status `configured` | `pending` | `missing`.
3. **Pricing Matrix**: Status `configured` | `pending` | `missing`.
4. **Availability Profile**: Status `configured` | `pending` | `missing`.

---

## 🔒 4. Build & Verification Status

- **File Created**: [`src/pages/admin/CategoryManagementPage.tsx`](file:///d:/NexDoor/src/pages/admin/CategoryManagementPage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 5. Recommendations for Phase 2.5C.3 (Attribute Management Engine)

1. **Phase 2.5C.3 Target**: Implement Attribute Management (`service_attributes`, `service_attribute_values`) admin UI views.
