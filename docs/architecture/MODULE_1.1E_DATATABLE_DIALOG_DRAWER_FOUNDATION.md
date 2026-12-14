# 🖥️ Module 1.1E — Enterprise DataTable, Dialog & Drawer Foundation (M1.1E-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Role**: Lead Enterprise React Engineer & Senior Frontend Architect
- **Architecture Status**: **OFFICIALLY FROZEN & APPROVED**
- **Primary Objective**: Provide the complete, non-code architectural specification for Module 1.1E (Enterprise DataTable, Dialog & Drawer Foundation), defining reusable table features, drawer panels, dialog suites, communication flows, reusability matrices, component state diagrams, and strict layer isolation rules.

---

## 🏛️ 1. Enterprise DataTable Hierarchy Diagram

```mermaid
graph TD
    ParentPage["Parent Page Container"] --> AdminDataTable["AdminDataTable Component"]

    subgraph TableSubControls ["Sub-Controls & Layers"]
        Toolbar["PageToolbar (Global Search, Filters, Bulk CTAs)"]
        HeaderLayer["TableHeader (Sortable ColumnHeaders, SelectAll Checkbox)"]
        BodyLayer["TableBody (Rows, Cells, Expandable Row Details)"]
        PaginationLayer["Pagination (Page Controls, Items Per Page)"]
        FeedbackLayer["Feedback (EmptyState, ErrorState, LoadingSkeletons)"]

        AdminDataTable --> Toolbar
        AdminDataTable --> HeaderLayer
        AdminDataTable --> BodyLayer
        AdminDataTable --> PaginationLayer
        AdminDataTable --> FeedbackLayer
    end
```

---

## 🖼️ 2. Drawer Architecture Diagram & Modes

```mermaid
graph TD
    DrawerPanel["DrawerPanel Component (Right Sliding Drawer)"] --> HeaderArea["Header Area (Title, Subtitle, Close Button)"]
    DrawerPanel --> ModeSelector["Mode Controls (View Mode / Edit Mode / Read-Only Mode)"]
    DrawerPanel --> TabSuite["Tab Suite (Details, Audit Timeline, Internal Notes, Activity Log)"]
    DrawerPanel --> FooterActions["Footer Action Bar (Save, Cancel, Custom CTAs)"]

    HeaderArea --> ModeSelector --> TabSuite --> FooterActions
```

---

## 💬 3. Dialog Architecture Diagram & Variants

```mermaid
graph TD
    DialogSuite["Enterprise Dialog Suite"] --> ModalDialog["ModalDialog (Centered Form / Custom Body)"]
    DialogSuite --> ConfirmDialog["ConfirmationDialog (Danger / Warning Confirmations)"]
    DialogSuite --> AlertDialog["AlertDialog (Critical System Alerts)"]
    DialogSuite --> FormDialog["FormDialog (Quick Entity Input Forms)"]
    DialogSuite --> SuccessDialog["SuccessDialog (Action Confirmation Prompts)"]
```

---

## 🔄 4. DataTable Communication Flow Diagram

```mermaid
graph TD
    Parent["Parent Page (State & Hook Owner)"] -->|1. Passes Data Array & Column Defs| Table["AdminDataTable"]
    Table -->|2. Renders Row Items| Row["TableRow"]
    Row -->|3. Renders Cells via Column.render()| Cell["TableCell"]
    Cell -->|4. User Clicks Cell Action Button| Action["Action Trigger"]
    Action -->|5. Emits Callback (e.g. onSelectRow, onEditRow)| Parent
```

---

## 💬 5. Drawer & Dialog Communication & Deep Linking Flow

```mermaid
graph TD
    UserClick["User Clicks Row Action / Deep Link URL ('?workspace=bkg_101')"] --> OpenTrigger["Emit onOpenDrawer(entityId) Callback"]
    OpenTrigger --> ParentState["Parent Page Updates URL Query Params & State"]
    ParentState --> RenderDrawer["Render DrawerPanel / ModalDialog with Entity Props"]
    RenderDrawer --> UserClose["User Clicks Close / Esc Key"]
    UserClose --> ResetState["Reset URL Query Params & Parent State"]
```

---

## 📊 6. Component Reusability & Health Matrix

| Component Name | Reusability Scope | Health Indicator States | Business Logic |
| :--- | :--- | :--- | :--- |
| **`AdminDataTable`** | 100% Generic across all modules | `Healthy`, `Loading`, `Error`, `Empty` | ZERO |
| **`DrawerPanel`** | Generic workspace drawer | `Healthy`, `Read Only`, `Disabled` | ZERO |
| **`ModalDialog`** | Generic centered overlay | `Healthy`, `Disabled` | ZERO |
| **`ConfirmationDialog`**| Generic danger confirmation | `Healthy`, `Disabled` | ZERO |

---

## ⛔ 7. Mandatory Layer Import Boundaries

```
[DataTable, Dialog & Drawer Controls]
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
1. **DataTable, Dialogs, and Drawers MUST NEVER import Repositories or Supabase.**
2. **DataTable, Dialogs, and Drawers MUST NEVER import Application Services or Pricing Logic.**
3. **Components MUST NEVER execute database queries or transactional pricing calculations.**

---

## 🏆 8. Module 1.1E Acceptance Criteria Verification

- [x] Enterprise DataTable hierarchy and sub-control flow diagrammed.
- [x] DrawerPanel architecture and modes diagrammed.
- [x] Dialog Suite variants (Modal, Confirmation, Alert, Form, Success) diagrammed.
- [x] Parent-to-Table-to-Cell communication flow diagrammed.
- [x] Deep linking and URL state restoration specified.
- [x] Component reusability and health matrix defined.
- [x] Zero architectural violations or forbidden imports.

> ✅ **MODULE 1.1E (ENTERPRISE DATATABLE, DIALOG & DRAWER FOUNDATION) BLUEPRINT COMPLETE**. Ready for the next prompt!
