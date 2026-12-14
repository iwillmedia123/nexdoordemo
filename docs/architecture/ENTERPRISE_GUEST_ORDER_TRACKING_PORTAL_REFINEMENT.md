# 🔍 Phase 2.5F — Enterprise Guest Tracking Portal Refinement Documentation (TRK-R1)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: ARCHITECTURE REFINED & FROZEN
- **Primary Objective**: Refine the presentation architecture of the Guest Order Tracking Portal (`src/pages/GuestOrderTrackingPage.tsx`) with visual progress steppers, estimated arrival cards, customer support cards, responsive mobile layout prioritization, and strict PII security controls.

---

## 🏛️ 1. Mobile Priority Display Order Diagram

```mermaid
graph TD
    CurrentStatus["1. Current Status Card (Status Badge + Friendly Next Step)"] --> Stepper["2. Status Progress Stepper (Visual Stepper Steps)"]
    Stepper --> Arrival["3. Estimated Arrival Card (Date, Slot, Duration, Team Size)"]
    Arrival --> Summary["4. Booking Summary Card (Service, Package, Attributes)"]
    Summary --> Pricing["5. Pricing Explanation Card (Base Rate, GST, Advance Paid, Balance Due)"]
    Pricing --> Timeline["6. Chronological Audit Timeline"]
    Timeline --> Support["7. Customer Support Card (Phone + WhatsApp Placeholders)"]
```

---

## 🎨 2. Refined Component Inventory

| Component Name | Element Purpose | Key Features |
| :--- | :--- | :--- |
| **`Status Progress Stepper`** | Visual step progress indicator | Consumes `Booking Status History` (`✓ Confirmed` $\rightarrow$ `✓ Assigned` $\rightarrow$ `○ On The Way` $\rightarrow$ `○ Started` $\rightarrow$ `○ Completed`). |
| **`Estimated Arrival Card`** | Job timing card | Displays Date, Slot, Duration, Team Size with extension points for live GPS. |
| **`Customer Support Card`** | Help CTA card | Displays helpline phone, WhatsApp support trigger, and business hours. |
| **`Booking Summary Card`** | Immutable snapshot card | Compact view of service, category, package, and dynamic attributes. |
| **`Pricing Summary Card`** | Financial explanation card | Line-item breakdown of base rate, GST (18%), advance deposit, and balance due on-site. |

---

## 🔒 3. Build & Verification Status

- **File Updated**: [`src/pages/GuestOrderTrackingPage.tsx`](file:///d:/NexDoor/src/pages/GuestOrderTrackingPage.tsx).
- **Zero Schema Changes**: Reused existing frozen tables with 0 database modifications.

---

## 🔮 4. Recommendations for Phase 2.6 (Production Release & Hardening)

1. **Phase 2.6 Target**: Final Production Deployment Hardening, End-to-End Test Suite Execution, and Launch Readiness Verification.
