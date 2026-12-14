# ADR-009: Infrastructure Hexagonal Adapter Pattern

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Place all technical implementations inside `src/infrastructure/`. Repositories and Providers implement domain interfaces using the Hexagonal Adapter Pattern (`Ports & Adapters`).

## 💡 Context
The core application must remain completely unaware of whether data is provided by local datasets, Supabase SQL, or Redis caches.

## 🚀 Rationale & Advantages
- Infrastructure depends on Domain and Application, never the opposite.
- Clean isolation of database access logic.
