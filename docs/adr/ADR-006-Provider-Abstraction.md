# ADR-006: Vendor-Agnostic Provider Abstractions

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Define vendor-agnostic provider contracts in `src/domain/providers/`:
- `IPaymentProvider` (hides Razorpay / Stripe)
- `ICacheProvider` (hides Redis / Memory)
- `IStorageProvider` (hides Supabase Storage / S3)
- `INotificationProvider` (hides Twilio / Resend)
- `IAuthProvider` (hides Supabase Auth / Auth0)
- `IMapsProvider` (hides Google Maps / MapmyIndia)
- `ISearchProvider` (hides Algolia / MeiliSearch)
- `ILogger` (hides Console / Winston)

## 💡 Context
Directly importing third-party SDKs (Razorpay, Supabase Auth) into application logic creates vendor lock-in.

## 🚀 Rationale & Advantages
- Decouples core business logic from third-party vendor SDKs.
- Allows switching vendors by implementing a new adapter without touching application code.
