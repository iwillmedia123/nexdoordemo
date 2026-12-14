import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  XCircle,
  MapPin,
  ChevronDown
} from 'lucide-react';
import { HOUSE_CATEGORIES } from '../../mock/categories';
import type { HouseCategoryKey } from '../../types';
import { useNavigate } from 'react-router-dom';

const SERVICEABLE_LOCATIONS = [
  { id: 'Kakkanad', name: 'Kakkanad' },
  { id: 'Edappally', name: 'Edappally' },
  { id: 'Kalamassery', name: 'Kalamassery' },
  { id: 'Marine Drive & MG Road', name: 'Marine Drive & MG Road' },
  { id: 'Vytila & Thripunithura', name: 'Vytila & Thripunithura' },
  { id: 'Aluva & Angamaly', name: 'Aluva & Angamaly' }
];

interface HousePricingCalculatorProps {
  initialCategory?: HouseCategoryKey;
  selectedPlan?: 'standard' | 'premium';
  onSelectPlan?: (planType: 'standard' | 'premium') => void;
  hideHeader?: boolean;
}

export const HousePricingCalculator: React.FC<HousePricingCalculatorProps> = ({
  initialCategory = '2-bhk',
  selectedPlan: propSelectedPlan,
  onSelectPlan,
  hideHeader = false
}) => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<HouseCategoryKey>(initialCategory);
  const [location, setLocation] = useState<string>('Kakkanad');

  // React to initialCategory changes
  React.useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  // Mobile Accordion states
  const [stdIncOpen, setStdIncOpen] = useState(false);
  const [stdExcOpen, setStdExcOpen] = useState(false);
  const [premIncOpen, setPremIncOpen] = useState(false);
  const [premExcOpen, setPremExcOpen] = useState(false);

  const activeCategoryData = HOUSE_CATEGORIES.find((c) => c.id === selectedCategory) || HOUSE_CATEGORIES[1];

  const handleSelectPlan = (planType: 'standard' | 'premium') => {
    if (onSelectPlan) {
      onSelectPlan(planType);
    } else {
      navigate(`/book?service=house-cleaning&category=${selectedCategory}&plan=${planType}&location=${encodeURIComponent(location)}&step=4`);
    }
  };

  const locationRef = React.useRef<HTMLDivElement>(null);

  const handleCategoryClick = (catId: HouseCategoryKey) => {
    setSelectedCategory(catId);
    if (window.innerWidth <= 992 && locationRef.current) {
      setTimeout(() => {
        locationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 50);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {!hideHeader && (
        <>
          {/* Category Pills Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              overflowX: 'auto',
              background: '#FFFFFF',
              padding: '8px 12px',
              borderRadius: '18px',
              boxShadow: '0 4px 16px rgba(27, 34, 54, 0.05)',
              border: '1px solid #E2E8F0',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none'
            }}
            className="category-scroll-bar"
          >
            {HOUSE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '12px',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  background: selectedCategory === cat.id ? '#1C2677' : 'transparent',
                  color: selectedCategory === cat.id ? '#FFFFFF' : '#475569',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  boxShadow: selectedCategory === cat.id ? '0 4px 12px rgba(28, 38, 119, 0.25)' : 'none'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Location Selector Bar */}
          <div
            ref={locationRef}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: '#F8FAFC',
              padding: '10px 16px',
              borderRadius: '14px',
              border: '1px solid #E2E8F0',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#1C2677' }}>
              <MapPin size={16} style={{ color: '#29C3BE' }} />
              <span>Service Location in Kochi:</span>
            </div>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{
                padding: '6px 12px',
                borderRadius: '10px',
                border: '1px solid #CBD5E1',
                background: '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.825rem',
                color: '#1C2677',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {SERVICEABLE_LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  📍 {loc.name}
                </option>
              ))}
            </select>
          </div>

          {/* Selected Category Header Info */}
          <div style={{ textAlign: 'center', margin: '0' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1C2677', margin: 0 }}>
              {activeCategoryData.label} House Cleaning Plans
            </h3>
            <p style={{ color: '#64748B', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
              {activeCategoryData.description} ({activeCategoryData.sqftRange})
            </p>
          </div>
        </>
      )}

      {/* 2-Column Side-by-Side Cards Grid */}
      <div className="house-plans-grid">
        
        {/* Standard Plan Card */}
        <div
          className="glass-card calculator-card house-card"
          onClick={() => handleSelectPlan('standard')}
          style={{
            padding: '20px 16px',
            borderRadius: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: propSelectedPlan === 'standard' ? '2px solid #29C3BE' : '1px solid #E2E8F0',
            background: propSelectedPlan === 'standard' ? 'linear-gradient(180deg, #FFFFFF 0%, rgba(41, 195, 190, 0.04) 100%)' : '#FFFFFF',
            boxShadow: propSelectedPlan === 'standard' ? '0 16px 36px rgba(41, 195, 190, 0.18)' : 'none',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.25s ease'
          }}
        >
          {propSelectedPlan === 'standard' && (
            <div style={{
              position: 'absolute',
              top: '-12px',
              right: '16px',
              background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.675rem',
              padding: '3px 10px',
              borderRadius: '20px',
              letterSpacing: '0.05em',
              boxShadow: '0 4px 12px rgba(41, 195, 190, 0.4)'
            }}>
              SELECTED ✓
            </div>
          )}
          <div>
            {/* Header Badge */}
            <div className="card-header-badge" style={{ marginBottom: '8px' }}>
              <span className="badge-secondary plan-pill-tag">STANDARD PLAN</span>
              <span className="plan-sub-tag">Everyday General Clean</span>
            </div>

            <h4 className="plan-card-title" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1B2236', marginBottom: '6px' }}>
              {activeCategoryData.standard.name}
            </h4>

            {/* Price Row */}
            <div className="plan-card-price" style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '10px' }}>
              <span className="price-num" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#1C2677', lineHeight: 1 }}>
                {activeCategoryData.standard.priceDisplay}
              </span>
              {activeCategoryData.standard.priceNumeric && (
                <span className="price-unit" style={{ fontSize: '0.75rem', color: '#64748B', whiteSpace: 'nowrap' }}>/ service</span>
              )}
            </div>

            {/* Service Description */}
            <p className="plan-card-desc" style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.45, marginBottom: '14px' }}>
              {activeCategoryData.standard.description}
            </p>

            {/* Quick Stats Grid */}
            <div className="plan-stats-box" style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px',
              background: '#F8FAFC',
              padding: '10px',
              borderRadius: '12px',
              marginBottom: '14px',
              fontSize: '0.775rem',
              color: '#334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={14} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Users size={14} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.professionals} Pros</span>
              </div>
            </div>

            {/* DESKTOP ONLY: FULL INLINE CHECKLIST */}
            <div className="desktop-features-list">
              <div style={{ marginBottom: '16px' }}>
                <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                  What's Included:
                </h5>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem' }}>
                  {activeCategoryData.standard.included.map((inc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#334155' }}>
                      <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '3px' }} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeCategoryData.standard.excluded.length > 0 && (
                <div style={{ marginBottom: '20px' }}>
                  <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                    What's Excluded:
                  </h5>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
                    {activeCategoryData.standard.excluded.map((exc, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#94A3B8' }}>
                        <XCircle size={16} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* MOBILE ONLY: ACCORDION EXPANDABLE TOGGLE */}
            <div className="mobile-features-accordion" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setStdIncOpen(!stdIncOpen);
                }}
                style={{
                  width: '100%',
                  padding: '7px 8px',
                  borderRadius: '10px',
                  background: '#ECFDF5',
                  border: '1px solid #A7F3D0',
                  color: '#047857',
                  fontWeight: 700,
                  fontSize: '0.725rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: stdIncOpen ? '6px' : '6px',
                  cursor: 'pointer'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '15px', height: '15px', borderRadius: '50%', background: '#10B981', color: '#FFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                    {stdIncOpen ? '−' : '+'}
                  </span>
                  Included ({activeCategoryData.standard.included.length})
                </span>
                <ChevronDown size={14} style={{ transform: stdIncOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
              </button>

              <AnimatePresence>
                {stdIncOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{ overflow: 'hidden', marginBottom: '8px' }}
                  >
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.725rem', padding: '8px', background: '#F8FAFC', borderRadius: '8px' }}>
                      {activeCategoryData.standard.included.map((inc, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', color: '#334155' }}>
                          <CheckCircle2 size={12} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ lineHeight: 1.35 }}>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

              {activeCategoryData.standard.excluded.length > 0 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setStdExcOpen(!stdExcOpen);
                    }}
                    style={{
                      width: '100%',
                      padding: '7px 8px',
                      borderRadius: '10px',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      color: '#64748B',
                      fontWeight: 600,
                      fontSize: '0.725rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ width: '15px', height: '15px', borderRadius: '50%', background: '#94A3B8', color: '#FFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                        {stdExcOpen ? '−' : '+'}
                      </span>
                      Excluded ({activeCategoryData.standard.excluded.length})
                    </span>
                    <ChevronDown size={14} style={{ transform: stdExcOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                  </button>

                  <AnimatePresence>
                    {stdExcOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                        style={{ overflow: 'hidden', marginTop: '6px' }}
                      >
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.725rem', padding: '8px', background: '#F8FAFC', borderRadius: '8px' }}>
                          {activeCategoryData.standard.excluded.map((exc, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', color: '#64748B' }}>
                              <XCircle size={12} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                              <span style={{ lineHeight: 1.35 }}>{exc}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>

          </div>

          <button
            onClick={() => handleSelectPlan('standard')}
            className={propSelectedPlan === 'standard' ? 'btn-primary' : 'btn-outline'}
            style={{ width: '100%', justifyContent: 'center', marginTop: '16px', padding: '10px 8px', fontSize: '0.85rem' }}
          >
            {propSelectedPlan === 'standard' ? (
              'Selected ✓'
            ) : (
              <>
                <span className="hide-mobile">Select Standard Plan</span>
                <span className="show-mobile">Select</span>
              </>
            )}
          </button>
        </div>

        {/* Premium Plan Card (Highlighted) */}
        <div
          className="glass-card calculator-card house-card"
          onClick={() => handleSelectPlan('premium')}
          style={{
            padding: '20px 16px',
            borderRadius: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: propSelectedPlan === 'premium' ? '2px solid #29C3BE' : '1px solid #E2E8F0',
            position: 'relative',
            background: propSelectedPlan === 'premium' ? 'linear-gradient(180deg, #FFFFFF 0%, rgba(41, 195, 190, 0.04) 100%)' : '#FFFFFF',
            boxShadow: propSelectedPlan === 'premium' ? '0 16px 36px rgba(41, 195, 190, 0.18)' : 'none',
            cursor: 'pointer',
            transition: 'all 0.25s ease'
          }}
        >
          {propSelectedPlan === 'premium' && (
            <div style={{
              position: 'absolute',
              top: '-12px',
              right: '16px',
              background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.675rem',
              padding: '3px 10px',
              borderRadius: '20px',
              letterSpacing: '0.05em',
              boxShadow: '0 4px 12px rgba(41, 195, 190, 0.4)'
            }}>
              RECOMMENDED ★
            </div>
          )}

          <div>
            {/* Header Badge */}
            <div className="card-header-badge" style={{ marginBottom: '8px' }}>
              <span className="badge-tag plan-pill-tag"><Sparkles size={11} /> PREMIUM ULTRA</span>
              <span className="plan-sub-tag" style={{ color: '#29C3BE' }}>Deep Restoration</span>
            </div>

            <h4 className="plan-card-title" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1C2677', marginBottom: '6px' }}>
              {activeCategoryData.premium.name}
            </h4>

            {/* Price Row */}
            <div className="plan-card-price" style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '10px' }}>
              <span className="price-num" style={{ fontSize: '1.85rem', fontWeight: 800, color: '#29C3BE', lineHeight: 1 }}>
                {activeCategoryData.premium.priceDisplay}
              </span>
              {activeCategoryData.premium.priceNumeric && (
                <span className="price-unit" style={{ fontSize: '0.75rem', color: '#64748B', whiteSpace: 'nowrap' }}>/ service</span>
              )}
            </div>

            {/* Service Description */}
            <p className="plan-card-desc" style={{ fontSize: '0.85rem', color: '#475569', lineHeight: 1.45, marginBottom: '14px' }}>
              {activeCategoryData.premium.description}
            </p>

            {/* Quick Stats Grid */}
            <div className="plan-stats-box" style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px',
              background: 'rgba(41, 195, 190, 0.1)',
              padding: '10px',
              borderRadius: '12px',
              marginBottom: '14px',
              fontSize: '0.775rem',
              color: '#1C2677',
              fontWeight: 600
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={14} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Users size={14} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.professionals} Pros</span>
              </div>
            </div>

            {/* DESKTOP ONLY: FULL INLINE CHECKLIST */}
            <div className="desktop-features-list">
              <div style={{ marginBottom: '16px' }}>
                <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                  Everything in Standard PLUS:
                </h5>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.875rem' }}>
                  {activeCategoryData.premium.included.map((inc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#1B2236', fontWeight: 500 }}>
                      <CheckCircle2 size={16} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '3px' }} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeCategoryData.premium.excluded.length > 0 && (
                <div style={{ marginBottom: '20px' }}>
                  <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                    What's Excluded:
                  </h5>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
                    {activeCategoryData.premium.excluded.map((exc, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#94A3B8' }}>
                        <XCircle size={16} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* MOBILE ONLY: ACCORDION EXPANDABLE TOGGLES (INCLUDED & EXCLUDED) */}
            <div className="mobile-features-accordion" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPremIncOpen(!premIncOpen);
                }}
                style={{
                  width: '100%',
                  padding: '7px 8px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, rgba(41, 195, 190, 0.15) 0%, rgba(28, 38, 119, 0.08) 100%)',
                  border: '1px solid rgba(41, 195, 190, 0.4)',
                  color: '#1C2677',
                  fontWeight: 700,
                  fontSize: '0.725rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  marginBottom: premIncOpen ? '6px' : '6px'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#29C3BE', color: '#FFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                    {premIncOpen ? '−' : '+'}
                  </span>
                  Full Inclusions ({activeCategoryData.premium.included.length})
                </span>
                <ChevronDown size={14} style={{ transform: premIncOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
              </button>

              <AnimatePresence>
                {premIncOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{ overflow: 'hidden', marginBottom: '8px' }}
                  >
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.725rem', padding: '8px', background: '#F8FAFC', borderRadius: '8px' }}>
                      {activeCategoryData.premium.included.map((inc, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', color: '#1B2236', fontWeight: 500 }}>
                          <CheckCircle2 size={13} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ lineHeight: 1.35 }}>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

              {activeCategoryData.premium.excluded.length > 0 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPremExcOpen(!premExcOpen);
                    }}
                    style={{
                      width: '100%',
                      padding: '7px 8px',
                      borderRadius: '10px',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      color: '#64748B',
                      fontWeight: 600,
                      fontSize: '0.725rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#94A3B8', color: '#FFF', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                        {premExcOpen ? '−' : '+'}
                      </span>
                      Excluded ({activeCategoryData.premium.excluded.length})
                    </span>
                    <ChevronDown size={14} style={{ transform: premExcOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                  </button>

                  <AnimatePresence>
                    {premExcOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                        style={{ overflow: 'hidden', marginTop: '6px' }}
                      >
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.725rem', padding: '8px', background: '#F8FAFC', borderRadius: '8px' }}>
                          {activeCategoryData.premium.excluded.map((exc, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', color: '#64748B' }}>
                              <XCircle size={12} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                              <span style={{ lineHeight: 1.35 }}>{exc}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>

          </div>

          <button
            onClick={() => handleSelectPlan('premium')}
            className={propSelectedPlan === 'premium' ? 'btn-primary' : 'btn-outline'}
            style={{ width: '100%', justifyContent: 'center', marginTop: '16px', padding: '12px', fontSize: '0.85rem' }}
          >
            {propSelectedPlan === 'premium' ? (
              'Selected ✓'
            ) : (
              <>
                <span className="hide-mobile">Select Premium Plan</span>
                <span className="show-mobile">Select</span>
              </>
            )}
          </button>
        </div>

      </div>

      <style>{`
        .house-plans-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          align-items: flex-start;
        }

        .category-scroll-bar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 992px) {
          .hide-mobile {
            display: none !important;
          }
          .show-mobile {
            display: inline !important;
          }
        }

        @media (min-width: 993px) {
          .hide-mobile {
            display: inline !important;
          }
          .show-mobile {
            display: none !important;
          }
        }

        @media (max-width: 992px) {
          .house-plans-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 6px !important;
            align-items: flex-start !important;
          }
          .house-card {
            padding: 10px 8px !important;
          }

          /* Header Badge Scaling */
          .card-header-badge {
            display: flex !important;
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 2px !important;
          }
          .plan-pill-tag {
            font-size: 0.6rem !important;
            padding: 2px 6px !important;
            border-radius: 4px !important;
          }
          .plan-sub-tag {
            font-size: 0.675rem !important;
            line-height: 1.2 !important;
          }

          /* Plan Title */
          .plan-card-title {
            font-size: 1.05rem !important;
            line-height: 1.2 !important;
            margin-bottom: 4px !important;
          }

          /* Price Scaling */
          .plan-card-price {
            margin-bottom: 8px !important;
          }
          .price-num {
            font-size: 1.35rem !important;
          }
          .price-unit {
            font-size: 0.675rem !important;
          }

          /* Reduced Description */
          .plan-card-desc {
            font-size: 0.725rem !important;
            line-height: 1.35 !important;
            margin-bottom: 10px !important;
            color: #64748B !important;
          }

          /* Compact Stats Box */
          .plan-stats-box {
            grid-template-columns: 1fr !important;
            gap: 4px !important;
            padding: 6px 8px !important;
            font-size: 0.675rem !important;
            margin-bottom: 10px !important;
          }

          .desktop-features-list {
            display: none !important;
          }
          .mobile-features-accordion {
            display: block !important;
          }
        }

        @media (min-width: 641px) {
          .card-header-badge {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .plan-sub-tag {
            font-size: 0.8rem;
            color: #64748B;
          }
          .desktop-features-list {
            display: block !important;
          }
          .mobile-features-accordion {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
