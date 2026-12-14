# 💰 Enterprise Pricing Architecture & Calculation Engine (PAS-01)

- **Platform**: NEXDOOR Cleaning Solutions
- **Status**: ARCHITECTURE APPROVED (Design Phase)
- **Primary Objective**: Provide a 100% metadata-driven, multi-city, multi-service pricing matrix calculation engine that evaluates base prices, dynamic attribute modifiers, area surcharges, promotional discounts, advance deposits, and taxes without requiring developer code deployments.

---

## 🏛️ 1. Pricing Engine Component Diagram

```mermaid
graph TD
    Client["Client / Booking Wizard Request"] --> Pipeline["Pricing Calculation Engine"]

    subgraph Pipeline ["Pricing Calculation Pipeline"]
        Step1["1. Base & Package Price Evaluator"]
        Step2["2. Attribute Modifier Evaluator"]
        Step3["3. Add-on & Extra Inclusions Evaluator"]
        Step4["4. Geographic Area & Surcharge Evaluator"]
        Step5["5. Dynamic Time & Seasonal Rule Evaluator"]
        Step6["6. Promo Coupon & Discount Engine"]
        Step7["7. Advance Deposit Calculator"]
        Step8["8. Tax & Convenience Fee Calculator"]

        Step1 --> Step2 --> Step3 --> Step4 --> Step5 --> Step6 --> Step7 --> Step8
    end

    Pipeline --> Output["Final Price Breakdown DTO"]

    subgraph Storage ["Metadata Pricing Store (Phase 2.3)"]
        Matrix["Base Pricing Matrix"]
        Rules["Pricing Rules Engine"]
        AreaStore["Area Surcharges"]
        CouponStore["Coupons & Discounts"]
    end

    Step1 <--> Matrix
    Step2 <--> Rules
    Step4 <--> AreaStore
    Step6 <--> CouponStore
```

---

## 🔄 2. Calculation Pipeline & Evaluation Sequence

$$\text{Final Total} = \left[ (\text{Base Price} + \sum \text{Attribute Modifiers} + \sum \text{Addons}) \times \text{Seasonal Multiplier} + \text{Area Surcharge} - \text{Discount} \right] + \text{Tax}$$

```mermaid
sequenceDiagram
    autonumber
    participant UI as Presentation (Booking Wizard)
    participant UC as CalculatePricingEstimateUseCase
    participant Engine as PricingEngineService
    participant Cache as Redis / Memory Cache
    participant DB as Pricing Metadata Tables

    UI->>UC: execute(serviceId, packageId, attributeValueIds, areaId, couponCode)
    UC->>Engine: calculatePrice(input)
    Engine->>Cache: getCachedPricingMatrix(serviceId, areaId)
    alt Cache Hit
        Cache-->>Engine: Pricing Ruleset
    else Cache Miss
        Engine->>DB: Query Base Prices, Rules & Surcharges
        DB-->>Engine: Pricing Metadata
        Engine->>Cache: Cache Ruleset (TTL: 1 Hour)
    end

    Engine->>Engine: 1. Evaluate Base & Package Price
    Engine->>Engine: 2. Add Attribute Modifiers (e.g. 2 BHK = +₹500, SUV = +₹300)
    Engine->>Engine: 3. Add Area Surcharge (e.g. Kakkanad = +₹150)
    Engine->>Engine: 4. Apply Time/Seasonal Multipliers (e.g. Weekend = 1.1x)
    Engine->>Engine: 5. Apply Promo Discount (e.g. WELCOME20 = -20%)
    Engine->>Engine: 6. Calculate Deposit Required (e.g. 25% or Flat ₹500)
    Engine->>Engine: 7. Apply GST (18%)
    Engine-->>UC: Return PriceCalculationResultDTO
    UC-->>UI: Display Breakdown & Deposit
```

---

## 🧠 3. Business Rule Engine & Priority Evaluation Order

Every pricing rule is evaluated using a deterministic priority score ($1 \rightarrow 1000$, where lower numbers execute first):

| Priority Range | Rule Category | Example Business Scenario | Evaluation Logic |
| :---: | :--- | :--- | :--- |
| **100 - 199** | **Base Price Rules** | Service + Package + Category | Sets initial subtotal (e.g., House Cleaning + Premium = ₹2,499). |
| **200 - 299** | **Attribute Value Additions** | `BHK_3`, `SUV`, `WEIGHT_5KG` | Adds flat or percentage delta (e.g., 3 BHK = +₹600). |
| **300 - 399** | **Optional Add-on Items** | Balcony Scrubbing, Ironing | Adds standalone feature cost (e.g., Balcony = +₹350). |
| **400 - 499** | **Geographic Area Surcharges** | Distance / Toll Surcharges | Adds travel fee based on pincode (e.g., Remote Area = +₹150). |
| **500 - 599** | **Time & Seasonal Rules** | Weekend / Holiday Demand | Applies demand multiplier (e.g., Sunday = 1.15x). |
| **600 - 699** | **Discounts & Coupons** | `WELCOME20`, Corporate Perk | Subtracts promotional discount (max cap enforced). |
| **700 - 799** | **Deposit Engine** | Minimum Advance Payment | Computes advance deposit required to confirm slot. |
| **800 - 899** | **Tax & Regulatory** | GST / Municipal Tax | Calculates 18% GST on net taxable subtotal. |

---

## 🗄️ 4. Recommended Database Tables (For Phase 2.3)

The pricing architecture recommends introducing 6 normalized metadata tables in Phase 2.3:

1. **`service_base_prices`**: City-tier base prices for service, category, and package combinations.
2. **`service_pricing_rules`**: Generic rule engine table (`rule_code`, `priority`, `condition_jsonb`, `action_jsonb`).
3. **`attribute_value_prices`**: Standalone price adjustments for specific `service_attribute_values`.
4. **`area_surcharges`**: Pincode-specific travel / logistics surcharges.
5. **`deposit_rules`**: Configurable advance deposit rules (flat amount vs percentage vs zero-deposit).
6. **`discount_rules`**: Promotional campaigns, coupon codes, and max discount limits.

---

## 🎛️ 5. Admin Experience Strategy

Administrators will manage pricing without developer intervention via a visual rule builder:
- **Price Matrix Grid**: Edit base rates by city tier (Tier 1 vs Tier 2 cities).
- **Attribute Modifier Panel**: Adjust price add-ons for bedrooms, vehicle models, or laundry weight thresholds.
- **Promo & Campaign Manager**: Create coupon codes with usage limits, expiry dates, and minimum order requirements.
- **Deposit Configurator**: Set percentage or flat deposit requirements per service vertical.

---

## ⚡ 6. Caching & Performance Considerations

1. **Read-Through Caching**: Pricing rulesets for a given `(service_id, area_id)` tuple are cached in Redis / Memory with a 1-hour TTL.
2. **Pre-Calculated Estimate DTOs**: Calculations are performed in-memory (< 5 ms) during checkout.
3. **Zero DB Locks**: Calculations read immutable pricing rulesets; write transactions occur only upon booking submission.
