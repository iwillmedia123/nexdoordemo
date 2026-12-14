# ADR-005: Single-Point Startup Composition Root

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Acknowledge the Service Locator as an anti-pattern and replace it with a single-point Composition Root in `src/app/bootstrap/`:
- `ApplicationBootstrap.initialize()` handles startup registration once.
- `RepositoryRegistry`, `ProviderRegistry`, and `UseCaseRegistry` construct and freeze dependencies at application boot.
- All use cases receive dependencies via constructor injection.

## 💡 Context
Service Locator creates hidden dependencies and global mutable state, making testing difficult.

## 🚀 Rationale & Advantages
- Explicit dependency wiring during startup.
- Simplified unit testing via constructor injection.
