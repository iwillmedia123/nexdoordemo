# ADR-011: Development Adapters & Local Repositories

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Implement local development repositories (`LocalServiceRepository`, `LocalBookingRepository`, `LocalCustomerRepository`, etc.) in `src/infrastructure/repositories/mock/` reading exclusively from `src/mock/`. Reserve the term "Mock" strictly for automated unit tests.

## 💡 Context
Enables building, running, and testing the full web application locally without needing live backend server connections or API credentials.

## 🚀 Rationale & Advantages
- Complete offline local developer experience.
- Full UI/UX functionality during architecture validation.
