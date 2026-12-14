# ADR-004: Application Layer Contracts, DTOs & Mappers

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Establish a dedicated Application Layer (`src/application/`) containing:
1. Feature-grouped immutable DTOs (`dto/service/`, `dto/booking/`, etc.).
2. Pure static Mapper classes (`mappers/ServiceMapper.ts`, `mappers/BookingMapper.ts`, etc.).
3. Application Service Contracts (`services/IServiceService.ts`, `services/IBookingService.ts`, etc.).

## 💡 Context
Exposing domain entities directly to React presentation components causes tight coupling and risks leaking database audit attributes (`deletedAt`, `version`, `createdBy`).

## 🚀 Rationale & Advantages
- Decouples view models from domain models.
- Guarantees presentation components consume only clean `readonly` properties.
