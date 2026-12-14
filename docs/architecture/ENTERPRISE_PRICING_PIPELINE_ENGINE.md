# 💰 Phase 2.5C.5 — Enterprise Pricing Pipeline Engine Documentation (PRC-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (Fifth Admin Functional Module)
- **Primary Objective**: Provide an enterprise 10-stage isolated Pricing Pipeline Engine for administrators to configure base rates (`pricing_matrix_items`), attribute adders, promotion discounts, GST rules (18%), deposit matrices (25%), and complete pricing transaction snapshots.

---

## 🏛️ 1. 10-Stage Pricing Pipeline Sequence Diagram

```mermaid
graph TD
    Stage1["Stage 1: Load Package"] --> Stage2["Stage 2: Load Base Price"]
    Stage2 --> Stage3["Stage 3: Apply Attribute Modifiers (BHK, Weight)"]
    Stage3 --> Stage4["Stage 4: Apply Package Rules"]
    Stage4 --> Stage5["Stage 5: Apply Optional Add-ons (Balcony)"]
    Stage5 --> Stage6["Stage 6: Apply Promotions / Coupons (WELCOME20)"]
    Stage6 --> Stage7["Stage 7: Calculate GST (Configurable 18%)"]
    Stage7 --> Stage8["Stage 8: Calculate Advance Payment (Configurable 25%)"]
    Stage8 --> Stage9["Stage 9: Calculate Remaining Balance"]
    Stage9 --> Stage10["Stage 10: Generate Pricing Summary & Transaction Snapshot"]

    subgraph Snapshot ["Immutable Snapshot Output"]
        Base["Base Price"]
        Attr["Attribute Charges"]
        Disc["Promotion Discount"]
        GST["GST Tax (18%)"]
        Grand["Grand Total"]
        Adv["Advance Deposit"]
        Bal["Remaining Balance (On-Site Payment)"]
    end

    Stage10 --> Snapshot
```

---

## 📊 2. Pricing Configuration Health Readiness Component

The `ServiceConfigHealth` placeholder component tracks configuration readiness across 6 pricing sub-domains:
1. **Base Pricing**: Status `configured` | `pending` | `missing`.
2. **Attribute Rules**: Status `configured` | `pending` | `missing`.
3. **Package Rules**: Status `configured` | `pending` | `missing`.
4. **Promotion Engine**: Status `configured` | `pending` | `missing`.
5. **GST Configuration**: Status `configured` | `pending` | `missing`.
6. **Advance Deposit Matrix**: Status `configured` | `pending` | `missing`.

---

## 🔒 3. Build & Verification Status

- **File Created**: [`src/pages/admin/PricingPipelinePage.tsx`](file:///d:/NexDoor/src/pages/admin/PricingPipelinePage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 4. Recommendations for Phase 2.5C.6 (Booking Operations & Dispatcher Console)

1. **Phase 2.5C.6 Target**: Implement Booking Operations Dashboard (`bookings`, `booking_services`, `booking_status_history`), Guest Tracking Token lookup, and Dispatcher Console.
