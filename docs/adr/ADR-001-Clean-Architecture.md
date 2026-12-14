# ADR-001: Clean Architecture Layering & Dependency Inversion

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Adopt strict Clean Architecture for NEXDOOR, organizing source code into 4 distinct layers:
1. **Presentation Layer (`src/features/`, `src/pages/`, `src/components/`)**: React UI elements.
2. **Application Layer (`src/application/`)**: DTOs, Mappers, Service Contracts, and Use Cases.
3. **Domain Layer (`src/domain/`)**: Entities, Value Objects, Repository Contracts, Provider Contracts.
4. **Infrastructure Layer (`src/infrastructure/`)**: Development Adapters, Registries, DI.

## 💡 Context
The initial codebase directly mixed UI state with static dataset objects. Scaling to backend integration required establishing strict architectural boundaries.

## 🔄 Alternatives Considered
- *Monolithic Layering*: Combining UI and API calls inside components. (Rejected due to tight coupling).
- *Modular Feature-First*: Grouping by feature without domain layers. (Rejected due to cross-feature domain leakage).

## 🚀 Rationale & Advantages
- **Unidirectional Dependency Rule**: Presentation ➔ Application ➔ Domain Contracts ➔ Infrastructure.
- **Backend Swappability**: Zero presentation code changes required when transitioning from local adapters to Supabase.

## ⚖️ Trade-offs & Consequences
- Requires explicit DTO mapping between presentation and domain layers.
