# Architecture Decision Records (ADR) — NEXDOOR Platform

Welcome to the Architectural Decision Log for the **NEXDOOR Cleaning Solutions** enterprise SaaS platform.

## 📌 Purpose of ADRs

This directory captures all major architectural design decisions made during Phase 1 (Architecture & Foundation). Each ADR documents the context, alternatives considered, decision rationale, trade-offs, and future consequences.

ADRs serve as the **Single Source of Truth (SSOT)**. Any future modifications to the frozen architecture must be documented through a new ADR that references and supersedes an existing record.

---

## 🔢 Numbering & Naming Convention

ADRs are stored as individual markdown files formatted as:
`ADR-XXX-Short-Description.md` (e.g. `ADR-001-Clean-Architecture.md`).

---

## 🚦 Status Definitions

- **PROPOSED**: Decision under architectural review.
- **ACCEPTED**: Approved and implemented in the frozen architecture.
- **FROZEN**: Formally locked for Phase 1 baseline.
- **DEPRECATED**: Replaced by a subsequent ADR.
- **SUPERSEDED**: Explicitly overridden by a newer ADR number.

---

## 📚 ADR Index (001 - 015)

| Number | Title | Status | Primary Focus |
| :---: | :--- | :---: | :--- |
| [ADR-001](ADR-001-Clean-Architecture.md) | Clean Architecture Layering & Dependency Inversion | FROZEN | Layer boundaries & dependency rules |
| [ADR-002](ADR-002-Domain-Driven-Design.md) | Domain-Driven Design Invariants & Value Objects | FROZEN | Entities, Value Objects & Aggregates |
| [ADR-003](ADR-003-Repository-Pattern.md) | Aggregate Root Repositories & Generic `IRepository` | FROZEN | Data access abstractions |
| [ADR-004](ADR-004-Application-Layer.md) | Application Layer Contracts, DTOs & Mappers | FROZEN | Presentation-Domain decoupling |
| [ADR-005](ADR-005-Composition-Root.md) | Single-Point Startup Composition Root | FROZEN | Eliminating Service Locator |
| [ADR-006](ADR-006-Provider-Abstraction.md) | Vendor-Agnostic Provider Abstractions | FROZEN | Decoupling external SDKs |
| [ADR-007](ADR-007-DTO-Strategy.md) | Feature-Grouped Immutable DTO Strategy | FROZEN | Read-only UI representations |
| [ADR-008](ADR-008-Use-Case-Architecture.md) | Single-Responsibility Command/Query Use Cases | FROZEN | Business workflow orchestration |
| [ADR-009](ADR-009-Infrastructure-Adapters.md) | Infrastructure Hexagonal Adapter Pattern | FROZEN | Concrete implementation decoupling |
| [ADR-010](ADR-010-Dependency-Injection.md) | Constructor Injection & Container Registries | FROZEN | Inversion of Control strategy |
| [ADR-011](ADR-011-Local-Development-Strategy.md) | Development Adapters & Local Repositories | FROZEN | Zero-backend local runtime |
| [ADR-012](ADR-012-Caching-Strategy.md) | Two-Stage Cache Interception Architecture | FROZEN | Redis & Memory read optimization |
| [ADR-013](ADR-013-Payment-Abstraction.md) | Gateway-Agnostic Payment & Refund Abstraction | FROZEN | Razorpay/Stripe decoupling |
| [ADR-014](ADR-014-Backend-Integration-Strategy.md) | Supabase & Edge Cloud Integration Strategy | FROZEN | Phase 2 database integration |
| [ADR-015](ADR-015-Performance-Strategy.md) | Free-Tier Optimization & Resource Strategy | FROZEN | Vercel & Supabase resource caps |
