# 🏢 Phase 2.5A — Enterprise Admin Backend Architecture (EAB-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: ARCHITECTURE APPROVED (Backend Service Layer)
- **Primary Objective**: Build a CQRS Lite (Command Query Responsibility Separation) application service layer for the Enterprise Admin Platform, ensuring that future Admin UI components communicate exclusively with backend application services while preserving domain invariants and zero direct Supabase data access.

---

## 🏛️ 1. Application Service & CQRS Lite Architecture Diagram

```mermaid
graph TD
    Client["Client / React Admin UI"]

    subgraph CQRSLite ["CQRS Lite Application Layer"]
        subgraph CommandSide ["Command Side (Write Operations)"]
            AdminAppService["AdminApplicationService"]
            UseCases["Command Use Cases (CreateService, UpdateBookingStatus, RecordPayment)"]
            Validators["Domain & Input Validation Layer"]

            AdminAppService --> UseCases --> Validators
        end

        subgraph QuerySide ["Query Side (Read Operations)"]
            AdminQueryService["AdminQueryService"]
            QueryServices["Optimized Query Services (DashboardQuery, BookingQuery, CustomerQuery)"]
            ViewModels["Admin View Model Assemblies"]

            AdminQueryService --> QueryServices --> ViewModels
        end
    end

    subgraph StorageLayer ["Persistence Layer"]
        RepoContracts["Repository Contracts (IRepository<T>)"]
        SupaAdapters["Supabase Repository Adapters (@supabase/supabase-js)"]
        SupabaseDB[("Supabase PostgreSQL DB (30 Tables)")]

        RepoContracts --> SupaAdapters --> SupabaseDB
    end

    Client -- Write Commands --> AdminAppService
    Client -- Read Queries --> AdminQueryService
    CommandSide --> RepoContracts
    QuerySide --> RepoContracts
```

---

## 🔄 2. Data Flow & DTO Separation Strategy

To ensure database entities are never leaked to presentation layers:

$$\text{Database Row (PostgreSQL)} \longrightarrow \text{Domain Model} \longrightarrow \text{Application DTO} \longrightarrow \text{Admin View Model}$$

```mermaid
sequenceDiagram
    autonumber
    participant UI as React Admin UI
    participant AppService as AdminApplicationService
    participant UC as UpdateBookingStatusUseCase
    participant Repo as IBookingRepository
    participant Supa as SupabaseBookingAdapter
    participant DB as Supabase DB

    UI->>AppService: updateStatus(bookingId, newStatus, remarks)
    AppService->>UC: execute(dto)
    UC->>UC: 1. Validate Input & State Machine Transition
    UC->>Repo: findById(bookingId)
    Repo->>Supa: query()
    Supa->>DB: SELECT * FROM bookings WHERE id = bookingId
    DB-->>Supa: Row Data
    Supa-->>Repo: Booking Domain Entity
    Repo-->>UC: Booking Instance
    UC->>UC: 2. Apply Domain State Transition
    UC->>Repo: save(booking)
    Repo->>Supa: upsert()
    Supa->>DB: UPDATE bookings SET booking_status = newStatus
    DB-->>Supa: Success
    UC->>Repo: recordStatusHistory(...)
    UC-->>AppService: Result<BookingDTO>
    AppService-->>UI: Return BookingDTO
```

---

## 🛠️ 3. Command Side Use Cases & Query Services Inventory

### Command Use Cases (Write Operations)
1. **Catalog Domain**: `CreateServiceUseCase`, `UpdateServiceUseCase`, `PublishServiceUseCase`, `ArchiveServiceUseCase`, `CreatePackageUseCase`.
2. **Pricing Domain**: `UpdatePricingMatrixVersionUseCase`, `CreatePricingRuleUseCase`.
3. **Promotion Domain**: `CreatePromotionUseCase`, `UpdatePromotionStatusUseCase`.
4. **Availability Domain**: `CreateAvailabilityProfileUseCase`, `BlockTimeSlotUseCase`.
5. **Booking Domain**: `CreateGuestBookingUseCase`, `UpdateBookingStatusUseCase`, `RecordOfflinePaymentUseCase`, `AddBookingNoteUseCase`.

### Query Services (Read Operations)
1. **`DashboardQueryService`**: Aggregates booking stats, daily revenue, active slot capacity, and pending dispatch queues into `DashboardViewModel`.
2. **`BookingQueryService`**: Builds paginated `BookingSummaryViewModel` and complete `BookingDetailViewModel` with snapshots.
3. **`CustomerQueryService`**: Performs customer code/phone lookups returning `CustomerProfileViewModel`.
4. **`PricingQueryService`**: Evaluates effective price matrix versions returning `PricingBreakdownViewModel`.
5. **`AvailabilityQueryService`**: Invokes dynamic slot generator returning `SlotAvailabilityViewModel`.

---

## 🔒 4. Validation Layer Specifications

Validation is enforced in the Application Layer before repository persistence:
- **State Transition Guard**: Validates that target status updates conform to the 17-state transition matrix.
- **Payment Amount Guard**: Enforces that recorded offline balance payments do not exceed `estimated_balance_amount`.
- **Availability Guard**: Invokes backend `canAcceptBooking` before booking creation to prevent double-booking.

---

## ⚡ 5. Free-Tier Performance & Optimization Strategy

1. **Zero Client DB Queries**: Admin UI never imports `@supabase/supabase-js` directly; all reads pass through optimized Query Services.
2. **Single-Query View Models**: View models join related entities in a single database query using PostgREST select embeds (`select=*,booking_services(*),customers(*)`).
3. **Payload Compression**: Returns minimal JSON View Models stripped of audit metadata unless requested.

---

## 🔮 6. Recommendations for Phase 2.5B (Enterprise Admin UI)

1. **Phase 2.5B Target**: Build React Admin Dashboard UI using Vite, React Router, TailwindCSS, and Lucide icons consuming `AdminApplicationService` and `AdminQueryService`.
2. **Authentication Guard**: Wire Supabase Auth session token to Application Service headers for role validation during Phase 2.5B implementation.
