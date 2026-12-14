import React, { useState } from 'react';
import { usePriceCalculator } from '../../hooks/pricing/usePriceCalculator';
import { HealthIndicator } from '../../components/health/HealthIndicator';
import { AppButton } from '../../components/primitives/AppButton';
import { AppInput } from '../../components/primitives/AppInput';

export const PricingSimulatorPage: React.FC = () => {
  const { calculationResult, isCalculating, calcError, calculate } = usePriceCalculator();

  const [packageBasePrice, setPackageBasePrice] = useState<number>(3499);
  const [attr1, setAttr1] = useState<number>(500);
  const [attr2, setAttr2] = useState<number>(250);
  const [addon1, setAddon1] = useState<number>(300);
  const [couponCode, setCouponCode] = useState<string>('WELCOME10');

  const handleSimulate = async () => {
    await calculate({
      packageBasePrice,
      attributeModifiers: [attr1, attr2],
      addonPrices: [addon1],
      couponCode,
      taxRatePercent: 18,
      depositPercent: 20,
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white tracking-wide">Live Pricing Engine Simulator</h1>
            <HealthIndicator status="Healthy" label="Pipeline Calculator Active" />
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Simulate the 8-stage deterministic pricing calculation pipeline with real-time tax, deposit, and coupon rules.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Simulator Controls Panel */}
        <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <span>⚙️</span> Simulator Input Parameters
          </h3>

          <div className="space-y-3">
            <AppInput
              label="Package Base Price (₹)"
              type="number"
              value={packageBasePrice}
              onChange={(e) => setPackageBasePrice(Number(e.target.value))}
            />
            <div className="grid grid-cols-2 gap-3">
              <AppInput
                label="Attribute Modifier 1 (₹)"
                type="number"
                value={attr1}
                onChange={(e) => setAttr1(Number(e.target.value))}
              />
              <AppInput
                label="Attribute Modifier 2 (₹)"
                type="number"
                value={attr2}
                onChange={(e) => setAttr2(Number(e.target.value))}
              />
            </div>
            <AppInput
              label="Add-on Service Price (₹)"
              type="number"
              value={addon1}
              onChange={(e) => setAddon1(Number(e.target.value))}
            />
            <AppInput
              label="Promotional Coupon Code"
              placeholder="e.g. WELCOME10"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
            />

            <AppButton variant="primary" size="md" className="w-full mt-2" onClick={handleSimulate} isLoading={isCalculating}>
              🧮 Execute Pricing Pipeline Calculation
            </AppButton>

            {calcError && <p className="text-xs text-rose-400">{calcError}</p>}
          </div>
        </div>

        {/* Live Calculation Output Breakdown Panel */}
        <div className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>🧾</span> Deterministic Pricing Output Breakdown
            </h3>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
              IMMUTABLE PIPELINE
            </span>
          </div>

          {calculationResult ? (
            <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>1. Base Package Price:</span>
                <span className="text-zinc-200">₹{calculationResult.basePrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>2. Attribute Modifiers:</span>
                <span className="text-emerald-400">+₹{calculationResult.attributeTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>3. Optional Add-ons:</span>
                <span className="text-emerald-400">+₹{calculationResult.addonTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-300 font-bold border-t border-zinc-800 pt-2">
                <span>Subtotal:</span>
                <span>₹{calculationResult.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>4. Coupon Discount ({calculationResult.appliedCouponCode || 'None'}):</span>
                <span>-₹{calculationResult.couponDiscount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>5. GST Tax (18%):</span>
                <span className="text-zinc-200">+₹{calculationResult.taxAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-cyan-400 font-bold text-sm border-t border-b border-zinc-800 py-2">
                <span>Grand Total:</span>
                <span>₹{calculationResult.grandTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-amber-400 pt-1">
                <span>6. Deposit Required (20%):</span>
                <span className="font-bold">₹{calculationResult.depositRequired.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Balance Due on Delivery:</span>
                <span>₹{calculationResult.balanceDue.toLocaleString()}</span>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center border border-dashed border-zinc-800 rounded-xl text-xs text-zinc-500">
              Click &quot;Execute Pricing Pipeline Calculation&quot; to inspect real-time calculation steps.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
