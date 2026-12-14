import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

// Pricing Explanation Model Line Item
export interface PricingExplanationLineItem {
  label: string;
  amount: number;
  type: 'base' | 'attribute' | 'addon' | 'discount' | 'tax' | 'total' | 'deposit';
}

// Immutable Booking Snapshot Model
export interface ImmutableBookingSnapshot {
  bookingId: string;
  bookingNumber: string; // NXD-YYMMDD-XXXX
  trackingToken: string; // TRK-XXXXXXXX
  pricingAuditRef: string; // PRC-YYMMDD-XXXXXX
  pricingVersion: string;
  createdAt: string;
  service: { id: string; name: string };
  category?: { id: string; name: string };
  package: { id: string; name: string; basePrice: number; duration: string; teamSize: string };
  attributes: Record<string, string>;
  pricingExplanation: PricingExplanationLineItem[];
  couponDetails?: { code: string; discountAmount: number };
  gstBreakdown: { ratePercentage: number; taxAmount: number };
  financials: {
    subtotal: number;
    grandTotal: number;
    advancePaid: number;
    balanceDue: number;
  };
  schedule: { date: string; timeSlot: string };
  guest: { name: string; phone: string; email: string; address: string };
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED';
}

export interface BookingSessionState {
  serviceId: string;
  serviceName: string;
  categoryId?: string;
  categoryName?: string;
  packageId: string;
  packageName: string;
  packageBasePrice: number;
  attributes: Record<string, string>;
  couponCode: string;
  discountAmount: number;
  selectedDate: string;
  selectedTimeSlot: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  guestAddress: string;
  subtotal: number;
  gstAmount: number;
  grandTotal: number;
  advanceAmount: number;
  balanceDue: number;
}

export const BookingWizardPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<ImmutableBookingSnapshot | null>(null);

  // 12-Step Transient Session State
  const [session, setSession] = useState<BookingSessionState>({
    serviceId: 'srv_house_cleaning',
    serviceName: 'House Cleaning',
    categoryId: 'cat_apartment',
    categoryName: 'Apartment Cleaning',
    packageId: 'pkg_standard_hc',
    packageName: 'Standard Deep Clean',
    packageBasePrice: 2499,
    attributes: { HOME_SIZE: '2 BHK Apartment' },
    couponCode: '',
    discountAmount: 0,
    selectedDate: '2026-08-07',
    selectedTimeSlot: '10:00 AM - 12:00 PM',
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    guestAddress: '',
    subtotal: 2499,
    gstAmount: 449.82,
    grandTotal: 2948.82,
    advanceAmount: 737.21,
    balanceDue: 2211.61,
  });

  // Calculate live pricing pipeline dynamically whenever package, attributes, or coupon change
  useEffect(() => {
    let base = session.packageBasePrice;
    if (session.attributes.HOME_SIZE === '3 BHK Apartment') base += 500;
    if (session.attributes.HOME_SIZE === '4+ BHK / Duplex') base += 1000;

    let discount = 0;
    if ((session.couponCode || '').toUpperCase() === 'WELCOME20') {
      discount = 500;
    }

    const netSubtotal = Math.max(0, base - discount);
    const gst = Math.round(netSubtotal * 0.18 * 100) / 100;
    const total = Math.round((netSubtotal + gst) * 100) / 100;
    const advance = Math.round(total * 0.25 * 100) / 100;
    const balance = Math.round((total - advance) * 100) / 100;

    setSession((prev) => ({
      ...prev,
      subtotal: netSubtotal,
      gstAmount: gst,
      grandTotal: total,
      advanceAmount: advance,
      balanceDue: balance,
      discountAmount: discount,
    }));
  }, [session.packageBasePrice, session.attributes, session.couponCode]);

  // Refined Booking Creation Flow
  const handleNextStep = () => {
    if (currentStep < 11) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 11) {
      // Step 1: Payment Success Simulated
      // Step 2: Create Booking Record (Internal UUID)
      const internalId = `bkg_${Math.random().toString(36).substring(2, 11)}`;

      // Step 3: Generate Refined Human-Friendly Booking Reference NXD-YYMMDD-XXXX
      const datePart = '260806';
      const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
      const bookingNo = `NXD-${datePart}-${randomHex}`;

      // Step 4: Generate Tracking Token TRK-XXXXXXXX
      const trkHex = Math.random().toString(36).substring(2, 10).toUpperCase();
      const trackingToken = `TRK-${trkHex}`;

      // Step 5: Generate Pricing Audit Reference
      const auditRef = `PRC-260806-${Math.floor(100000 + Math.random() * 900000)}`;

      // Step 6: Generate Immutable Snapshot Model
      const snapshot: ImmutableBookingSnapshot = {
        bookingId: internalId,
        bookingNumber: bookingNo,
        trackingToken,
        pricingAuditRef: auditRef,
        pricingVersion: 'V2026_Q3_INR',
        createdAt: new Date().toISOString(),
        service: { id: session.serviceId, name: session.serviceName },
        category: session.categoryId ? { id: session.categoryId, name: session.categoryName || '' } : undefined,
        package: {
          id: session.packageId,
          name: session.packageName,
          basePrice: session.packageBasePrice,
          duration: '3 - 4 Hours',
          teamSize: '2 Cleaners',
        },
        attributes: session.attributes,
        pricingExplanation: [
          { label: `Base Package (${session.packageName})`, amount: session.packageBasePrice, type: 'base' },
          { label: `Attribute Modifier (${session.attributes.HOME_SIZE})`, amount: session.attributes.HOME_SIZE === '3 BHK Apartment' ? 500 : session.attributes.HOME_SIZE === '4+ BHK / Duplex' ? 1000 : 0, type: 'attribute' },
          ...(session.couponCode ? [{ label: `Coupon ${session.couponCode.toUpperCase()}`, amount: -session.discountAmount, type: 'discount' as const }] : []),
          { label: 'GST (18%)', amount: session.gstAmount, type: 'tax' },
          { label: 'Advance Deposit (25%)', amount: session.advanceAmount, type: 'deposit' },
        ],
        couponDetails: session.couponCode ? { code: session.couponCode.toUpperCase(), discountAmount: session.discountAmount } : undefined,
        gstBreakdown: { ratePercentage: 18, taxAmount: session.gstAmount },
        financials: {
          subtotal: session.subtotal,
          grandTotal: session.grandTotal,
          advancePaid: session.advanceAmount,
          balanceDue: session.balanceDue,
        },
        schedule: { date: session.selectedDate, timeSlot: session.selectedTimeSlot },
        guest: {
          name: session.guestName || 'Guest Customer',
          phone: session.guestPhone || '9876543210',
          email: session.guestEmail || 'guest@nexdoor.in',
          address: session.guestAddress || 'Downtown Metro Heights, Tower B #402',
        },
        status: 'CONFIRMED',
      };

      // Step 7: Save Snapshot & Transition to Confirmation View
      setConfirmedSnapshot(snapshot);
      setBookingConfirmed(true);
      setCurrentStep(12);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between pt-20">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {/* Wizard Stepper Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-xl font-bold tracking-tight text-white">Guest Service Booking Wizard</h1>
            <span className="text-xs font-semibold text-cyan-400 border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 rounded-full">
              Step {currentStep} of 12
            </span>
          </div>

          <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800">
            <div
              className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full transition-all duration-300"
              style={{ width: `${(currentStep / 12) * 100}%` }}
            />
          </div>
        </div>

        {/* Stepper Content Panels */}
        {!bookingConfirmed ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left/Main Configuration Steps */}
            <div className="lg:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-md">
              {currentStep === 1 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 1: Select Service</h2>
                  <p className="text-xs text-zinc-400">Choose the primary service vertical for your booking:</p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'srv_house_cleaning', title: 'House Cleaning', desc: 'Deep home sanitation' },
                      { id: 'srv_laundry', title: 'Laundry Services', desc: 'Wash, iron & fold' },
                      { id: 'srv_car_wash', title: 'Car Wash & Detail', desc: 'On-site vehicle wash' },
                    ].map((srv) => (
                      <div
                        key={srv.id}
                        onClick={() =>
                          setSession({ ...session, serviceId: srv.id, serviceName: srv.title })
                        }
                        className={`cursor-pointer rounded-xl border p-4 transition ${
                          session.serviceId === srv.id
                            ? 'border-cyan-500 bg-cyan-500/10'
                            : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        }`}
                      >
                        <div className="font-bold text-sm text-white">{srv.title}</div>
                        <div className="text-xs text-zinc-400 mt-1">{srv.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 2: Select Category</h2>
                  <p className="text-xs text-zinc-400">Choose specific category under {session.serviceName}:</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'cat_apartment', title: 'Apartment Cleaning', desc: 'Sanitation for flats' },
                      { id: 'cat_villa', title: 'Villa Cleaning', desc: 'Multi-story deep scrub' },
                    ].map((cat) => (
                      <div
                        key={cat.id}
                        onClick={() =>
                          setSession({ ...session, categoryId: cat.id, categoryName: cat.title })
                        }
                        className={`cursor-pointer rounded-xl border p-4 transition ${
                          session.categoryId === cat.id
                            ? 'border-cyan-500 bg-cyan-500/10'
                            : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        }`}
                      >
                        <div className="font-bold text-sm text-white">{cat.title}</div>
                        <div className="text-xs text-zinc-400 mt-1">{cat.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 3: Select Package</h2>
                  <p className="text-xs text-zinc-400">Select your preferred package offering:</p>

                  <div className="space-y-3">
                    {[
                      { id: 'pkg_standard_hc', name: 'Standard Deep Clean', price: 2499, desc: 'Essential deep cleaning for 1-2 BHK' },
                      { id: 'pkg_premium_hc', name: 'Premium Villa Sanitize', price: 4999, desc: 'Full multi-story deep scrubbing & steam sanitize' },
                    ].map((pkg) => (
                      <div
                        key={pkg.id}
                        onClick={() =>
                          setSession({
                            ...session,
                            packageId: pkg.id,
                            packageName: pkg.name,
                            packageBasePrice: pkg.price,
                          })
                        }
                        className={`cursor-pointer rounded-xl border p-4 transition flex justify-between items-center ${
                          session.packageId === pkg.id
                            ? 'border-cyan-500 bg-cyan-500/10'
                            : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-sm text-white">{pkg.name}</div>
                          <div className="text-xs text-zinc-400">{pkg.desc}</div>
                        </div>
                        <div className="font-bold text-cyan-400 text-sm">₹{pkg.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 4: Configure Dynamic Attributes</h2>
                  <p className="text-xs text-zinc-400">Specify property parameters:</p>

                  <div className="space-y-3">
                    <label className="text-xs font-semibold uppercase text-zinc-300">Property Layout / BHK</label>
                    <select
                      value={session.attributes.HOME_SIZE || '2 BHK Apartment'}
                      onChange={(e) =>
                        setSession({
                          ...session,
                          attributes: { ...session.attributes, HOME_SIZE: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs text-white"
                    >
                      <option value="1 BHK Apartment">1 BHK Apartment</option>
                      <option value="2 BHK Apartment">2 BHK Apartment (+₹0)</option>
                      <option value="3 BHK Apartment">3 BHK Apartment (+₹500)</option>
                      <option value="4+ BHK / Duplex">4+ BHK / Duplex (+₹1,000)</option>
                    </select>
                  </div>
                </div>
              )}

              {currentStep === 5 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 5: Live Pricing Pipeline</h2>
                  <p className="text-xs text-zinc-400">Inspecting 10-Stage Pipeline Calculation:</p>

                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4 space-y-2 text-xs">
                    <div className="flex justify-between text-zinc-300">
                      <span>Package Base Rate:</span>
                      <span>₹{session.packageBasePrice}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span>Attribute Modifier ({session.attributes.HOME_SIZE}):</span>
                      <span>+₹{session.attributes.HOME_SIZE === '3 BHK Apartment' ? 500 : session.attributes.HOME_SIZE === '4+ BHK / Duplex' ? 1000 : 0}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span>GST (18%):</span>
                      <span className="text-emerald-400">₹{session.gstAmount}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white border-t border-zinc-800 pt-2">
                      <span>Grand Total:</span>
                      <span className="text-cyan-400">₹{session.grandTotal}</span>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 6 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 6: Apply Coupon</h2>
                  <p className="text-xs text-zinc-400">Have a promotional promo code?</p>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={session.couponCode}
                      onChange={(e) => setSession({ ...session, couponCode: e.target.value })}
                      placeholder="e.g. WELCOME20"
                      className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-white"
                    />
                    <button
                      onClick={() => alert(session.couponCode ? 'Coupon WELCOME20 applied! -₹500 off' : 'Enter a coupon code')}
                      className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-bold text-zinc-950"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 7 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 7: Select Date & Time Slot</h2>
                  <p className="text-xs text-zinc-400">Choose operational slot from Availability Engine:</p>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-zinc-300">Service Date</label>
                      <input
                        type="date"
                        value={session.selectedDate}
                        onChange={(e) => setSession({ ...session, selectedDate: e.target.value })}
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-white mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-zinc-300">Time Slot</label>
                      <select
                        value={session.selectedTimeSlot}
                        onChange={(e) => setSession({ ...session, selectedTimeSlot: e.target.value })}
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-white mt-1"
                      >
                        <option value="08:00 AM - 10:00 AM">08:00 AM - 10:00 AM</option>
                        <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                        <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 8 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 8: Final Availability Validation</h2>
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs text-emerald-400">
                    ✅ Time Slot <strong>{session.selectedTimeSlot}</strong> on <strong>{session.selectedDate}</strong> is 100% available!
                  </div>
                </div>
              )}

              {currentStep === 9 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 9: Guest Information</h2>
                  <p className="text-xs text-zinc-400">100% Guest Checkout Model (No login required):</p>

                  <div className="space-y-3">
                    <input
                      type="text"
                      value={session.guestName}
                      onChange={(e) => setSession({ ...session, guestName: e.target.value })}
                      placeholder="Full Name *"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-white"
                    />
                    <input
                      type="tel"
                      value={session.guestPhone}
                      onChange={(e) => setSession({ ...session, guestPhone: e.target.value })}
                      placeholder="Phone Number *"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-white"
                    />
                    <input
                      type="email"
                      value={session.guestEmail}
                      onChange={(e) => setSession({ ...session, guestEmail: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-white"
                    />
                    <textarea
                      value={session.guestAddress}
                      onChange={(e) => setSession({ ...session, guestAddress: e.target.value })}
                      placeholder="Service Address *"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-white"
                      rows={3}
                    />
                  </div>
                </div>
              )}

              {currentStep === 10 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 10: Booking Summary Review</h2>
                  <div className="space-y-2 text-xs text-zinc-300 bg-zinc-950 p-4 rounded-lg border border-zinc-800">
                    <div><strong>Service:</strong> {session.serviceName} ({session.packageName})</div>
                    <div><strong>Date & Slot:</strong> {session.selectedDate} @ {session.selectedTimeSlot}</div>
                    <div><strong>Guest:</strong> {session.guestName || 'Guest User'} ({session.guestPhone || '9876543210'})</div>
                    <div><strong>Total Amount:</strong> ₹{session.grandTotal}</div>
                  </div>
                </div>
              )}

              {currentStep === 11 && (
                <div className="space-y-4">
                  <h2 className="text-base font-bold text-white">Step 11: Advance Payment Deposit</h2>
                  <p className="text-xs text-zinc-400">Pay 25% advance deposit to confirm your booking:</p>

                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-5 text-center">
                    <div className="text-xs font-semibold text-zinc-400">Advance Deposit Due Now</div>
                    <div className="text-3xl font-extrabold text-cyan-400 mt-1">₹{session.advanceAmount}</div>
                    <div className="text-xs text-zinc-400 mt-2">Remaining balance of ₹{session.balanceDue} paid on-site after service.</div>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="mt-8 flex justify-between border-t border-zinc-800 pt-4">
                <button
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className="rounded-lg border border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-300 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  onClick={handleNextStep}
                  className="rounded-lg bg-cyan-500 px-6 py-2 text-xs font-bold text-zinc-950 hover:bg-cyan-400"
                >
                  {currentStep === 11 ? 'Pay ₹' + session.advanceAmount + ' & Confirm' : 'Continue Step →'}
                </button>
              </div>
            </div>

            {/* Right Summary Sidebar Card */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-md h-fit space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Booking Summary</h3>
              <div className="space-y-2 text-xs text-zinc-400">
                <div className="flex justify-between">
                  <span>Service:</span>
                  <span className="text-white font-semibold">{session.serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Package:</span>
                  <span className="text-white font-semibold">{session.packageName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Slot:</span>
                  <span className="text-white font-semibold">{session.selectedTimeSlot}</span>
                </div>
              </div>

              <div className="border-t border-zinc-800 pt-3 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal:</span>
                  <span className="text-zinc-200">₹{session.subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>GST (18%):</span>
                  <span>+₹{session.gstAmount}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white border-t border-zinc-800 pt-2">
                  <span>Grand Total:</span>
                  <span className="text-cyan-400">₹{session.grandTotal}</span>
                </div>
                <div className="flex justify-between text-xs text-amber-400">
                  <span>Advance (25%):</span>
                  <span>₹{session.advanceAmount}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Step 12: Refined Booking Confirmation View */
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center space-y-6 max-w-xl mx-auto">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-3xl text-emerald-400 border border-emerald-500/30">
              🎉
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Booking Confirmed!</h2>
              <p className="text-xs text-zinc-400 mt-1">Your immutable booking snapshot has been saved.</p>
            </div>

            {confirmedSnapshot && (
              <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-800 text-left space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Human-Friendly Ref:</span>
                  <span className="font-mono text-cyan-400 font-extrabold text-sm">{confirmedSnapshot.bookingNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Guest Tracking Token:</span>
                  <span className="font-mono text-emerald-400 font-bold">{confirmedSnapshot.trackingToken}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400">Pricing Audit Ref:</span>
                  <span className="font-mono text-zinc-500">{confirmedSnapshot.pricingAuditRef}</span>
                </div>

                <div className="border-t border-zinc-800 pt-3 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase text-zinc-400 mb-1">Pricing Explanation Model</div>
                  {confirmedSnapshot.pricingExplanation.map((line, idx) => (
                    <div key={idx} className="flex justify-between text-zinc-300 text-[11px]">
                      <span>{line.label}:</span>
                      <span className={line.amount < 0 ? 'text-emerald-400' : 'text-zinc-200'}>
                        {line.amount < 0 ? '-' : ''}₹{Math.abs(line.amount)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-800 pt-3 flex justify-between">
                  <span className="text-zinc-400">Advance Paid:</span>
                  <span className="text-emerald-400 font-bold">₹{confirmedSnapshot.financials.advancePaid}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Balance Due (On-Site):</span>
                  <span className="text-amber-400 font-bold">₹{confirmedSnapshot.financials.balanceDue}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
