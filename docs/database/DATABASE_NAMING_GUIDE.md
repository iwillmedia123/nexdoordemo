# 📏 NEXDOOR Database Naming Guide

## 🏷️ General Naming Rules

1. **Snake Case (`snake_case`)**: All database identifiers (schemas, tables, columns, indexes, constraints) must use lowercase `snake_case`.
2. **Plural Table Names**: Tables representing collections must be plural nouns (e.g. `services`, `bookings`, `customers`, `payments`).
3. **Singular Foreign Keys**: Foreign key columns referencing single entities must use singular entity name + `_id` (e.g. `customer_id`, `service_id`, `booking_id`).
4. **Descriptive Constraints**: Never rely on auto-generated constraint names. Explicitly name every constraint.

---

## 📌 Constraint & Index Naming Conventions

| Identifier Type | Syntax Pattern | Example Name |
| :--- | :--- | :--- |
| **Primary Key** | `pk_<table_name>` | `pk_bookings` |
| **Foreign Key** | `fk_<source_table>_<target_table>` | `fk_bookings_customers` |
| **Unique Constraint** | `uq_<table_name>_<column_name>` | `uq_customers_phone` |
| **Check Constraint** | `ck_<table_name>_<condition_descriptor>` | `ck_payments_amount_positive` |
| **Standard B-Tree Index** | `idx_<table_name>_<column_name>` | `idx_bookings_status` |
| **Composite Index** | `idx_<table_name>_<col1>_<col2>` | `idx_bookings_customer_status` |
| **Trigram Search Index** | `idx_trgm_<table_name>_<column_name>` | `idx_trgm_services_name` |
| **Partial Index** | `idx_<table_name>_<column_name>_active` | `idx_bookings_pending_active` |

---

## 💡 Attribute Mapping Strategy (Multi-Service Support)

To accommodate dynamic services (House Cleaning, Laundry, Car Wash, Upholstery) without schema alterations:
- Core service metadata is stored in `services` and `categories`.
- Service-specific configuration (e.g. BHK count, Vehicle Type, Weight) is modeled via normalized `service_attributes` and `service_attribute_values`.
- Booking item selections reference `selected_attribute_value_ids UUID[]` or join through `booking_item_attributes`.
