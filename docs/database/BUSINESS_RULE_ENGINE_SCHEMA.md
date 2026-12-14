# 🧠 Phase 2.3B — Business Rule Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `pricing_rules`, `pricing_rule_conditions`, `pricing_rule_actions`

---

## 📐 Business Rule Engine ER Diagram

```mermaid
erdiagram
    pricing_matrix_versions ||--o{ pricing_rules : "contains rulesets"
    pricing_rules ||--o{ pricing_rule_conditions : "evaluates IF conditions"
    pricing_rules ||--o{ pricing_rule_actions : "executes THEN actions"
    pricing_matrix_items ||--o{ pricing_rule_actions : "target item action"

    pricing_rules {
        uuid id PK
        uuid pricing_version_id FK
        varchar rule_code UK
        varchar name
        text description
        varchar rule_scope
        integer priority
        boolean stop_on_match
        timestamptz effective_from
        timestamptz effective_to
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    pricing_rule_conditions {
        uuid id PK
        uuid rule_id FK
        varchar field_name
        varchar operator
        text field_value
        varchar logical_group
        integer display_order
        timestamptz created_at
        timestamptz updated_at
    }

    pricing_rule_actions {
        uuid id PK
        uuid rule_id FK
        varchar action_type
        uuid target_pricing_item_id FK
        numeric action_value
        jsonb metadata
        integer display_order
        timestamptz created_at
        timestamptz updated_at
    }
```

---

## 💡 Rule Engine Scopes, Operators & Actions

### 1. Rule Scopes (`rule_scope`)
- `SERVICE`: Applies to an entire service category.
- `PACKAGE`: Applies to a specific package tier (*Standard*, *Premium*, *Express*).
- `ATTRIBUTE`: Applies to a dynamic attribute (*Home Size*, *Vehicle Type*).
- `ATTRIBUTE_VALUE`: Applies to a specific attribute value (*2 BHK*, *SUV*).
- `AREA`: Applies to geographic pincodes or zones.
- `TIME`: Applies to day of week, time of day, or holiday date ranges.
- `GLOBAL`: Global platform rule.

### 2. Condition Operators (`operator`)
- `EQUALS` / `NOT_EQUALS`: Direct string/numeric match.
- `GREATER_THAN` / `LESS_THAN` / `GREATER_THAN_OR_EQUAL` / `LESS_THAN_OR_EQUAL`: Range comparisons.
- `IN` / `NOT_IN`: List inclusion checking.
- `BETWEEN`: Range bound checking.
- `EXISTS` / `NOT_EXISTS`: Attribute presence checking.

### 3. Rule Actions (`action_type`)
- `APPLY_PRICING_ITEM`: Applies a specific `pricing_matrix_items` record.
- `APPLY_MULTIPLIER`: Multiplies subtotal (e.g. `1.15` for 15% Sunday surcharge).
- `APPLY_SURCHARGE`: Adds flat fee (e.g. `150.00` for remote area travel).
- `OVERRIDE_PRICE`: Overrides subtotal with a fixed rate.
- `SKIP_RULE`: Skips processing of current rule branch.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_pricing_rules_version 
ON pricing_rules (pricing_version_id, priority) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_pricing_rule_conditions_rule 
ON pricing_rule_conditions (rule_id, display_order);

CREATE INDEX idx_pricing_rule_actions_rule 
ON pricing_rule_actions (rule_id, display_order);
```
