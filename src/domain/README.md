# Domain Layer Architecture

## Overview
The **Domain Layer** is the heart of the application. It contains pure, framework-agnostic enterprise business logic, entity definitions, value objects, domain events, and repository interface contracts.

## Folder Structure
- `entities/`: Core business models representing key domain concepts (e.g., Booking, ServiceCategory, Customer, Invoice).
- `value-objects/`: Immutable domain attributes with validation rules (e.g., Money, EmailAddress, Pincode, BookingStatus).
- `repositories/`: Abstract repository interface contracts defining data operations without concrete database implementations.
- `services/`: Pure domain services implementing business calculations (e.g., PricingCalculationEngine, ScheduleAvailabilityService).
- `events/`: Domain event definitions emitted during state changes (e.g., BookingCreatedEvent, PaymentConfirmedEvent).

## Principles
1. Zero external dependencies (No React, No HTTP libraries, No Supabase SDK).
2. Pure TypeScript business rules and invariant validations.
3. Decoupled from data access and presentation layers.
