# ⚙️ Phase 2.5C.3 — Enterprise Dynamic Attribute Engine Documentation (ATT-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (Third Admin Functional Module)
- **Primary Objective**: Provide a metadata-driven Dynamic Attribute Engine for administrators to configure booking form inputs, option values (`service_attribute_values`), UI attribute groupings, and pricing triggers without code deployments.

---

## 🏛️ 1. Attribute Hierarchy & Data Flow Diagram

```mermaid
graph TD
    Service["Service Catalog (services)"] --> Category["Service Category (service_categories)"]
    Category --> Group["UI Attribute Group (Property Details, Preferences)"]
    Group --> Attribute["Dynamic Attribute (service_attributes)"]
    Attribute --> Value["Attribute Option Values (service_attribute_values)"]

    subgraph Types ["Supported Control Types"]
        Select["Select Dropdown"]
        Radio["Radio Buttons"]
        Check["Checkbox Toggle"]
        Num["Number Counter"]
        Txt["Text Input"]
    end

    Attribute --> Types
    Value --> Pricing["Triggers Price Modifiers (Phase 2.3)"]
```

---

## 📊 2. Attribute UI Configuration & Readiness Health

The `ServiceConfigHealth` placeholder component tracks configuration readiness across 5 attribute sub-domains:
1. **Validation Rules**: Status `configured` | `pending` | `missing`.
2. **Option Values**: Status `configured` | `pending` | `missing`.
3. **Pricing Engine**: Status `configured` | `pending` | `missing`.
4. **Conditional Dependencies**: Status `pending` | `missing`.
5. **Visibility Controls**: Status `configured` | `pending` | `missing`.

---

## 🔒 3. Build & Verification Status

- **File Created**: [`src/pages/admin/AttributeManagementPage.tsx`](file:///d:/NexDoor/src/pages/admin/AttributeManagementPage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 4. Recommendations for Phase 2.5C.4 (Package & Feature Engine)

1. **Phase 2.5C.4 Target**: Implement Package Management (`service_packages`) and Package Feature Grouping (`package_feature_groups`, `package_features`) admin UI views.
