# Infrastructure Layer Architecture

## Overview
The **Infrastructure Layer** handles technical operations, external API integration, data persistence, payment processing, and system gateways.

## Folder Structure
- `supabase/`: Database client configuration, RPC wrappers, and database schema mappings.
- `repositories/`: Concrete implementations of domain repository contracts (e.g., SupabaseBookingRepository, MockCategoryRepository).
- `payment/`: Third-party payment gateway integration (e.g., Razorpay/Stripe client wrappers).
- `storage/`: Asset and media cloud storage clients.
- `notifications/`: Email, SMS, and WhatsApp message gateway adapters.
- `cache/`: In-memory and local storage caching strategies.

## Principles
1. Implements domain repository interfaces defined in the Domain layer.
2. Isolates third-party API SDK dependencies.
3. Allows seamless swapping of technical providers (e.g., mock repository -> Supabase repository).
