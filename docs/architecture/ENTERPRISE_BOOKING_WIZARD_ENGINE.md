# 🧙 Phase 2.5D — Enterprise Booking Wizard Engine Documentation (BKW-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (Core Orchestration Engine)
- **Primary Objective**: Provide a 12-step guest service booking wizard (`src/pages/BookingWizardPage.tsx`) that orchestrates all platform engines without containing embedded business logic or database writes prior to advance payment confirmation.

---

## 🏛️ 1. 12-Step Booking Wizard Stepper Sequence

```mermaid
graph TD
    Step1["Step 1: Select Service"] --> Step2["Step 2: Select Category"]
    Step2 --> Step3["Step 3: Select Package"]
    Step3 --> Step4["Step 4: Configure Dynamic Attributes"]
    Step4 --> Step5["Step 5: Live Pricing Pipeline"]
    Step5 --> Step6["Step 6: Apply Coupon / Promo Code"]
    Step6 --> Step7["Step 7: Select Date & Time Slot"]
    Step7 --> Step8["Step 8: Final Availability Validation"]
    Step8 --> Step9["Step 9: Guest Information"]
    Step9 --> Step10["Step 10: Booking Summary Review"]
    Step10 --> Step11["Step 11: Advance Deposit Payment (25%)"]
    Step11 --> Step12["Step 12: Booking Confirmation & Tracking Token"]

    subgraph Output ["Confirmed Record Generation"]
        No["Booking No: NXD-YYYYMMDD-XXXXXX"]
        Token["Tracking Token: trk_xxxxxxxx"]
        Snapshot["Immutable JSON Snapshot Saved"]
    end

    Step12 --> Output
```

---

## 🔒 2. Build & Verification Status

- **File Created**: [`src/pages/BookingWizardPage.tsx`](file:///d:/NexDoor/src/pages/BookingWizardPage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 3. Recommendations for Phase 2.5E (Order Lifecycle Engine & Tracking Console)

1. **Phase 2.5E Target**: Implement Guest Order Tracking page (`/track`) and Admin Dispatcher Console.
