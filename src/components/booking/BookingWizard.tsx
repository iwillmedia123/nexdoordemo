import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon,
  Car,
  Shirt,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  FileText,
  AlertCircle,
  Truck,
  Scale,
  ChevronLeft,
  ChevronRight,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { RefundableBanner } from '../common/RefundableBanner';
import { HousePricingCalculator } from '../pricing/HousePricingCalculator';
import { CarWashCalculator } from '../pricing/CarWashCalculator';
import { LaundryCalculator } from '../pricing/LaundryCalculator';
import { HOUSE_CATEGORIES, VEHICLE_CATEGORIES } from '../../mock/categories';
import { calculateLaundryPrice, DEMO_BOOKING_DEPOSIT } from '../../mock/pricing';
import { supabase } from '../../infrastructure/supabase/supabaseClient';
import type { ServiceId, HouseCategoryKey, VehicleCategoryKey, LaundryPackageKey, LaundrySpeedKey, LaundryQualityKey } from '../../types';

const SERVICEABLE_LOCATIONS = [
  { id: 'Kakkanad', name: 'Kakkanad', zone: 'SmartCity, Infopark & Seaport-Airport Rd', pincode: '682030' },
  { id: 'Edappally', name: 'Edappally', zone: 'Lulu Mall & Bypass Corridor', pincode: '682024' },
  { id: 'Kalamassery', name: 'Kalamassery', zone: 'CUSAT & Apollo Hospital Zone', pincode: '682022' },
  { id: 'Ernakulam Central', name: 'Marine Drive & MG Road', zone: 'Ernakulam Commercial Central', pincode: '682011' },
  { id: 'Vytila', name: 'Vytila & Thripunithura', zone: 'Mobility Hub & Metro Corridor', pincode: '682019' },
  { id: 'Aluva', name: 'Aluva & Angamaly', zone: 'Cochin Airport Highway Belt', pincode: '683101' }
];

export const BookingWizard: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Step state (1 to 6)
  const [step, setStep] = useState<number>(Number(searchParams.get('step')) || 1);

  // Form selections
  const [serviceId, setServiceId] = useState<ServiceId>((searchParams.get('service') as ServiceId) || 'house-cleaning');
  const [houseCategory, setHouseCategory] = useState<HouseCategoryKey>((searchParams.get('category') as HouseCategoryKey) || '2-bhk');
  const [housePlan, setHousePlan] = useState<'standard' | 'premium'>((searchParams.get('plan') as any) || 'premium');

  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategoryKey>((searchParams.get('vehicle') as VehicleCategoryKey) || 'sedan');
  const [carPackage, setCarPackage] = useState<'basic' | 'premium' | 'interior' | 'complete'>((searchParams.get('package') as any) || 'premium');

  const [laundryWeight, setLaundryWeight] = useState<number>(Number(searchParams.get('weight')) || 5);
  const [laundryPackage, setLaundryPackage] = useState<LaundryPackageKey>((searchParams.get('pkg') as LaundryPackageKey) || 'wash-iron');
  const [laundrySpeed] = useState<LaundrySpeedKey>((searchParams.get('speed') as LaundrySpeedKey) || 'normal');
  const [laundryQuality] = useState<LaundryQualityKey>((searchParams.get('quality') as LaundryQualityKey) || 'premium');

  // Date & Time Scheduling State
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);
  const [selectedDateObj, setSelectedDateObj] = useState<Date>(todayDate);
  const [currentCalendarView, setCurrentCalendarView] = useState<Date>(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:30 AM');

  // Location & Address State
  const [area, setArea] = useState<string>(searchParams.get('location') || 'Kakkanad');
  const [pincode, setPincode] = useState<string>('682030');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [customRequirements, setCustomRequirements] = useState('');
  const [stepError, setStepError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Booking completion state
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const wizardLocationRef = React.useRef<HTMLDivElement>(null);
  const timeSlotsRef = React.useRef<HTMLDivElement>(null);
  const footerNavRef = React.useRef<HTMLDivElement>(null);

  const mobileAutoSlide = (targetRef: React.RefObject<HTMLDivElement | null>) => {
    if (window.innerWidth <= 992 && targetRef.current) {
      setTimeout(() => {
        targetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  };

  const handleServiceSelect = (sId: ServiceId) => {
    setServiceId(sId);
    mobileAutoSlide(wizardLocationRef);
  };

  const handleLocationSelect = (locName: string, locPincode: string) => {
    setArea(locName);
    setPincode(locPincode);
    mobileAutoSlide(footerNavRef);
  };

  const handleCategorySelect = (setter: (val: any) => void, val: any) => {
    setter(val);
    mobileAutoSlide(footerNavRef);
  };

  const handlePlanSelect = (setter: (val: any) => void, val: any) => {
    setter(val);
    mobileAutoSlide(footerNavRef);
  };

  const handleDateSelect = (cellDate: Date) => {
    setSelectedDateObj(cellDate);
    mobileAutoSlide(timeSlotsRef);
  };

  const handleTimeSlotSelect = (slot: string) => {
    setSelectedTimeSlot(slot);
    mobileAutoSlide(footerNavRef);
  };

  // Scroll to top of wizard on step change
  React.useEffect(() => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }, [step]);

  const activeHouseCat = HOUSE_CATEGORIES.find((c) => c.id === houseCategory) || HOUSE_CATEGORIES[1];
  const activeVehicle = VEHICLE_CATEGORIES.find((v) => v.id === vehicleCategory) || VEHICLE_CATEGORIES[1];

  // Formatted date string (e.g., "Monday, 3 August 2026")
  const formattedSelectedDate = selectedDateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Price calculations
  const getEstimatedPrice = () => {
    if (serviceId === 'house-cleaning') {
      const plan = housePlan === 'premium' ? activeHouseCat.premium : activeHouseCat.standard;
      return plan.priceNumeric || 2499;
    } else if (serviceId === 'car-wash') {
      return activeVehicle.packages[carPackage].price;
    } else {
      const lCalc = calculateLaundryPrice(laundryWeight, laundryPackage, laundrySpeed, laundryQuality);
      return lCalc.total;
    }
  };

  const estimatedTotal = getEstimatedPrice();
  const isCustomHouse = serviceId === 'house-cleaning' && (houseCategory === 'custom' || houseCategory === 'villa');
  const laundryCalcDetails = calculateLaundryPrice(laundryWeight, laundryPackage, laundrySpeed, laundryQuality);

  const validateContactStep = (): boolean => {
    const trimmedEmail = email.trim();
    if (!fullName.trim()) {
      setStepError('Please enter your full name.');
      return false;
    }
    if (!phone.trim()) {
      setStepError('Please enter your phone number.');
      return false;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStepError('Please enter a valid email address so we can send your booking confirmation and receipt.');
      return false;
    }
    if (!addressLine.trim()) {
      setStepError('Please enter your street / flat / building address.');
      return false;
    }
    setStepError(null);
    return true;
  };

  const handleContinueStep = () => {
    if (step === 5 && !validateContactStep()) {
      return;
    }
    setStepError(null);
    setStep(step + 1);
  };

  const handlePayDemoDeposit = async () => {
    if (!validateContactStep()) {
      setStep(5);
      return;
    }

    setIsSubmitting(true);
    const randomRef = 'NEX-' + Math.floor(100000 + Math.random() * 900000);
    const isoDate = `${selectedDateObj.getFullYear()}-${String(selectedDateObj.getMonth() + 1).padStart(2, '0')}-${String(selectedDateObj.getDate()).padStart(2, '0')}`;
    const serviceDisplayName =
      serviceId === 'house-cleaning'
        ? `House Cleaning (${houseCategory.toUpperCase()})`
        : serviceId === 'car-wash'
        ? `Car Wash (${vehicleCategory.toUpperCase()})`
        : `Doorstep Laundry (${laundryWeight}kg - ${laundryPackage})`;
    const categoryOrPackage =
      serviceId === 'house-cleaning'
        ? `${houseCategory} / ${housePlan}`
        : serviceId === 'car-wash'
        ? `${vehicleCategory} / ${carPackage}`
        : `${laundryWeight}kg ${laundryPackage} (${laundrySpeed}, ${laundryQuality})`;

    try {
      if (supabase) {
        const { error: insertError } = await supabase.from('bookings').insert({
          id: `bk_${Date.now()}`,
          reference_id: randomRef,
          service_id: serviceId,
          service_name: serviceDisplayName,
          category_key: serviceId === 'house-cleaning' ? houseCategory : serviceId === 'car-wash' ? vehicleCategory : null,
          package_key: serviceId === 'car-wash' ? carPackage : serviceId === 'laundry' ? laundryPackage : null,
          plan_type: serviceId === 'house-cleaning' ? housePlan : null,
          category_or_package: categoryOrPackage,
          laundry_weight: serviceId === 'laundry' ? laundryWeight : null,
          laundry_package: serviceId === 'laundry' ? laundryPackage : null,
          selected_date: isoDate,
          selected_time_slot: selectedTimeSlot,
          customer_name: fullName.trim(),
          customer_phone: phone.trim(),
          customer_email: email.trim().toLowerCase(),
          address: addressLine.trim(),
          area,
          pincode,
          estimated_total: isCustomHouse ? 0 : estimatedTotal,
          deposit_amount: DEMO_BOOKING_DEPOSIT,
          status: 'pending',
          assigned_technician: 'Unassigned',
          assigned_staff: 'Unassigned',
          notes: customRequirements.trim() || null,
        });

        if (insertError) {
          console.error('Supabase booking insert failed:', insertError.message);
        }
      }
    } catch (err) {
      console.error('Unexpected error persisting booking:', err);
    } finally {
      setIsSubmitting(false);
    }

    // Trigger celebration confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setBookingRef(randomRef);
    setIsSuccess(true);
  };

  // 6 Unified Steps List
  const stepsList = [
    { num: 1, title: 'Service & Location' },
    { num: 2, title: 'Category' },
    { num: 3, title: 'Package Specifications' },
    { num: 4, title: 'Schedule (Date & Time)' },
    { num: 5, title: 'Address & Custom Needs' },
    { num: 6, title: 'Payment' }
  ];

  // Calendar rendering math
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const calYear = currentCalendarView.getFullYear();
  const calMonth = currentCalendarView.getMonth();
  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const startingDay = getFirstDayOfMonth(calYear, calMonth);
  const monthName = currentCalendarView.toLocaleString('default', { month: 'long' });

  const handlePrevMonth = () => {
    setCurrentCalendarView(new Date(calYear, calMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentCalendarView(new Date(calYear, calMonth + 1, 1));
  };

  if (isSuccess) {
    return (
      <div className="glass-card" style={{ padding: '48px', maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: '#10B981',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 24px auto',
          boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)'
        }}>
          <CheckCircle2 size={40} />
        </div>

        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1C2677', marginBottom: '8px' }}>
          Booking Confirmed! 🎉
        </h2>
        <p style={{ fontSize: '1rem', color: '#64748B', marginBottom: '24px' }}>
          Your service has been scheduled successfully with NEXDOOR Cleaning Solutions.
          {email.trim() && (
            <>
              {' '}A confirmation email and booking updates will be sent to{' '}
              <strong style={{ color: '#1C2677' }}>{email.trim()}</strong>.
            </>
          )}
        </p>

        <div style={{
          background: '#F8FAFC',
          borderRadius: '16px',
          padding: '24px',
          textAlign: 'left',
          marginBottom: '24px',
          border: '1px solid #E2E8F0',
          fontSize: '0.9rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#64748B' }}>Booking Reference:</span>
            <span style={{ fontWeight: 800, color: '#1C2677' }}>{bookingRef}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#64748B' }}>Service Scheduled:</span>
            <span style={{ fontWeight: 700, color: '#1B2236', textTransform: 'capitalize' }}>
              {serviceId.replace('-', ' ')} {serviceId === 'house-cleaning' ? `(${houseCategory})` : serviceId === 'car-wash' ? `(${vehicleCategory})` : `(${laundryWeight}kg - ${laundryPackage})`}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#64748B' }}>Scheduled Date & Time:</span>
            <span style={{ fontWeight: 700, color: '#1B2236' }}>{formattedSelectedDate} at {selectedTimeSlot}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#64748B' }}>Service Location:</span>
            <span style={{ fontWeight: 700, color: '#1B2236' }}>{area}, Kochi ({pincode})</span>
          </div>
          {customRequirements && (
            <div style={{ marginBottom: '12px', background: 'rgba(41, 195, 190, 0.1)', padding: '10px 14px', borderRadius: '10px' }}>
              <span style={{ fontWeight: 700, color: '#1C2677', display: 'block' }}>Custom Needs & Special Notes:</span>
              <span style={{ color: '#334155' }}>"{customRequirements}"</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ color: '#64748B' }}>Estimated Total:</span>
            <span style={{ fontWeight: 700, color: '#1B2236' }}>
              {isCustomHouse ? 'Quote / Inspection' : `₹${estimatedTotal}`}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid #CBD5E1' }}>
            <span style={{ fontWeight: 700, color: '#10B981' }}>Refundable Deposit Paid (Demo):</span>
            <span style={{ fontWeight: 800, color: '#10B981' }}>₹{DEMO_BOOKING_DEPOSIT}</span>
          </div>
        </div>

        <RefundableBanner variant="full" />

        <div style={{ marginTop: '32px', display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button onClick={() => navigate('/')} className="btn-primary">
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1020px', margin: '0 auto' }}>
      {/* Wizard Header Progress Bar (6 Steps) */}
      <div style={{ marginBottom: '24px' }}>
        <div
          className="category-scroll-bar"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            paddingBottom: '4px',
            gap: '12px'
          }}
        >
          {stepsList.map((s) => (
            <div
              key={s.num}
              onClick={() => s.num < step && setStep(s.num)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: s.num < step ? 'pointer' : 'default',
                opacity: s.num <= step ? 1 : 0.4,
                flexShrink: 0,
                whiteSpace: 'nowrap'
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                background: s.num === step ? '#29C3BE' : s.num < step ? '#1C2677' : '#E2E8F0',
                color: s.num <= step ? '#FFFFFF' : '#64748B',
                fontWeight: 700,
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {s.num < step ? '✓' : s.num}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: s.num === step ? 700 : 500, color: '#1B2236', whiteSpace: 'nowrap' }}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        <div style={{ width: '100%', height: '6px', background: '#E2E8F0', borderRadius: '3px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${(step / 6) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #1C2677 0%, #29C3BE 100%)',
              transition: 'width 0.3s ease'
            }}
          />
        </div>
      </div>

      {/* Prominent Refundable Deposit Banner - SHOWN ONLY ON STEP 6 PAYMENT */}
      {step === 6 && (
        <div style={{ marginBottom: '24px' }}>
          <RefundableBanner variant="compact" />
        </div>
      )}

      {/* Main Wizard Card */}
      <div className="glass-card booking-main-card" style={{ padding: '36px', borderRadius: '24px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            {/* STEP 1: Select Service & Service Location */}
            {step === 1 && (
              <div>
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', marginBottom: '4px' }}>
                    Step 1: Select Primary Service & Serviceable Location
                  </h3>
                  <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                    Choose your required service and confirm your service area in Kochi for dispatch availability.
                  </p>
                </div>

                {/* 1. Primary Service Selection */}
                <div style={{ marginBottom: '32px' }}>
                  <label style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1C2677', display: 'block', marginBottom: '12px' }}>
                    1. Choose Primary Service Category
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                    <div
                      onClick={() => handleServiceSelect('house-cleaning')}
                      style={{
                        padding: '20px',
                        borderRadius: '20px',
                        border: serviceId === 'house-cleaning' ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                        background: serviceId === 'house-cleaning' ? 'rgba(41, 195, 190, 0.08)' : '#F8FAFC',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: serviceId === 'house-cleaning' ? '0 8px 20px rgba(41, 195, 190, 0.15)' : 'none'
                      }}
                    >
                      <HomeIcon size={28} style={{ color: '#29C3BE', marginBottom: '10px' }} />
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1B2236', marginBottom: '4px' }}>House Cleaning</h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0 }}>1 BHK to Villas, Standard & Premium deep cleans</p>
                    </div>

                    <div
                      onClick={() => handleServiceSelect('car-wash')}
                      style={{
                        padding: '20px',
                        borderRadius: '20px',
                        border: serviceId === 'car-wash' ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                        background: serviceId === 'car-wash' ? 'rgba(41, 195, 190, 0.08)' : '#F8FAFC',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: serviceId === 'car-wash' ? '0 8px 20px rgba(41, 195, 190, 0.15)' : 'none'
                      }}
                    >
                      <Car size={28} style={{ color: '#1C2677', marginBottom: '10px' }} />
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1B2236', marginBottom: '4px' }}>Car Wash & Detailing</h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0 }}>Doorstep foam wash, interior spa & polish</p>
                    </div>

                    <div
                      onClick={() => handleServiceSelect('laundry')}
                      style={{
                        padding: '20px',
                        borderRadius: '20px',
                        border: serviceId === 'laundry' ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                        background: serviceId === 'laundry' ? 'rgba(41, 195, 190, 0.08)' : '#F8FAFC',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        boxShadow: serviceId === 'laundry' ? '0 8px 20px rgba(41, 195, 190, 0.15)' : 'none'
                      }}
                    >
                      <Shirt size={28} style={{ color: '#F59E0B', marginBottom: '10px' }} />
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1B2236', marginBottom: '4px' }}>Laundry Services</h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0 }}>Weight-based, free pickup for 2kg+</p>
                    </div>
                  </div>
                </div>

                {/* 2. Serviceable Location Picker */}
                <div ref={wizardLocationRef}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <MapPin size={20} style={{ color: '#29C3BE' }} />
                    <label style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1C2677' }}>
                      2. Select Your Service Location (Kochi Dispatch Hubs)
                    </label>
                  </div>
                  <p style={{ fontSize: '0.825rem', color: '#64748B', marginBottom: '16px' }}>
                    Select your area to verify active team dispatch & guaranteed arrival slots.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
                    {SERVICEABLE_LOCATIONS.map((loc) => {
                      const isSelected = area.toLowerCase().includes(loc.id.toLowerCase()) || loc.id.toLowerCase().includes(area.toLowerCase());
                      return (
                        <div
                          key={loc.id}
                          onClick={() => handleLocationSelect(loc.name, loc.pincode)}
                          style={{
                            padding: '16px 20px',
                            borderRadius: '16px',
                            border: isSelected ? '2px solid #29C3BE' : '1px solid #E2E8F0',
                            background: isSelected ? '#1C2677' : '#F8FAFC',
                            color: isSelected ? '#FFFFFF' : '#1B2236',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                          }}
                        >
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <MapPin size={16} style={{ color: isSelected ? '#29C3BE' : '#64748B' }} />
                              {loc.name}
                            </div>
                            <div style={{ fontSize: '0.75rem', opacity: 0.8, color: isSelected ? '#CBD5E1' : '#64748B' }}>
                              {loc.zone} ({loc.pincode})
                            </div>
                          </div>

                          {isSelected && (
                            <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#29C3BE', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                              ✓
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Choose Category */}
            {step === 2 && (
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', marginBottom: '8px' }}>
                  Step 2: Choose Category
                </h3>

                {serviceId === 'house-cleaning' && (
                  <div>
                    <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '20px' }}>
                      Select your home layout or choose Custom Size for customized requests.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                      {HOUSE_CATEGORIES.map((cat) => (
                        <div
                          key={cat.id}
                          onClick={() => handleCategorySelect(setHouseCategory, cat.id)}
                          style={{
                            padding: '20px',
                            borderRadius: '16px',
                            border: houseCategory === cat.id ? '2px solid #29C3BE' : '1px solid #E2E8F0',
                            background: houseCategory === cat.id ? '#1C2677' : '#F8FAFC',
                            color: houseCategory === cat.id ? '#FFFFFF' : '#1B2236',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '4px' }}>{cat.label}</div>
                          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{cat.sqftRange}</div>
                          {(cat.id === 'custom' || cat.id === 'villa') && (
                            <span style={{ display: 'inline-block', marginTop: '8px', fontSize: '0.7rem', fontWeight: 700, background: '#F59E0B', color: '#FFF', padding: '2px 8px', borderRadius: '10px' }}>
                              Customised Scope
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {serviceId === 'car-wash' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                    {VEHICLE_CATEGORIES.map((veh) => (
                      <div
                        key={veh.id}
                        onClick={() => handleCategorySelect(setVehicleCategory, veh.id)}
                        style={{
                          padding: '18px',
                          borderRadius: '16px',
                          border: vehicleCategory === veh.id ? '2px solid #29C3BE' : '1px solid #E2E8F0',
                          background: vehicleCategory === veh.id ? '#1C2677' : '#F8FAFC',
                          color: vehicleCategory === veh.id ? '#FFFFFF' : '#1B2236',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', marginBottom: '4px' }}>{veh.label}</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{veh.examples}</div>
                      </div>
                    ))}
                  </div>
                )}

                {serviceId === 'laundry' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <label style={{ fontWeight: 700, fontSize: '1rem', color: '#1C2677', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Scale size={18} style={{ color: '#29C3BE' }} /> Select Total Weight (Kg)
                      </label>
                      <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#29C3BE' }}>
                        {laundryWeight} Kg
                      </span>
                    </div>

                    <input
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={laundryWeight}
                      onChange={(e) => handleCategorySelect(setLaundryWeight, Number(e.target.value))}
                      style={{
                        width: '100%',
                        accentColor: '#29C3BE',
                        height: '8px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginBottom: '16px'
                      }}
                    />

                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
                      {[1, 2, 3, 5, 10, 15, 20].map((w) => (
                        <button
                          key={w}
                          onClick={() => handleCategorySelect(setLaundryWeight, w)}
                          style={{
                            padding: '10px 20px',
                            borderRadius: '14px',
                            fontWeight: 700,
                            background: laundryWeight === w ? '#1C2677' : '#F1F5F9',
                            color: laundryWeight === w ? '#FFFFFF' : '#1B2236',
                            border: 'none',
                            cursor: 'pointer'
                          }}
                        >
                          {w} Kg {w === 2 && '🌟 Free Delivery'}
                        </button>
                      ))}
                    </div>

                    <div style={{
                      padding: '14px',
                      borderRadius: '14px',
                      background: laundryCalcDetails.isPickupFree ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                      border: `1px solid ${laundryCalcDetails.isPickupFree ? '#10B981' : '#F59E0B'}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: laundryCalcDetails.isPickupFree ? '#065F46' : '#92400E'
                    }}>
                      <Truck size={20} />
                      {laundryCalcDetails.isPickupFree ? (
                        <span>🎉 <strong>FREE Pickup & Doorstep Delivery</strong> on above 2kg</span>
                      ) : (
                        <span>⚠️ Order under 2kg applies ₹80 Pickup fee. Add {2 - laundryWeight}kg for FREE delivery!</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: Detailed Package / Plan Specifications */}
            {step === 3 && (
              <div>
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', marginBottom: '4px' }}>
                    Step 3: Choose Package & Review Detailed Specifications
                  </h3>
                  <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                    Review exact included & excluded service items for your selected category ({serviceId === 'house-cleaning' ? activeHouseCat.label : serviceId === 'car-wash' ? activeVehicle.label : `${laundryWeight} Kg Load`}).
                  </p>
                </div>

                {serviceId === 'house-cleaning' && (
                  <HousePricingCalculator
                    initialCategory={houseCategory}
                    selectedPlan={housePlan}
                    onSelectPlan={(plan) => handlePlanSelect(setHousePlan, plan)}
                    hideHeader={true}
                  />
                )}

                {serviceId === 'car-wash' && (
                  <CarWashCalculator
                    initialVehicle={vehicleCategory}
                    selectedPackage={carPackage}
                    onSelectPackage={(pkg) => handlePlanSelect(setCarPackage, pkg)}
                    hideHeader={true}
                  />
                )}

                {serviceId === 'laundry' && (
                  <LaundryCalculator
                    initialWeight={laundryWeight}
                    selectedPackage={laundryPackage}
                    onSelectPackage={(pkg) => handlePlanSelect(setLaundryPackage, pkg)}
                    hideHeader={true}
                  />
                )}
              </div>
            )}

            {/* STEP 4: UNIFIED SCHEDULE (CALENDAR PICKER + TIME SLOTS + SERVICE DETAILS SIDEBAR) */}
            {step === 4 && (
              <div>
                <div style={{ marginBottom: '24px' }}>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', marginBottom: '4px' }}>
                    Schedule Your Service
                  </h3>
                  <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                    Check out our availability and book the date and time that works best for you.
                  </p>
                </div>

                {/* Main 3-Column Schedule Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr 280px', gap: '24px' }} className="schedule-unified-grid">
                  
                  {/* Column 1: Interactive Mini Calendar */}
                  <div style={{ background: '#F8FAFC', padding: '20px', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
                    
                    {/* Calendar Month Selector Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      {(() => {
                        const now = new Date();
                        const isPrevMonthDisabled = calYear < now.getFullYear() || (calYear === now.getFullYear() && calMonth <= now.getMonth());
                        return (
                          <button
                            disabled={isPrevMonthDisabled}
                            onClick={isPrevMonthDisabled ? undefined : handlePrevMonth}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              cursor: isPrevMonthDisabled ? 'not-allowed' : 'pointer',
                              padding: '6px',
                              borderRadius: '8px',
                              color: '#1C2677',
                              opacity: isPrevMonthDisabled ? 0.3 : 1
                            }}
                          >
                            <ChevronLeft size={18} />
                          </button>
                        );
                      })()}
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1C2677' }}>
                        {monthName} {calYear}
                      </span>
                      <button onClick={handleNextMonth} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#1C2677' }}>
                        <ChevronRight size={18} />
                      </button>
                    </div>

                    {/* Day Headers (Sun Mon Tue Wed Thu Fri Sat) */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#64748B', marginBottom: '10px' }}>
                      <span>Sun</span>
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                    </div>

                    {/* Days Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center' }}>
                      {/* Empty padding cells for month start */}
                      {Array.from({ length: startingDay }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}

                      {/* Day Cells */}
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const dayNum = i + 1;
                        const cellDate = new Date(calYear, calMonth, dayNum);
                        const todayZero = new Date();
                        todayZero.setHours(0, 0, 0, 0);

                        const isPastDate = cellDate.getTime() < todayZero.getTime();
                        const isSelected = selectedDateObj.getDate() === dayNum &&
                                          selectedDateObj.getMonth() === calMonth &&
                                          selectedDateObj.getFullYear() === calYear;

                        return (
                          <button
                            key={dayNum}
                            disabled={isPastDate}
                            onClick={isPastDate ? undefined : () => handleDateSelect(cellDate)}
                            style={{
                              aspectRatio: '1',
                              borderRadius: '50%',
                              border: 'none',
                              background: isSelected ? '#1C2677' : 'transparent',
                              color: isPastDate ? '#CBD5E1' : isSelected ? '#FFFFFF' : '#1B2236',
                              fontWeight: isSelected ? 800 : 500,
                              fontSize: '0.85rem',
                              cursor: isPastDate ? 'not-allowed' : 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '2px',
                              opacity: isPastDate ? 0.35 : 1,
                              textDecoration: isPastDate ? 'line-through' : 'none',
                              transition: 'all 0.15s'
                            }}
                          >
                            <span>{dayNum}</span>
                            {isSelected && <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#29C3BE' }} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 2: Available Time Slots */}
                  <div ref={timeSlotsRef} style={{ background: '#F8FAFC', padding: '20px', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <h4 style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1C2677', margin: 0 }}>
                        Availability for {selectedDateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      </h4>
                      <span style={{ fontSize: '0.75rem', color: '#64748B' }}>India Standard Time (IST)</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '10px' }}>
                      {[
                        '08:30 AM',
                        '10:00 AM',
                        '11:30 AM',
                        '01:00 PM',
                        '02:30 PM',
                        '04:00 PM',
                        '05:30 PM',
                        '07:00 PM'
                      ].map((slot) => {
                        const isSlotSelected = selectedTimeSlot.startsWith(slot) || selectedTimeSlot === slot;
                        const now = new Date();
                        const selectedZero = new Date(selectedDateObj);
                        selectedZero.setHours(0, 0, 0, 0);
                        const todayZero = new Date();
                        todayZero.setHours(0, 0, 0, 0);

                        const isToday = selectedZero.getTime() === todayZero.getTime();
                        let isSlotPast = false;

                        if (isToday) {
                          const [timeStr, period] = slot.split(' ');
                          const [hourStr, minStr] = timeStr.split(':');
                          let hour = parseInt(hourStr, 10);
                          if (period === 'PM' && hour < 12) hour += 12;
                          if (period === 'AM' && hour === 12) hour = 0;
                          const slotTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, parseInt(minStr, 10));
                          if (slotTime.getTime() < now.getTime()) {
                            isSlotPast = true;
                          }
                        }

                        return (
                          <button
                            key={slot}
                            disabled={isSlotPast}
                            onClick={isSlotPast ? undefined : () => handleTimeSlotSelect(slot)}
                            style={{
                              padding: '12px 10px',
                              borderRadius: '12px',
                              fontWeight: 700,
                              fontSize: '0.85rem',
                              background: isSlotPast ? '#F1F5F9' : isSlotSelected ? '#1C2677' : '#FFFFFF',
                              color: isSlotPast ? '#CBD5E1' : isSlotSelected ? '#FFFFFF' : '#1B2236',
                              border: `1.5px solid ${isSlotPast ? '#E2E8F0' : isSlotSelected ? '#1C2677' : '#E2E8F0'}`,
                              cursor: isSlotPast ? 'not-allowed' : 'pointer',
                              opacity: isSlotPast ? 0.4 : 1,
                              textDecoration: isSlotPast ? 'line-through' : 'none',
                              boxShadow: isSlotSelected && !isSlotPast ? '0 4px 12px rgba(28, 38, 119, 0.2)' : 'none',
                              transition: 'all 0.15s',
                              textAlign: 'center'
                            }}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 3: Service Details Sidebar Summary */}
                  <div style={{
                    background: 'linear-gradient(180deg, #1C2677 0%, #151D5C 100%)',
                    borderRadius: '20px',
                    padding: '20px',
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 12px 30px rgba(28, 38, 119, 0.2)'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#29C3BE', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                        Service Details
                      </div>

                      <h4 style={{ fontSize: '1.1rem', fontWeight: 800, margin: 0, marginBottom: '14px', color: '#FFFFFF', textTransform: 'capitalize' }}>
                        {serviceId.replace('-', ' ')}
                      </h4>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', color: '#CBD5E1', marginBottom: '20px' }}>
                        <div>
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8', display: 'block' }}>Category & Package:</span>
                          <span style={{ fontWeight: 700, color: '#FFFFFF' }}>
                            {serviceId === 'house-cleaning' ? `${activeHouseCat.label} (${housePlan === 'premium' ? 'Premium Ultra' : 'Standard'})` : serviceId === 'car-wash' ? `${activeVehicle.label} (${carPackage})` : `${laundryWeight}kg (${laundryPackage})`}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8', display: 'block' }}>Selected Schedule:</span>
                          <span style={{ fontWeight: 700, color: '#29C3BE' }}>
                            {selectedDateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {selectedTimeSlot}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8', display: 'block' }}>Estimated Duration:</span>
                          <span style={{ fontWeight: 600, color: '#FFFFFF' }}>
                            {serviceId === 'house-cleaning' ? (housePlan === 'premium' ? activeHouseCat.premium.duration : activeHouseCat.standard.duration) : serviceId === 'car-wash' ? '1.5 - 2 Hours' : laundrySpeed === 'express' ? 'Same Day (Express)' : '2 Days (Standard)'}
                          </span>
                        </div>

                        <div>
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8', display: 'block' }}>Location:</span>
                          <span style={{ fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <MapPin size={14} style={{ color: '#29C3BE' }} /> {area}, Kochi
                          </span>
                        </div>
                      </div>
                    </div>

                    <div style={{ paddingTop: '14px', borderTop: '1px solid rgba(255, 255, 255, 0.15)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Est. Total:</span>
                        <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#29C3BE' }}>
                          {isCustomHouse ? 'Quote' : `₹${estimatedTotal}`}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#94A3B8', marginTop: '4px' }}>
                        ✓ Includes 100% Refundable Deposit
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* STEP 5: Enter Address & Custom Requirements */}
            {step === 5 && (
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', marginBottom: '8px' }}>
                  Step 5: Address & Customised Service Needs
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '24px' }}>
                  Provide your specific street address and specify any customized requests or special instructions for our team.
                </p>

                {isCustomHouse && (
                  <div style={{ background: 'rgba(245, 158, 11, 0.12)', border: '1.5px solid #F59E0B', borderRadius: '16px', padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <AlertCircle size={24} style={{ color: '#B45309', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <strong style={{ color: '#92400E', fontSize: '0.95rem' }}>✨ Customised Service Selected ({activeHouseCat.label})</strong>
                      <p style={{ fontSize: '0.85rem', color: '#B45309', margin: 0, marginTop: '2px' }}>
                        Please enter your specific floor layout, approximate square footage, or key areas needing special deep cleaning attention in the custom needs box below.
                      </p>
                    </div>
                  </div>
                )}

                {stepError && (
                  <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', color: '#991B1B', borderRadius: '12px', padding: '12px 14px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertCircle size={18} style={{ flexShrink: 0 }} />
                    <span>{stepError}</span>
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Anand Ramachandran"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (stepError) setStepError(null);
                      }}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }}
                    />
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. anand@gmail.com (for booking confirmation, crew updates & receipt)"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (stepError) setStepError(null);
                      }}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }}
                    />
                  </div>

                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>House / Flat / Building Address *</label>
                    <input
                      type="text"
                      placeholder="Flat 4B, Prestige Cyber Towers, Seaport Airport Rd"
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>Selected Service Area (Chosen in Step 1)</label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1.5px solid #29C3BE', background: '#FAFCFF', fontWeight: 700 }}
                    >
                      {SERVICEABLE_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name} ({loc.pincode})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '6px' }}>Pincode</label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E2E8F0' }}
                    />
                  </div>

                  {/* CUSTOM REQUIREMENTS TEXT AREA */}
                  <div style={{ gridColumn: 'span 2', marginTop: '8px' }}>
                    <label style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1C2677', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <FileText size={18} style={{ color: '#29C3BE' }} />
                      Customised Requirements & Special Instructions
                    </label>
                    <p style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '8px' }}>
                      Describe any specific requests (e.g., custom balcony pressure washing, pet hair extraction, specific kitchen cabinet areas, fragile item handling).
                    </p>
                    <textarea
                      rows={4}
                      placeholder="e.g. Please bring extra floor scrubbing pads for the balcony, pay special attention to master bedroom glass windows..."
                      value={customRequirements}
                      onChange={(e) => setCustomRequirements(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '14px',
                        borderRadius: '14px',
                        border: '1.5px solid #29C3BE',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem',
                        background: '#FAFCFF'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Review & Demo Deposit */}
            {step === 6 && (
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', marginBottom: '8px' }}>
                  Step 6: Order Summary & Refundable Deposit
                </h3>

                <div style={{ background: '#F8FAFC', padding: '18px 16px', borderRadius: '18px', marginBottom: '24px', border: '1px solid #E2E8F0' }}>
                  
                  {/* Row 1: Service & Category */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', paddingBottom: '10px', borderBottom: '1px solid #E2E8F0' }}>
                    <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, minWidth: '120px', flexShrink: 0 }}>
                      Service & Category:
                    </span>
                    <strong style={{ color: '#1B2236', fontSize: '0.875rem', fontWeight: 700, textAlign: 'right', textTransform: 'capitalize' }}>
                      {serviceId.replace('-', ' ')} {serviceId === 'house-cleaning' ? `(${houseCategory.toUpperCase()})` : serviceId === 'car-wash' ? `(${vehicleCategory.toUpperCase()})` : `(${laundryWeight}kg - ${laundryPackage})`}
                    </strong>
                  </div>

                  {serviceId === 'laundry' && (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: '1px solid #E2E8F0' }}>
                        <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, minWidth: '120px', flexShrink: 0 }}>Delivery Speed:</span>
                        <strong style={{ color: '#1B2236', fontSize: '0.875rem', fontWeight: 700, textAlign: 'right', textTransform: 'capitalize' }}>{laundrySpeed === 'express' ? '⚡ Express Same Day (+₹199)' : 'Standard 2 Days (Free)'}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: '1px solid #E2E8F0' }}>
                        <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, minWidth: '120px', flexShrink: 0 }}>Detergent Quality:</span>
                        <strong style={{ color: '#1B2236', fontSize: '0.875rem', fontWeight: 700, textAlign: 'right', textTransform: 'capitalize' }}>{laundryQuality === 'premium' ? '✨ Premium Luxury (+₹35/kg)' : 'Standard Care'}</strong>
                      </div>
                    </>
                  )}

                  {/* Row 2: Schedule */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: '1px solid #E2E8F0' }}>
                    <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, minWidth: '90px', flexShrink: 0 }}>
                      Schedule:
                    </span>
                    <strong style={{ color: '#1B2236', fontSize: '0.875rem', fontWeight: 700, textAlign: 'right' }}>
                      {formattedSelectedDate} at {selectedTimeSlot}
                    </strong>
                  </div>

                  {/* Row 3: Service Location */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: '1px solid #E2E8F0' }}>
                    <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, minWidth: '120px', flexShrink: 0 }}>
                      Service Location:
                    </span>
                    <strong style={{ color: '#1B2236', fontSize: '0.875rem', fontWeight: 700, textAlign: 'right' }}>
                      {area}, Kochi ({pincode})
                    </strong>
                  </div>

                  {/* Row 3b: Confirmation Email */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', padding: '10px 0', borderBottom: '1px solid #E2E8F0' }}>
                    <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600, minWidth: '120px', flexShrink: 0 }}>
                      Confirmation Email:
                    </span>
                    <strong style={{ color: '#1B2236', fontSize: '0.875rem', fontWeight: 700, textAlign: 'right', wordBreak: 'break-all' }}>
                      {email.trim()}
                    </strong>
                  </div>

                  {customRequirements && (
                    <div style={{ margin: '10px 0', background: 'rgba(41, 195, 190, 0.1)', padding: '12px', borderRadius: '12px' }}>
                      <span style={{ fontWeight: 700, color: '#1C2677', display: 'block', fontSize: '0.825rem' }}>Your Customised Instructions:</span>
                      <span style={{ fontSize: '0.85rem', color: '#334155', fontStyle: 'italic' }}>"{customRequirements}"</span>
                    </div>
                  )}

                  {/* Row 4: Total Invoice */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', padding: '10px 0', marginBottom: '14px' }}>
                    <span style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600 }}>Estimated Total Invoice:</span>
                    <strong style={{ color: '#1C2677', fontSize: '1.25rem', fontWeight: 800 }}>
                      {isCustomHouse ? 'Quote / Inspection' : `₹${estimatedTotal}`}
                    </strong>
                  </div>

                  {/* Highlighted Deposit Card */}
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(41, 195, 190, 0.12) 0%, rgba(28, 38, 119, 0.06) 100%)',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    border: '1px solid rgba(41, 195, 190, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px'
                  }}>
                    <div>
                      <span style={{ fontWeight: 800, color: '#1C2677', fontSize: '0.875rem', display: 'block' }}>
                        Refundable Booking Deposit:
                      </span>
                      <div style={{ fontSize: '0.725rem', color: '#64748B', marginTop: '2px' }}>
                        Fully refundable upon service completion
                      </div>
                    </div>
                    <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#29C3BE', flexShrink: 0 }}>
                      ₹{DEMO_BOOKING_DEPOSIT}
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <RefundableBanner variant="full" />
                </div>

                <button
                  onClick={() => {
                    void handlePayDemoDeposit();
                  }}
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.1rem', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting ? 'Confirming Booking...' : `Pay ₹${DEMO_BOOKING_DEPOSIT} Deposit & Confirm Booking (Demo)`} <CreditCard size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Wizard Controls Footer */}
        <div ref={footerNavRef} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', paddingTop: '20px', borderTop: '1px solid #E2E8F0' }}>
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="btn-outline">
              <ArrowLeft size={16} /> Previous
            </button>
          ) : <div />}

          {step < 6 && (
            <button onClick={handleContinueStep} className="btn-primary">
              Continue to Step {step + 1} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      <style>{`
        .wizard-packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
        }

        @media (max-width: 992px) {
          .wizard-packages-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
            align-items: flex-start !important;
          }
          .pkg-card {
            padding: 12px 10px !important;
          }
          .pkg-badge-title {
            font-size: 0.675rem !important;
          }
          .pkg-price-text {
            font-size: 1.35rem !important;
          }
          .pkg-desc-text {
            font-size: 0.725rem !important;
            line-height: 1.35 !important;
            color: #64748B !important;
            margin-bottom: 8px !important;
          }
          .pkg-duration-text {
            font-size: 0.675rem !important;
            margin-bottom: 8px !important;
          }
          .desktop-features-list {
            display: none !important;
          }
          .mobile-features-accordion {
            display: block !important;
          }
        }

        @media (min-width: 993px) {
          .desktop-features-list {
            display: block !important;
          }
          .mobile-features-accordion {
            display: none !important;
          }
        }

        @media (max-width: 768px) {
          .booking-main-card {
            padding: 14px 10px !important;
            border-radius: 18px !important;
          }
          .schedule-unified-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
