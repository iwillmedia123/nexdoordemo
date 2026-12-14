# 🏛️ NEXDOOR Platform Architecture Guide

- **Platform**: NEXDOOR Cleaning Solutions
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**

---

## 1. Clean Architecture & Layer Isolation

```
[Pages (Composition Layer Only)]
             │
             ▼
[React Hooks (Presentation State)]
             │
             ▼
[Application Services (CQRS Lite Commands & Queries)]
             │
             ▼
[Repository Layer (Supabase PostgreSQL Calls)]
             │
             ▼
[Supabase Client (PostgreSQL Host: db.xgplkyabthkkobazljpu.supabase.co)]
```

### Mandatory Layer Rules:
1. **Pages**: Pure composition layer assembling components and hooks.
2. **Components**: Presentation-only, stateless UI controls.
3. **Hooks**: Manage UI state and connect to Application Services.
4. **Application Services**: Encapsulate CQRS Lite business rules, commands, and queries.
5. **Repositories**: The **ONLY** layer permitted to communicate with Supabase PostgreSQL.

---

## 2. Infrastructure & Free-Tier Optimization

- **Database**: Supabase Free Plan (`db.xgplkyabthkkobazljpu.supabase.co`).
- **Hosting**: Vercel Free Plan.
- **Caching**: Upstash Redis Free Plan (Static metadata caching only; **ZERO CACHING FOR TRANSACTIONAL BOOKINGS**).
- **Build Target**: Sub-1s Vite production build.
