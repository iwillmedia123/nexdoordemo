# 🖼️ Module 1.1E (Part 2) — Enterprise Dialog & Drawer Architecture Blueprint (M1.1E2-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise React Engineer & Senior Frontend Architect
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code architectural specification for Module 1.1E (Part 2) (Enterprise Dialog & Drawer Architecture), defining drawer modes, tabbed sections, unsaved change safeguards, dialog suites, state transition diagrams, communication flows, and layer isolation boundaries.

---

## 🖼️ 1. Drawer Hierarchy Diagram

```mermaid
graph TD
    ParentPage["Parent Page (State Composition Layer)"] --> DrawerProvider["DrawerProvider (UI Context Host)"]
    DrawerProvider --> DrawerPanel["DrawerPanel Component (Sliding Panel)"]

    subgraph DrawerComposition ["Drawer Structural Hierarchy"]
        Header["Header Area (Title, Subtitle, Close CTA, Mode Badge)"]
        TabSuite["Tab Suite (Details, Audit Timeline, Notes, Activity Log, Related Records)"]
        ContentSections["Content Sections (Dynamic Props Render)"]
        FooterActions["Footer Actions (Save, Cancel, Delete, Custom CTAs)"]

        DrawerPanel --> Header
        DrawerPanel --> TabSuite
        DrawerPanel --> ContentSections
        DrawerPanel --> FooterActions
    end
```

---

## 💬 2. Dialog Hierarchy Diagram

```mermaid
graph TD
    ParentPage["Parent Page Container"] --> DialogProvider["DialogProvider (UI Overlay Host)"]
    DialogProvider --> ModalWrapper["ModalWrapper Container"]

    subgraph DialogVariants ["Dialog Suite Variants"]
        ModalDialog["ModalDialog (Centered Container)"]
        FormDialog["FormDialog (Quick Entity Inputs)"]
        ConfirmDialog["ConfirmationDialog (Danger Prompts)"]
        AlertDialog["AlertDialog (Critical System Alerts)"]
        BulkDialog["BulkActionDialog (Multi-Select Operations)"]
        SuccessDialog["SuccessDialog (Action Confirmations)"]
        ErrorDialog["ErrorDialog (Failure Alerts)"]

        ModalWrapper --> ModalDialog
        ModalWrapper --> FormDialog
        ModalWrapper --> ConfirmDialog
        ModalWrapper --> AlertDialog
        ModalWrapper --> BulkDialog
        ModalWrapper --> SuccessDialog
        ModalWrapper --> ErrorDialog
    end
```

---

## 🔄 3. Component Communication Flow Diagram

```mermaid
graph TD
    Parent["Parent Page (State & Hook Composition Layer)"] -->|1. Opens Overlay with Entity Data Props| Overlay["DrawerPanel / ModalDialog Component"]
    Overlay -->|2. Renders Sub-Tabs & Form Inputs| FormControls["Form Controls"]
    FormControls -->|3. User Edits Value (Dirty State)| FormControls
    Overlay -->|4. User Clicks 'Save' / 'Confirm'| CallbackEmit["Emit onSave / onConfirm Callback"]
    CallbackEmit -->|5. Triggers App Service & Resets URL/State| Parent
    Overlay -->|6. User Clicks Esc / Close (Triggers Unsaved Warning if Dirty)| CancelEmit["Emit onClose Callback"]
```

---

## 🔄 4. Overlay State Transition Diagram

```mermaid
stateDiagram-v2
    [*] --> Closed: Initial State
    Closed --> Opening: Trigger Open Callback / Deep Link ('?workspace=bkg_101')
    Opening --> IdleClean: Render Overlay with Props Data
    IdleClean --> DirtyUnsaved: User Mutates Form Input Values
    DirtyUnsaved --> Validating: User Clicks 'Save'
    Validating --> Submitting: Validation Passes
    Submitting --> Success: App Service Command Succeeded
    Success --> Closed: Auto-Close Overlay & Clear URL Params
    Submitting --> ErrorState: App Service Failure / Network Error
    ErrorState --> IdleClean: User Fixes Error & Retries
    DirtyUnsaved --> WarnUnsavedPrompt: User Clicks Close / Esc
    WarnUnsavedPrompt --> Closed: User Discards Unsaved Changes
    WarnUnsavedPrompt --> DirtyUnsaved: User Retains Changes
```

---

## 📊 5. Reusability & Health Matrix

| Overlay Component | Mode Support | Health Metadata States | Business Logic |
| :--- | :--- | :--- | :--- |
| **`DrawerPanel`** | `View`, `Edit`, `Create`, `Read Only` | `Healthy`, `Loading`, `Disabled`, `Read Only` | ZERO |
| **`ModalDialog`** | `Create`, `Edit`, `View` | `Healthy`, `Loading`, `Disabled` | ZERO |
| **`ConfirmationDialog`**| `Confirm Danger`, `Confirm Warning` | `Healthy`, `Disabled` | ZERO |
| **`BulkActionDialog`**| `Multi-Select Operation` | `Healthy`, `Loading`, `Disabled` | ZERO |

---

## ⛔ 6. Mandatory Layer Import Boundaries

```
[Dialog & Drawer Presentation Components]
                   │
                   ▼
    [React Hooks (Presentation State)]
                   │
                   ▼
[Application Services (CQRS Lite)]
                   │
                   ▼
  [Repository Layer (Data Persistence)]
                   │
                   ▼
[Supabase Client (PostgreSQL DB Host)]
```

### Forbidden Import Violations:
1. **Dialogs and Drawers MUST NEVER import Repositories or Supabase.**
2. **Dialogs and Drawers MUST NEVER import Application Services, Business Services, or Engines.**
3. **Dialogs and Drawers MUST NEVER execute database queries or transactional pricing calculations.**

---

## 🏆 7. Module 1.1E (Part 2) Acceptance Criteria Verification

- [x] Drawer hierarchy and composition finalized.
- [x] Dialog hierarchy and 7 suite variants finalized.
- [x] Component communication flow diagrammed.
- [x] Full state transition diagram (Closed $\rightarrow$ Dirty $\rightarrow$ Validating $\rightarrow$ Submitting $\rightarrow$ Closed) created.
- [x] Unsaved changes protection rules specified.
- [x] Reusability and health matrix defined.
- [x] Zero architectural violations or forbidden imports.

> ✅ **MODULE 1.1E PART 2 (ENTERPRISE DIALOG & DRAWER ARCHITECTURE) BLUEPRINT COMPLETE**. Ready for the next prompt!
