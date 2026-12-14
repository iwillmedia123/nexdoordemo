# ADR-012: Two-Stage Cache Interception Architecture

- **Status**: FROZEN
- **Date**: 2026-08-05
- **Author**: Chief Software Architect

## 🎯 Decision
Architect a two-stage cache interception pattern (`Use Case ➔ Service ➔ Repository ➔ ICacheProvider ➔ Database`). In development, `LocalCacheProvider` uses an in-memory `Map`. In production, this will swap to Upstash Redis.

## 💡 Context
Database read queries for static content (Services, FAQs, Testimonials, Service Areas) must be minimized to remain within free cloud tier thresholds.

## 🚀 Rationale & Advantages
- Read-through cache interception prevents unnecessary database hits.
- Zero changes to use cases when Upstash Redis is connected in Phase 2.
