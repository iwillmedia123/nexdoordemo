import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon,
  Car,
  Shirt,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Sparkles,
  FileText,
  AlertCircle,
  Zap,
  Truck,
  Scale,
  ChevronLeft,
  ChevronRight,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { RefundableBanner } from '../common/RefundableBanner';
import { HOUSE_CATEGORIES, VEHICLE_CATEGORIES } from '../../data/categories';
import { calculateLaundryPrice, DEMO_BOOKING_DEPOSIT } from '../../data/pricing';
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
  const [laundrySpeed, setLaundrySpeed] = useState<LaundrySpeedKey>((searchParams.get('speed') as LaundrySpeedKey) || 'normal');
  const [laundryQuality, setLaundryQuality] = useState<LaundryQualityKey>((searchParams.get('quality') as LaundryQualityKey) || 'premium');

  // Date & Time Scheduling State
  const initialDate = new Date(2026, 7, 3); // Default 3 August 2026
  const [selectedDateObj, setSelectedDateObj] = useState<Date>(initialDate);
  const [currentCalendarView, setCurrentCalendarView] = useState<Date>(new Date(2026, 7, 1)); // August 2026
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:30 AM');

  // Location & Address State
  const [area, setArea] = useState<string>(searchParams.get('location') || 'Kakkanad');
  const [pincode, setPincode] = useState<string>('682030');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [customRequirements, setCustomRequirements] = useState('');

  // Booking completion state
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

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

  const handlePayDemoDeposit = () => {
    // Trigger celebration confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    const randomRef = 'NEX-' + Math.floor(100000 + Math.random() * 900000);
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
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
          {stepsList.map((s) => (
            <div
              key={s.num}
              onClick={() => s.num < step && setStep(s.num)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: s.num < step ? 'pointer' : 'default',
                opacity: s.num <= step ? 1 : 0.4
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
                justifyContent: 'center'
              }}>
                {s.num < step ? '✓' : s.num}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: s.num === step ? 700 : 500, color: '#1B2236' }}>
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

      {/* Prominent Refundable Deposit Banner */}
      <div style={{ marginBottom: '24px' }}>
        <RefundableBanner variant="compact" />
      </div>

      {/* Main Wizard Card */}
      <div className="glass-card" style={{ padding: '36px', borderRadius: '24px' }}>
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
                      onClick={() => setServiceId('house-cleaning')}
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
                      onClick={() => setServiceId('car-wash')}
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
                      onClick={() => setServiceId('laundry')}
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
                <div>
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
                          onClick={() => {
                            setArea(loc.name);
                            setPincode(loc.pincode);
                          }}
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
                          onClick={() => setHouseCategory(cat.id)}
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
                        onClick={() => setVehicleCategory(veh.id)}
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
                      onChange={(e) => setLaundryWeight(Number(e.target.value))}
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
                          onClick={() => setLaundryWeight(w)}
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
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
                    
                    {/* Standard Plan Details */}
                    <div
                      onClick={() => setHousePlan('standard')}
                      style={{
                        padding: '28px',
                        borderRadius: '20px',
                        border: housePlan === 'standard' ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                        background: housePlan === 'standard' ? 'rgba(41, 195, 190, 0.06)' : '#FFFFFF',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxShadow: housePlan === 'standard' ? '0 8px 24px rgba(41, 195, 190, 0.15)' : 'none',
                        transition: 'all 0.25s'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span className="badge-secondary">STANDARD PLAN</span>
                          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C2677' }}>
                            {activeHouseCat.standard.priceDisplay}
                          </span>
                        </div>

                        <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1B2236', marginBottom: '6px' }}>
                          {activeHouseCat.standard.name}
                        </h4>
                        <p style={{ fontSize: '0.875rem', color: '#64748B', marginBottom: '16px', lineHeight: 1.5 }}>
                          {activeHouseCat.standard.description}
                        </p>

                        <div style={{ display: 'flex', gap: '14px', fontSize: '0.8rem', color: '#475569', background: '#F8FAFC', padding: '10px 14px', borderRadius: '12px', marginBottom: '20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Clock size={14} style={{ color: '#29C3BE' }} /> {activeHouseCat.standard.duration}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Users size={14} style={{ color: '#29C3BE' }} /> {activeHouseCat.standard.professionals} Staff
                          </div>
                        </div>

                        {/* Detailed Inclusions */}
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                            ✓ What's Included ({activeHouseCat.standard.included.length} items):
                          </div>
                          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                            {activeHouseCat.standard.included.map((inc, i) => (
                              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#334155' }}>
                                <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Detailed Exclusions */}
                        {activeHouseCat.standard.excluded.length > 0 && (
                          <div style={{ marginBottom: '20px' }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                              ✕ What's Excluded ({activeHouseCat.standard.excluded.length} items):
                            </div>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem' }}>
                              {activeHouseCat.standard.excluded.map((exc, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#94A3B8' }}>
                                  <XCircle size={15} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                                  <span>{exc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <button style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '12px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        background: housePlan === 'standard' ? '#29C3BE' : 'transparent',
                        color: housePlan === 'standard' ? '#FFFFFF' : '#1C2677',
                        border: housePlan === 'standard' ? 'none' : '1px solid #1C2677'
                      }}>
                        {housePlan === 'standard' ? '✓ Standard Selected' : 'Select Standard'}
                      </button>
                    </div>

                    {/* Premium Plan Details */}
                    <div
                      onClick={() => setHousePlan('premium')}
                      style={{
                        padding: '28px',
                        borderRadius: '20px',
                        border: housePlan === 'premium' ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                        background: housePlan === 'premium' ? 'linear-gradient(180deg, #FFFFFF 0%, rgba(41, 195, 190, 0.08) 100%)' : '#FFFFFF',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxShadow: housePlan === 'premium' ? '0 12px 32px rgba(41, 195, 190, 0.2)' : 'none',
                        transition: 'all 0.25s',
                        position: 'relative'
                      }}
                    >
                      <div style={{ position: 'absolute', top: '-12px', right: '20px', background: '#29C3BE', color: '#FFF', fontSize: '0.7rem', fontWeight: 800, padding: '3px 12px', borderRadius: '12px' }}>
                        RECOMMENDED ★
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                          <span className="badge-tag"><Sparkles size={14} /> PREMIUM ULTRA</span>
                          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#29C3BE' }}>
                            {activeHouseCat.premium.priceDisplay}
                          </span>
                        </div>

                        <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1C2677', marginBottom: '6px' }}>
                          {activeHouseCat.premium.name}
                        </h4>
                        <p style={{ fontSize: '0.875rem', color: '#475569', marginBottom: '16px', lineHeight: 1.5 }}>
                          {activeHouseCat.premium.description}
                        </p>

                        <div style={{ display: 'flex', gap: '14px', fontSize: '0.8rem', color: '#1C2677', background: 'rgba(41, 195, 190, 0.12)', padding: '10px 14px', borderRadius: '12px', marginBottom: '20px', fontWeight: 600 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Clock size={14} style={{ color: '#29C3BE' }} /> {activeHouseCat.premium.duration}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Users size={14} style={{ color: '#29C3BE' }} /> {activeHouseCat.premium.professionals} Staff
                          </div>
                        </div>

                        {/* Detailed Inclusions */}
                        <div style={{ marginBottom: '16px' }}>
                          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                            ✓ What's Included ({activeHouseCat.premium.included.length} items):
                          </div>
                          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                            {activeHouseCat.premium.included.map((inc, i) => (
                              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#1B2236', fontWeight: 500 }}>
                                <CheckCircle2 size={16} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '2px' }} />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Detailed Exclusions */}
                        {activeHouseCat.premium.excluded.length > 0 && (
                          <div style={{ marginBottom: '20px' }}>
                            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
                              ✕ What's Excluded ({activeHouseCat.premium.excluded.length} items):
                            </div>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem' }}>
                              {activeHouseCat.premium.excluded.map((exc, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#94A3B8' }}>
                                  <XCircle size={15} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                                  <span>{exc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <button style={{
                        width: '100%',
                        padding: '12px',
                        borderRadius: '12px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        background: housePlan === 'premium' ? '#29C3BE' : 'transparent',
                        color: housePlan === 'premium' ? '#FFFFFF' : '#1C2677',
                        border: housePlan === 'premium' ? 'none' : '1px solid #1C2677'
                      }}>
                        {housePlan === 'premium' ? '✓ Premium Selected' : 'Select Premium'}
                      </button>
                    </div>

                  </div>
                )}

                {/* Car Wash Package Specification Details */}
                {serviceId === 'car-wash' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                    {(['basic', 'premium', 'interior', 'complete'] as const).map((pKey) => {
                      const pkgItem = activeVehicle.packages[pKey];
                      const isSelected = carPackage === pKey;
                      return (
                        <div
                          key={pKey}
                          onClick={() => setCarPackage(pKey)}
                          style={{
                            padding: '24px',
                            borderRadius: '20px',
                            border: isSelected ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                            background: isSelected ? 'rgba(41, 195, 190, 0.08)' : '#FFFFFF',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            boxShadow: isSelected ? '0 8px 24px rgba(41, 195, 190, 0.15)' : 'none',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1C2677' }}>{pkgItem.name}</h4>
                              <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#29C3BE' }}>₹{pkgItem.price}</span>
                            </div>
                            <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '16px', lineHeight: 1.45 }}>{pkgItem.overview}</p>
                            
                            {/* Detailed Inclusions */}
                            <div style={{ marginBottom: '12px' }}>
                              <div style={{ fontSize: '0.775rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.04em' }}>
                                ✓ Included ({pkgItem.included.length} items):
                              </div>
                              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem' }}>
                                {pkgItem.included.map((inc, i) => (
                                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: '#334155' }}>
                                    <CheckCircle2 size={14} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                                    <span>{inc}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Detailed Exclusions */}
                            {pkgItem.excluded && pkgItem.excluded.length > 0 && (
                              <div style={{ marginBottom: '16px' }}>
                                <div style={{ fontSize: '0.775rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '6px', letterSpacing: '0.04em' }}>
                                  ✕ Excluded ({pkgItem.excluded.length} items):
                                </div>
                                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem' }}>
                                  {pkgItem.excluded.map((exc, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: '#94A3B8' }}>
                                      <XCircle size={14} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                                      <span>{exc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          <button style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '10px',
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            background: isSelected ? '#29C3BE' : 'transparent',
                            color: isSelected ? '#FFFFFF' : '#1C2677',
                            border: isSelected ? 'none' : '1px solid #1C2677'
                          }}>
                            {isSelected ? '✓ Package Selected' : 'Select Package'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Laundry Package Specification Details & Additional Options */}
                {serviceId === 'laundry' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {/* 1. Main Package Cards */}
                    <div>
                      <label style={{ fontWeight: 800, fontSize: '1rem', color: '#1C2677', display: 'block', marginBottom: '12px' }}>
                        Select Laundry Service Package
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                        {[
                          {
                            id: 'laundry-only',
                            label: 'Laundry Only',
                            desc: 'Wash & Tumble Dry only',
                            included: ['Commercial drum wash', 'Hypoallergenic detergent', 'Full moisture extraction'],
                            excluded: ['Steam pressing / iron finish', 'Stain bleaching for old dye marks']
                          },
                          {
                            id: 'wash-iron',
                            label: 'Wash + Iron',
                            desc: 'Wash, Tumble Dry & Steam Press',
                            included: ['All Laundry Only features', 'High-pressure crisp steam iron', 'Hanger / Folded packaging'],
                            excluded: ['Genuine leather / suede dry wash', 'Chemical bleaching for permanent dye']
                          },
                          {
                            id: 'iron-only',
                            label: 'Iron Only',
                            desc: 'Crisp Steam Pressing',
                            included: ['Professional steam pressing', 'Crease protection', 'Delicate fabric care'],
                            excluded: ['Washing / tumble drying', 'Heavy rug / carpet cleaning']
                          },
                          {
                            id: 'dry-cleaning',
                            label: 'Dry Cleaning',
                            desc: 'Organic Solvent Care',
                            included: ['Non-aqueous solvent wash', 'Stain pre-treatment', 'Silk/Velvet/Suit specialist care'],
                            excluded: ['Major garment tailoring repair', 'Chemical color restoration']
                          }
                        ].map((lItem) => {
                          const isSelected = laundryPackage === lItem.id;
                          return (
                            <div
                              key={lItem.id}
                              onClick={() => setLaundryPackage(lItem.id as LaundryPackageKey)}
                              style={{
                                padding: '24px',
                                borderRadius: '20px',
                                border: isSelected ? '2.5px solid #29C3BE' : '1px solid #E2E8F0',
                                background: isSelected ? 'rgba(41, 195, 190, 0.08)' : '#FFFFFF',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                boxShadow: isSelected ? '0 8px 24px rgba(41, 195, 190, 0.15)' : 'none',
                                transition: 'all 0.2s'
                              }}
                            >
                              <div>
                                <h4 style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1C2677', marginBottom: '4px' }}>{lItem.label}</h4>
                                <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '16px' }}>{lItem.desc}</p>
                                
                                {/* Detailed Inclusions */}
                                <div style={{ marginBottom: '12px' }}>
                                  <div style={{ fontSize: '0.775rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', marginBottom: '6px' }}>
                                    ✓ Included:
                                  </div>
                                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem' }}>
                                    {lItem.included.map((inc, i) => (
                                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: '#334155' }}>
                                        <CheckCircle2 size={14} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                                        <span>{inc}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Detailed Exclusions */}
                                <div>
                                  <div style={{ fontSize: '0.775rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', marginBottom: '6px' }}>
                                    ✕ Excluded:
                                  </div>
                                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem', marginBottom: '16px' }}>
                                    {lItem.excluded.map((exc, i) => (
                                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', color: '#94A3B8' }}>
                                        <XCircle size={14} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                                        <span>{exc}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              <button style={{
                                width: '100%',
                                padding: '10px',
                                borderRadius: '10px',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                background: isSelected ? '#29C3BE' : 'transparent',
                                color: isSelected ? '#FFFFFF' : '#1C2677',
                                border: isSelected ? 'none' : '1px solid #1C2677'
                              }}>
                                {isSelected ? '✓ Selected' : 'Select Package'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Delivery Speed */}
                    <div style={{ background: '#F8FAFC', padding: '24px', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
                      <label style={{ fontWeight: 800, fontSize: '1rem', color: '#1C2677', display: 'block', marginBottom: '12px' }}>
                        Delivery Speed
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <button
                          onClick={() => setLaundrySpeed('normal')}
                          style={{
                            padding: '16px',
                            borderRadius: '16px',
                            textAlign: 'left',
                            background: laundrySpeed === 'normal' ? 'rgba(28, 38, 119, 0.08)' : '#FFFFFF',
                            border: `2px solid ${laundrySpeed === 'normal' ? '#1C2677' : '#E2E8F0'}`,
                            cursor: 'pointer',
                            boxShadow: laundrySpeed === 'normal' ? '0 4px 14px rgba(28, 38, 119, 0.1)' : 'none',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#1C2677', marginBottom: '2px' }}>Standard (2 Days)</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Included Free</div>
                        </button>

                        <button
                          onClick={() => setLaundrySpeed('express')}
                          style={{
                            padding: '16px',
                            borderRadius: '16px',
                            textAlign: 'left',
                            background: laundrySpeed === 'express' ? 'rgba(245, 158, 11, 0.12)' : '#FFFFFF',
                            border: `2px solid ${laundrySpeed === 'express' ? '#F59E0B' : '#E2E8F0'}`,
                            cursor: 'pointer',
                            boxShadow: laundrySpeed === 'express' ? '0 4px 14px rgba(245, 158, 11, 0.2)' : 'none',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#B45309', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                            <Zap size={18} /> Express (Same Day)
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#64748B' }}>+₹199 Rush Dispatch</div>
                        </button>
                      </div>
                    </div>

                    {/* 3. Detergent & Care Quality */}
                    <div style={{ background: '#F8FAFC', padding: '24px', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
                      <label style={{ fontWeight: 800, fontSize: '1rem', color: '#1C2677', display: 'block', marginBottom: '12px' }}>
                        Detergent & Care Quality
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <button
                          onClick={() => setLaundryQuality('standard')}
                          style={{
                            padding: '16px',
                            borderRadius: '16px',
                            textAlign: 'left',
                            background: laundryQuality === 'standard' ? '#F1F5F9' : '#FFFFFF',
                            border: `2px solid ${laundryQuality === 'standard' ? '#64748B' : '#E2E8F0'}`,
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#1B2236', marginBottom: '4px' }}>Standard Care</div>
                          <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                            Regular detergent, commercial machine wash
                          </div>
                        </button>

                        <button
                          onClick={() => setLaundryQuality('premium')}
                          style={{
                            padding: '16px',
                            borderRadius: '16px',
                            textAlign: 'left',
                            background: laundryQuality === 'premium' ? 'rgba(41, 195, 190, 0.12)' : '#FFFFFF',
                            border: `2px solid ${laundryQuality === 'premium' ? '#29C3BE' : '#E2E8F0'}`,
                            cursor: 'pointer',
                            boxShadow: laundryQuality === 'premium' ? '0 4px 14px rgba(41, 195, 190, 0.2)' : 'none',
                            transition: 'all 0.2s'
                          }}
                        >
                          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#1C2677', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                            <Sparkles size={18} style={{ color: '#29C3BE' }} /> Premium Luxury Care
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                            Imported liquid, fabric conditioner, luxury fragrance (+₹35/kg)
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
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
                      <button onClick={handlePrevMonth} style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#1C2677' }}>
                        <ChevronLeft size={18} />
                      </button>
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
                        const isSelected = selectedDateObj.getDate() === dayNum &&
                                          selectedDateObj.getMonth() === calMonth &&
                                          selectedDateObj.getFullYear() === calYear;

                        return (
                          <button
                            key={dayNum}
                            onClick={() => setSelectedDateObj(cellDate)}
                            style={{
                              aspectRatio: '1',
                              borderRadius: '50%',
                              border: 'none',
                              background: isSelected ? '#1C2677' : 'transparent',
                              color: isSelected ? '#FFFFFF' : '#1B2236',
                              fontWeight: isSelected ? 800 : 500,
                              fontSize: '0.85rem',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '2px',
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
                  <div style={{ background: '#F8FAFC', padding: '20px', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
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
                        return (
                          <button
                            key={slot}
                            onClick={() => setSelectedTimeSlot(slot)}
                            style={{
                              padding: '12px 10px',
                              borderRadius: '12px',
                              fontWeight: 700,
                              fontSize: '0.85rem',
                              background: isSlotSelected ? '#1C2677' : '#FFFFFF',
                              color: isSlotSelected ? '#FFFFFF' : '#1B2236',
                              border: `1.5px solid ${isSlotSelected ? '#1C2677' : '#E2E8F0'}`,
                              cursor: 'pointer',
                              boxShadow: isSlotSelected ? '0 4px 12px rgba(28, 38, 119, 0.2)' : 'none',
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
                      onChange={(e) => setPhone(e.target.value)}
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

                <button onClick={handlePayDemoDeposit} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.1rem' }}>
                  Pay ₹{DEMO_BOOKING_DEPOSIT} Deposit & Confirm Booking (Demo) <CreditCard size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Wizard Controls Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', paddingTop: '20px', borderTop: '1px solid #E2E8F0' }}>
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="btn-outline">
              <ArrowLeft size={16} /> Previous
            </button>
          ) : <div />}

          {step < 6 && (
            <button onClick={() => setStep(step + 1)} className="btn-primary">
              Continue to Step {step + 1} <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .schedule-unified-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
