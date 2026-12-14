# 🎁 Phase 2.3C — Promotion Engine Documentation

- **Database Engine**: PostgreSQL 17 / Supabase Managed Database (`xgplkyabthkkobazljpu`)
- **Schema**: `public`
- **Tables Implemented**: `promotions`, `promotion_conditions`, `promotion_actions`

---

## 📐 Promotion Engine ER Diagram

```mermaid
erdiagram
    promotions ||--o{ promotion_conditions : "evaluates IF conditions"
    promotions ||--o{ promotion_actions : "executes THEN discount actions"

    promotions {
        uuid id PK
        varchar promotion_code UK
        varchar promotion_name
        text description
        varchar promotion_type
        varchar status
        integer priority
        boolean stackable
        integer usage_limit
        integer usage_limit_per_customer
        timestamptz effective_from
        timestamptz effective_to
        numeric minimum_order_amount
        numeric maximum_discount_amount
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
        timestamptz deleted_at
    }

    promotion_conditions {
        uuid id PK
        uuid promotion_id FK
        varchar field_name
        varchar operator
        text field_value
        varchar logical_group
        integer display_order
        timestamptz created_at
        timestamptz updated_at
    }

    promotion_actions {
        uuid id PK
        uuid promotion_id FK
        varchar action_type
        numeric action_value
        uuid target_id
        jsonb metadata
        integer display_order
        timestamptz created_at
        timestamptz updated_at
    }
```

---

## 💡 Promotion Types, Conditions & Stacking Strategy

### 1. Promotion Types (`promotion_type`)
- `COUPON`: Requires explicit user code entry during checkout (e.g. `WELCOME20`).
- `AUTOMATIC`: Automatically applied when minimum threshold or criteria is met.
- `CAMPAIGN`: Targeted campaign offer (e.g. *Monsoon Special*).
- `SEASONAL`: Time-bound holiday or festival campaign (e.g. *Diwali Clean Offer*).
- `FIRST_BOOKING`: Discount restricted to first-time customer bookings.

### 2. Discount Actions (`action_type`)
- `PERCENTAGE_DISCOUNT`: Percentage discount (e.g. `20.00` for 20% off subtotal).
- `FLAT_DISCOUNT`: Fixed amount deduction (e.g. `250.00` for ₹250 off).
- `FREE_SERVICE_CHARGE`: Waives travel or service convenience fees.
- `FREE_PICKUP`: Waives laundry pickup & delivery fee.

### 3. Stacking & Limit Enforcement
- **`stackable = FALSE`**: Cannot be combined with other coupons or automatic discounts.
- **`maximum_discount_amount`**: Prevents percentage discounts from exceeding a safety cap (e.g., 20% off up to ₹500).
- **`usage_limit`**: Global redemption cap to control campaign budget.

---

## ⚡ Index Summary

```sql
CREATE INDEX idx_promotions_active 
ON promotions (status, promotion_type, effective_from, effective_to) 
WHERE deleted_at IS NULL AND is_active = TRUE;

CREATE INDEX idx_promotions_code 
ON promotions (promotion_code) 
WHERE deleted_at IS NULL;

CREATE INDEX idx_promotion_conditions_promo 
ON promotion_conditions (promotion_id, display_order);

CREATE INDEX idx_promotion_actions_promo 
ON promotion_actions (promotion_id, display_order);
```
