# ADR-007: Feature-Grouped Immutable DTO Strategy

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Organize DTOs into 11 feature folders (`src/application/dto/`): `service`, `booking`, `customer`, `employee`, `payment`, `gallery`, `blog`, `faq`, `testimonial`, `notification`, `settings`. Every property must be marked `readonly`.

## 💡 Context
Exposing domain entities or mutable UI state objects leads to unintended side effects during render cycles.

## 🚀 Rationale & Advantages
- Guaranteed immutability (`readonly`).
- Optimized representations tailored to UI consumption (e.g. `startingPriceDisplay` + `startingPriceNumeric`).
