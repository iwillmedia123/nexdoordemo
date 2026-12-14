# ADR-002: Domain-Driven Design Invariants & Value Objects

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Implement Domain-Driven Design (DDD) patterns for core business concepts:
- **Value Objects (`src/domain/value-objects/`)**: Immutable, self-validating objects (`Money`, `Address`, `TimeSlot`, `PhoneNumber`, `EmailAddress`, `GeoLocation`, `BookingReference`, `PaymentReference`, `FileInformation`, `ImageInformation`, `Slug`, `WorkingHours`).
- **Entities (`src/domain/entities/`)**: Identifiable objects extending `BaseEntity` (`Service`, `Booking`, `Customer`, `Employee`, `Payment`, `Coupon`, `GalleryImage`, `Blog`, `FAQ`).
- **Service Attribute Engine**: `BookingItem` holds generic `SelectedAttributeValueRef[]` references instead of hardcoded `bhk`/`vehicleType`/`laundryWeight` fields.

## 💡 Context
Hardcoded fields in bookings prevented introducing new service categories (e.g. Sofa Shampooing, Car Detailing) without database schema alterations.

## 🚀 Rationale & Advantages
- Self-validating Value Objects prevent invalid states (`Money` validates currency formatting, `PhoneNumber` validates 10-digit Indian numbers).
- Generic Service Engine permits unlimited future service additions.

## ⚖️ Trade-offs & Consequences
- Small initial overhead when instantiating value objects during mapping.
