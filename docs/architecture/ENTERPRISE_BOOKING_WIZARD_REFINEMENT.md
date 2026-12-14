# 🧙 Phase 2.5D — Enterprise Booking Wizard Refinement Documentation (BKW-R1)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: ARCHITECTURE REFINED & FROZEN
- **Primary Objective**: Refine booking creation sequence order, non-sequential human-friendly booking reference numbers (`NXD-YYMMDD-XXXX`), secure guest tracking tokens (`TRK-XXXXXXXX`), immutable booking snapshot data structures, pricing explanation models, and pricing audit references.

---

## 🏛️ 1. Refined Booking Creation Sequence Order

```mermaid
graph TD
    Pay["1. Payment Success (25% Deposit Received)"] --> Create["2. Create Booking Record (Internal UUID)"]
    Create --> Ref["3. Generate Booking Reference (NXD-YYMMDD-XXXX)"]
    Ref --> Snapshot["4. Generate Immutable Booking Snapshot"]
    Snapshot --> Token["5. Generate Secure Tracking Token (TRK-XXXXXXXX)"]
    Token --> ConfirmUI["6. Display Booking Confirmation View"]
```

---

## 🔑 2. Reference & Token Format Specifications

| Parameter | Format Pattern | Example Output | Purpose & Key Features |
| :--- | :--- | :--- | :--- |
| **Internal Primary Key** | UUID v4 | `bkg_x9f2k4m1n` | Database primary key (never exposed to customers). |
| **Human Booking Ref** | `NXD-YYMMDD-XXXX` | `NXD-260806-A72F` | Non-sequential, short, phone-friendly reference. |
| **Guest Tracking Token** | `TRK-XXXXXXXX` | `TRK-W8P4L2ZM` | Secure tracking token for guest order portal. |
| **Pricing Audit Ref** | `PRC-YYMMDD-XXXXXX` | `PRC-260806-000123` | Audit reference linking to pricing matrix version. |

---

## 📊 3. Pricing Explanation Model Structure

```typescript
export interface PricingExplanationLineItem {
  label: string;
  amount: number;
  type: 'base' | 'attribute' | 'addon' | 'discount' | 'tax' | 'total' | 'deposit';
}
```

Line-item breakdown elements:
1. Base Package Rate: `₹1,999`
2. Attribute Modifier (3 BHK): `+₹500`
3. Coupon Discount (`WELCOME20`): `-₹500`
4. GST (18%): `+₹359.82`
5. Advance Deposit (25%): `₹589.71`
6. Balance Due (On-Site): `₹1,769.11`

---

## 🔒 4. Build & Verification Status

- **File Updated**: [`src/pages/BookingWizardPage.tsx`](file:///d:/NexDoor/src/pages/BookingWizardPage.tsx).
- **Zero Schema Changes**: Reused existing frozen tables with 0 database modifications.

---

## 🔮 5. Recommendations for Phase 2.5E (Order Lifecycle Engine & Dispatcher Console)

1. **Phase 2.5E Target**: Implement Guest Order Tracking page (`/track`) and Admin Dispatcher Console.
