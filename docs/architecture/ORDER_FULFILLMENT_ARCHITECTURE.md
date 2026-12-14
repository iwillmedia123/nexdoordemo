# 📦 Phase 2.4A — Order Fulfillment & Booking Lifecycle Architecture (OFA-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: ARCHITECTURE APPROVED (Design Phase)
- **Primary Objective**: Design the end-to-end guest booking fulfillment workflow, state transition matrix, guest tracking token strategy, admin dispatch lifecycle, offline payment adjustment engine, and notification hooks prior to database implementation in Phase 2.4B.

---

## 🏛️ 1. Order Fulfillment Architecture Diagram

```mermaid
graph TD
    subgraph Customer ["Customer Guest Journey"]
        Guest["Guest Selection (Service / Package / Attributes)"]
        Estimate["Pricing Engine & Promo Calculation"]
        Checkout["Guest Checkout (Name, Phone, Address)"]
        AdvancePay["Advance Payment (Razorpay API)"]
        Tracking["Guest Tracking Portal (Booking # + Phone)"]
    end

    subgraph CoreEngine ["Order Fulfillment Engine"]
        Generator["Booking Number & Token Generator"]
        StateMachine["Fulfillment State Machine"]
        Dispatch["Team Assignment Engine"]
        BillEngine["Final Bill Adjustment Engine"]
    end

    subgraph Admin ["Admin & Professional Workflow"]
        AdminReview["Admin Review & Approval"]
        TeamAssign["Assign Professional / Team"]
        ServiceExec["Start & Complete Service On-Site"]
        OfflineCollect["Record Balance Payment (Cash/UPI)"]
        CloseOrder["Close Order"]
    end

    Guest --> Estimate --> Checkout --> AdvancePay
    AdvancePay -- Payment Success --> Generator
    Generator --> StateMachine
    StateMachine --> AdminReview
    AdminReview --> TeamAssign --> ServiceExec --> BillEngine --> OfflineCollect --> CloseOrder
    StateMachine <--> Tracking
```

---

## 🔄 2. Order Status State Machine & Transition Matrix

The booking lifecycle is governed by a strict, deterministic State Machine with 17 distinct status states:

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> AWAITING_ADVANCE_PAYMENT: Initiate Checkout
    AWAITING_ADVANCE_PAYMENT --> PAYMENT_SUCCESS: Advance Paid
    AWAITING_ADVANCE_PAYMENT --> PAYMENT_FAILED: Payment Failed
    AWAITING_ADVANCE_PAYMENT --> EXPIRED: Timeout (30 Mins)
    PAYMENT_FAILED --> AWAITING_ADVANCE_PAYMENT: Retry Payment

    PAYMENT_SUCCESS --> CONFIRMED: Auto-Confirm
    CONFIRMED --> UNDER_REVIEW: Admin Queue
    UNDER_REVIEW --> TEAM_ASSIGNED: Assign Professional
    TEAM_ASSIGNED --> ON_THE_WAY: Dispatch Partner
    ON_THE_WAY --> SERVICE_STARTED: Arrive On-Site
    SERVICE_STARTED --> SERVICE_COMPLETED: Job Completed

    SERVICE_COMPLETED --> FINAL_BILL_GENERATED: Calculate Balance
    FINAL_BILL_GENERATED --> BALANCE_PAYMENT_PENDING: Present Bill
    BALANCE_PAYMENT_PENDING --> PAYMENT_RECEIVED: Collect Cash/UPI
    PAYMENT_RECEIVED --> COMPLETED: Close Order

    CONFIRMED --> RESCHEDULED: Reschedule Request
    RESCHEDULED --> CONFIRMED: Slot Confirmed

    CONFIRMED --> CANCELLED: Customer/Admin Cancel
    UNDER_REVIEW --> CANCELLED: Admin Cancel
    CANCELLED --> [*]
    COMPLETED --> [*]
```

### State Transition Matrix Table

| Current Status | Target Status | Triggering Action | Allowed Actor | Transition Conditions |
| :--- | :--- | :--- | :--- | :--- |
| `DRAFT` | `AWAITING_ADVANCE_PAYMENT` | Submit Booking | Guest Customer | Valid service, package & address payload. |
| `AWAITING_ADVANCE_PAYMENT` | `PAYMENT_SUCCESS` | Razorpay Webhook | Payment Provider | Signature verified; advance deposit matched. |
| `AWAITING_ADVANCE_PAYMENT` | `EXPIRED` | 30-Min Cron Expiry | System Cron | Slot released back to availability pool. |
| `PAYMENT_SUCCESS` | `CONFIRMED` | System Event | System | Booking reference & tracking token assigned. |
| `CONFIRMED` | `UNDER_REVIEW` | Queue Dispatch | Admin / System | Added to branch admin dispatch queue. |
| `UNDER_REVIEW` | `TEAM_ASSIGNED` | Assign Partner | Admin | Professional ID & team assigned. |
| `TEAM_ASSIGNED` | `ON_THE_WAY` | Dispatch Start | Professional | GPS tracking initiated. |
| `ON_THE_WAY` | `SERVICE_STARTED` | Start Job | Professional | Customer OTP / PIN verification on-site. |
| `SERVICE_STARTED` | `SERVICE_COMPLETED` | Complete Job | Professional | Proof of work before/after photos captured. |
| `SERVICE_COMPLETED` | `FINAL_BILL_GENERATED` | Audit Adjustments | Admin / Partner | Additional scope or add-on costs factored in. |
| `FINAL_BILL_GENERATED` | `BALANCE_PAYMENT_PENDING` | Present Summary | Partner / System | Total cost minus advance deposit computed. |
| `BALANCE_PAYMENT_PENDING` | `PAYMENT_RECEIVED` | Collect Payment | Partner / Admin | Cash, UPI, GPay, PhonePe, or Card recorded. |
| `PAYMENT_RECEIVED` | `COMPLETED` | Close Order | Admin / System | Invoice issued; customer review link sent. |

---

## 🏷️ 3. Booking Number & Tracking Token Strategy

### Booking Number Pattern (`NXD-YYYYMMDD-XXXXXX`)
- **Format**: `NXD-` + `YYYYMMDD` + `-` + `6-digit sequence` (e.g., `NXD-20260806-000128`).
- **Guarantees**:
  - **Human-Friendly**: Easy to communicate over phone/WhatsApp support.
  - **Searchable**: Includes date prefix for instant log lookup.
  - **Multi-City Ready**: Sequence is generated per region or cluster.

### Tracking Token Strategy
- Every booking generates a 32-character cryptographically secure URL token (`tracking_token`).
- **Guest Tracking Portal**:
  - URL: `https://nexdoor.in/track?token=trk_9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c`
  - Fallback Lookup: `Booking Number` + `Customer Mobile Number`.
  - Zero login/password requirement.

---

## 💵 4. Offline Balance Payment Adjustment Engine

Since NEXDOOR collects advance deposits online (Razorpay) and remaining balances on-site:

$$\text{Remaining Balance} = (\text{Base Price} + \text{Addons} + \text{On-Site Additions} - \text{Discount}) + \text{GST} - \text{Advance Deposit Paid}$$

### Offline Payment Record Payload
```json
{
  "payment_method": "UPI_GPAY",
  "amount_collected": 1850.00,
  "collected_by_employee_id": "emp_98765",
  "collection_time": "2026-08-06T14:30:00Z",
  "transaction_reference": "UPI/328901849102/GPAY",
  "notes": "Balance collected post-cleaning verification"
}
```
Supported methods: `CASH`, `UPI_GPAY`, `UPI_PHONEPE`, `UPI_PAYTM`, `CARD_POS`, `NET_BANKING`.

---

## 📱 5. Multi-Channel Notification Strategy (WhatsApp, SMS, Email)

Notifications trigger automatically on status transitions without blocking UI execution:

| State Transition | WhatsApp Template | SMS Message | Email Notification |
| :--- | :--- | :--- | :--- |
| `PAYMENT_SUCCESS` $\rightarrow$ `CONFIRMED` | Booking Confirmed + Tracking URL | Booking NXD-XXXX Confirmed. Track at link. | Invoice PDF + Booking Details. |
| `TEAM_ASSIGNED` | Partner Details + Arrival Window | Partner Assigned. Arriving at HH:MM. | Partner Profile + Contact Info. |
| `ON_THE_WAY` | Live Partner Location Link | Partner is on the way. | Live Location Alert. |
| `SERVICE_COMPLETED` | Bill Summary + Balance Amount | Service Done. Balance Due: ₹XXXX. | Detailed Service Breakdown. |
| `COMPLETED` | Thank You + Rate Service Link | Thanks for choosing NEXDOOR. Rate us! | Final Tax Invoice PDF. |

---

## 🔮 6. Recommendations for Phase 2.4B (Booking Database Implementation)

1. **Phase 2.4B Target Tables**:
   - `bookings`: Master booking header (`booking_number`, `tracking_token`, `status`, `customer_phone`, `advance_amount`, `total_amount`).
   - `booking_items`: Selected service, category, and package line items.
   - `booking_attributes`: Selected attribute values (`BHK_2`, `SUV`, `WEIGHT_5KG`).
   - `booking_status_history`: Audit log tracking every status change timestamp and actor.
   - `offline_payment_records`: Collection log for Cash/UPI balance payments.
2. **Customer Identity**: Store guest profile details directly in `bookings` (`guest_name`, `guest_phone`, `guest_email`, `guest_address_jsonb`) to support 100% guest checkout without requiring customer accounts.
