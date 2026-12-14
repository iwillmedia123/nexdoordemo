# ⚙️ Phase 2.7 — Enterprise Configuration Center Documentation (CFG-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (System Settings & Feature Toggle Layer)
- **Primary Objective**: Provide a centralized Enterprise Configuration Center (`src/pages/admin/ConfigurationCenterPage.tsx`) for administrators to manage general platform settings, financial tax parameters (18% GST), 25% deposit rules, booking reference prefixes (`NXD-`, `TRK-`), availability working hours, and module feature toggles without code deployments.

---

## 🏛️ 1. Configuration Hierarchy & Component Flow Diagram

```mermaid
graph TD
    UI["ConfigurationCenterPage (React)"] --> Layout["AdminLayout"]

    subgraph ConfigModules ["Configuration Sub-Modules"]
        General["1. General Settings (Company Name, Timezone, Currency)"]
        Financial["2. Financial Settings (18% GST, 25% Deposit, UPI/Cash)"]
        Booking["3. Booking Settings (Prefixes NXD- & TRK-)"]
        Availability["4. Availability Settings (Working Hours 08-08)"]
        Toggles["5. Feature Toggle Center (Guest Tracking, Coupons, BI)"]

        General --> Financial --> Booking --> Availability --> Toggles
    end

    subgraph Readiness ["Configuration Health Layer"]
        Health["ServiceConfigHealth Indicator"]
        Toggles --> Health
    end
```

---

## 📊 2. Feature Toggle Inventory

| Feature Toggle Name | Initial Status | Purpose & Behavior |
| :--- | :--- | :--- |
| **Guest Order Tracking** | `ENABLED` | Enables `/track` guest tracking portal access. |
| **Coupon Engine** | `ENABLED` | Enables promotional coupon code validation at checkout. |
| **25% Advance Deposit** | `ENABLED` | Enforces 25% advance deposit collection prior to booking confirmation. |
| **Executive BI Dashboard** | `ENABLED` | Displays 5-layer BI dashboard in admin panel. |
| **WhatsApp Notifications** | `COMING_SOON` | Automated WhatsApp messaging integration. |

---

## 🔒 3. Build & Verification Status

- **File Created**: [`src/pages/admin/ConfigurationCenterPage.tsx`](file:///d:/NexDoor/src/pages/admin/ConfigurationCenterPage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 4. Recommendations for Phase 2.8 (Platform Production Hardening & Delivery)

1. **Phase 2.8 Target**: End-to-End Test Suite Execution, Build Optimization, Production Deployment Readiness, and Final Delivery.
