# 🤝 NEXDOOR Developer Contribution Guide

- **Platform**: NEXDOOR Cleaning Solutions
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**

---

## 1. Development Workflow

```bash
npm run dev        # Start local dev server (http://localhost:5173/)
npm run build      # Verify production build & TypeScript compilation
```

---

## 2. Mandatory Rules

1. **Architecture Protection**: Do NOT redesign architecture, database schemas, or UI foundations.
2. **Layer Isolation**: Keep UI components presentation-only and stateless. Put business logic ONLY in Application Services.
3. **Git Rule**: **DO NOT PUSH TO GIT WITHOUT EXPLICIT USER PERMISSION**.
