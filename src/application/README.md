# Application Layer Architecture

## Overview
The **Application Layer** orchestrates application workflows and use cases. It connects presentation user actions to domain services and infrastructure repositories without leaking implementation details.

## Folder Structure
- `use-cases/`: Specific application task orchestrators (e.g., CreateBookingUseCase, CalculateEstimateUseCase).
- `dto/`: Data Transfer Objects for passing strongly typed data across boundaries.
- `mappers/`: Data transformation logic converting domain entities to DTOs and view models.
- `commands/`: Write operations mutating application state.
- `queries/`: Read-only queries fetching view data.
- `validators/`: Application-level payload validation rules (e.g., Zod schemas).

## Principles
1. Encapsulates business application workflows.
2. Independent of UI components and database details.
3. Coordinates domain objects and infrastructure repositories.
