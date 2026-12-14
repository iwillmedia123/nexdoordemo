# 🔍 Phase 2.5F — Enterprise Guest Order Tracking Portal Documentation (TRK-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: IMPLEMENTED (Guest Customer Portal)
- **Primary Objective**: Provide a secure, passwordless Guest Order Tracking Portal (`src/pages/GuestOrderTrackingPage.tsx`) where customers inspect live booking status, team assignment, timeline audit events, and immutable snapshot details using dual validation (`Booking Reference` + `Guest Tracking Token`).

---

## 🏛️ 1. Dual Validation & Tracking Flow Diagram

```mermaid
graph TD
    InputRef["Booking Reference (NXD-260806-A72F)"] --> Validator{"Dual Validation Engine"}
    InputToken["Tracking Token (TRK-W8P4L2ZM)"] --> Validator

    Validator -- Invalid / Missing -- ErrorMessage["Return Error (Enforce Dual Credentials)"]
    Validator -- Match Success -- Snapshot["Fetch Immutable Snapshot & Audit Timeline"]

    Snapshot --> StatusCard["Current Status & Friendly Next Step Message"]
    Snapshot --> Timeline["Chronological Timeline (Confirmed -> Assigned -> Started -> Completed)"]
    Snapshot --> Details["Immutable Service & Financial Breakdown (Masked Phone + Balance Due)"]
```

---

## 🔒 2. Security & Data Protection Policy

1. **Zero Database UUID Exposure**: Only public reference `NXD-260806-A72F` and tracking token `TRK-W8P4L2ZM` are used. Internal primary keys are hidden.
2. **PII Masking**: Customer phone number is masked as `+91 ***** **210`. Email address is omitted.
3. **No Direct Online Payment**: Balance payments are collected manually on-site after service completion.

---

## 🔒 3. Build & Verification Status

- **File Created**: [`src/pages/GuestOrderTrackingPage.tsx`](file:///d:/NexDoor/src/pages/GuestOrderTrackingPage.tsx).
- **Zero Architecture Changes**: Reused existing frozen design tokens, layout hierarchy, and backend contracts with 0 schema edits.

---

## 🔮 4. Recommendations for Phase 2.6 (Production Release & Platform Hardening)

1. **Phase 2.6 Target**: Full Platform Hardening, End-to-End Integration Testing, and Production Deployment readiness.
