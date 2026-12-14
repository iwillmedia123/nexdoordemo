# ADR-008: Single-Responsibility Command/Query Use Cases

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Implement Command and Query Use Cases in `src/application/use-cases/`. Each Use Case class must expose exactly one public `execute()` method and return a `Result<T>` or `Promise<Result<T>>`.

## 💡 Context
Business workflows (pricing estimate, booking submission, coupon validation) require strict orchestration without throwing unhandled runtime exceptions.

## 🚀 Rationale & Advantages
- Single Responsibility Principle (SRP) per use case.
- Result Monad Pattern handles expected failures cleanly without throwing uncaught exceptions.
