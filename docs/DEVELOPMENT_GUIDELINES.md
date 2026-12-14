# 📘 NEXDOOR Developer Guidelines & Engineering Standards

## 📜 Coding Standards & Strict Rules

1. **Strict TypeScript (`strict: true`)**:
   - `noImplicitAny: true`, `noUnusedLocals: true`, `noUnusedParameters: true`.
   - Never use `any`. Use `unknown` or explicit generic constraints.
2. **Erasable Syntax Only (`erasableSyntaxOnly: true`)**:
   - Standard TypeScript `enum` declarations are prohibited.
   - Use `as const` object declarations (e.g. `export const BookingStatus = { ... } as const`).
3. **Verbatim Module Syntax (`verbatimModuleSyntax: true`)**:
   - Type imports must explicitly use `import type { ... }`.

---

## 🗂️ Folder Responsibilities

| Directory | Layer Responsibility | Import Constraints |
| :--- | :--- | :--- |
| `src/domain/` | Entities, Value Objects, Repository/Provider Contracts | **Zero imports** from Application, Infrastructure, or Presentation. |
| `src/application/` | DTOs, Mappers, Application Services, Use Cases | May import from `src/domain/` and `src/shared/`. Never from `src/infrastructure/` or UI. |
| `src/infrastructure/` | Local/Supabase Repositories, Providers, Registries | May import from `src/domain/`, `src/application/`, and `src/shared/`. |
| `src/app/` | Composition Root (`ApplicationBootstrap`) | Assembles dependencies at application boot. |
| `src/features/`, `src/pages/` | Presentation UI (React Components) | May import from `src/application/` and `src/shared/`. Never import database code directly. |

---

## ✅ Pull Request Architectural Checklist

Before submitting a Pull Request:
- [ ] `npm run build` exits with code 0.
- [ ] No `any` types or unhandled promises.
- [ ] Presentation components consume DTOs, not Domain Entities or raw database rows.
- [ ] Expected business failures return `Result.fail(...)` instead of throwing uncaught exceptions.
- [ ] Zero UI/UX regression or visual layout changes.
