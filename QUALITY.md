# 🛡️ NEXDOOR Quality Gates & Compliance Standards

- **Platform**: NEXDOOR Cleaning Solutions

---

## 1. Automated Quality Gates

Every code submission must pass 8 mandatory quality gates:
1. **Architecture Validation**: Zero forbidden layer imports.
2. **TypeScript Strict Validation**: Clean `tsc -b` execution.
3. **ESLint & Code Formatting**: Clean formatting.
4. **Vite Production Build**: Sub-1s build execution.
5. **PII Security Audit**: Customer phone numbers masked (`+91 ***** **210`).
6. **Accessibility & ARIA**: ARIA labels, focus management, Esc key overlay triggers.
7. **Responsive Layout Verification**: Responsive breakpoint testing across Mobile, Tablet, Desktop.
8. **Documentation Audit**: Architecture specification updated in `docs/architecture/`.
