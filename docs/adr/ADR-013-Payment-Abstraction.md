# ADR-013: Gateway-Agnostic Payment & Refund Abstraction

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Decouple payment processing via `IPaymentProvider` exposing `createOrder`, `verifyPayment`, `capturePayment`, `refundPayment`, and `generateInvoice`. In development, `LocalPaymentProvider` handles simulated transactions.

## 💡 Context
Connecting Razorpay SDK directly to checkout UI components creates tight coupling and hampers local offline testing.

## 🚀 Rationale & Advantages
- Seamless swapping between `LocalPaymentProvider` and `RazorpayPaymentProvider`.
- Secure server-side signature verification flow.
