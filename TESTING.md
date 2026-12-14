# 🧪 NEXDOOR Testing Strategy & Conventions

- **Platform**: NEXDOOR Cleaning Solutions
- **Framework**: Vitest + React Testing Library

---

## 1. Testing Pyramid

1. **Unit Testing**: Vitest testing for financial pricing algorithms, DTO validators, and repository mappers.
2. **Component Testing**: React Testing Library testing for zero-logic UI presentation controls (`AdminDataTable`, `ModalDialog`, `DrawerPanel`).
3. **Integration Testing**: Testing CQRS Lite application services against Supabase repositories.

---

## 2. Test Execution Commands

```bash
npm run test        # Run unit & component test suite
npm run build       # Verify TypeScript strict compilation & Vite build
```
