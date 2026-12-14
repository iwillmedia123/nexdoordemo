# ADR-010: Constructor Injection & Container Registries

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Enforce Constructor Injection across all Use Cases and Services (`erasableSyntaxOnly: true` compliant). Manage active instances through `RepositoryRegistry`, `ProviderRegistry`, and `UseCaseRegistry`.

## 💡 Context
Avoid heavy third-party IoC containers while keeping dependency injection lightweight and tree-shakable.

## 🚀 Rationale & Advantages
- Explicit constructor parameters make dependencies visible and mockable for testing.
- Zero runtime overhead from heavy reflection containers.
