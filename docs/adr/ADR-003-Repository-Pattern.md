# ADR-003: Aggregate Root Repositories & Generic `IRepository`

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Adopt the Repository Pattern for all aggregate roots. Create a reusable generic interface `IRepository<TEntity, TCreateDTO, TUpdateDTO>` in `src/domain/repositories/IRepository.ts` exposing core CRUD operations: `findById`, `findMany`, `findAll`, `create`, `update`, `delete`, `exists`, `count`, `paginate`. Specialized domain repositories (`IServiceRepository`, `IBookingRepository`, etc.) extend `IRepository`.

## 💡 Context
Decoupling application logic from data storage implementations is essential for swapping local mock repositories with Supabase repositories in Phase 2.

## 🚀 Rationale & Advantages
- Eliminates SQL or Supabase-specific leaks in domain and application code.
- Guarantees uniform CRUD operations across all aggregate roots.

## ⚖️ Trade-offs & Consequences
- All repository implementations must implement generic pagination & search contracts.
