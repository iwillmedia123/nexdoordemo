import React, { useState } from 'react';
import {
  Clock,
  Users,
  Calendar,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  MapPin
} from 'lucide-react';
import { HOUSE_CATEGORIES } from '../../data/categories';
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

export const HousePricingCalculator: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<HouseCategoryKey>('2-bhk');
  const [mobilePlanType, setMobilePlanType] = useState<'standard' | 'premium'>('premium');
  const [location, setLocation] = useState<string>('Kakkanad');

  const activeCategoryData = HOUSE_CATEGORIES.find((c) => c.id === selectedCategory) || HOUSE_CATEGORIES[1];

  const handleSelectPlan = (planType: 'standard' | 'premium') => {
    navigate(`/book?service=house-cleaning&category=${selectedCategory}&plan=${planType}&location=${encodeURIComponent(location)}&step=4`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
            onClick={() => setSelectedCategory(cat.id)}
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
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#F8FAFC',
        padding: '10px 16px',
        borderRadius: '14px',
        border: '1px solid #E2E8F0',
        flexWrap: 'wrap',
        gap: '8px'
      }}>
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
        <p style={{ color: '#64748B', fontSize: '0.875rem', margin: '4px 0 0 0' }}>
          {activeCategoryData.description} ({activeCategoryData.sqftRange})
        </p>
      </div>

      {/* MOBILE ONLY: SMART PLAN SWITCHER BAR (Standard vs Premium) */}
      <div className="mobile-plan-switcher" style={{ display: 'none' }}>
        <div style={{
          display: 'flex',
          gap: '4px',
          background: '#F1F5F9',
          padding: '4px',
          borderRadius: '14px',
          border: '1px solid #E2E8F0'
        }}>
          <button
            onClick={() => setMobilePlanType('standard')}
            style={{
              flex: 1,
              padding: '10px 6px',
              borderRadius: '10px',
              border: 'none',
              background: mobilePlanType === 'standard' ? '#FFFFFF' : 'transparent',
              color: mobilePlanType === 'standard' ? '#1C2677' : '#64748B',
              fontWeight: mobilePlanType === 'standard' ? 800 : 600,
              fontSize: '0.825rem',
              cursor: 'pointer',
              boxShadow: mobilePlanType === 'standard' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            Standard ({activeCategoryData.standard.priceDisplay})
          </button>
          <button
            onClick={() => setMobilePlanType('premium')}
            style={{
              flex: 1,
              padding: '10px 6px',
              borderRadius: '10px',
              border: 'none',
              background: mobilePlanType === 'premium' ? '#FFFFFF' : 'transparent',
              color: mobilePlanType === 'premium' ? '#1C2677' : '#64748B',
              fontWeight: mobilePlanType === 'premium' ? 800 : 600,
              fontSize: '0.825rem',
              cursor: 'pointer',
              boxShadow: mobilePlanType === 'premium' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            ★ Premium ({activeCategoryData.premium.priceDisplay})
          </button>
        </div>
      </div>

      {/* Plans Container (Desktop side-by-side, Mobile single active card) */}
      <div className="plans-grid">
        
        {/* Standard Plan Card */}
        <div
          className={`glass-card calculator-card standard-card ${mobilePlanType === 'standard' ? 'mobile-active' : 'mobile-hidden'}`}
          style={{ padding: '24px', borderRadius: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge-secondary" style={{ fontSize: '0.7rem' }}>STANDARD PLAN</span>
              <span style={{ fontSize: '0.8rem', color: '#64748B' }}>Everyday General Clean</span>
            </div>

            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1B2236', marginBottom: '6px' }}>
              {activeCategoryData.standard.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '14px' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: '#1C2677' }}>
                {activeCategoryData.standard.priceDisplay}
              </span>
              {activeCategoryData.standard.priceNumeric && (
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '20px' }}>
              {activeCategoryData.standard.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              background: '#F8FAFC',
              padding: '14px',
              borderRadius: '14px',
              marginBottom: '20px',
              fontSize: '0.8rem',
              color: '#334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={15} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={15} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.professionals} Pros</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', gridColumn: 'span 2' }}>
                <Calendar size={15} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>Rec: {activeCategoryData.standard.frequency}</span>
              </div>
            </div>

            {/* Included Features */}
            <div style={{ marginBottom: '16px' }}>
              <h5 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                What's Included:
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                {activeCategoryData.standard.included.map((inc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#334155' }}>
                    <CheckCircle2 size={15} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Excluded Features */}
            {activeCategoryData.standard.excluded.length > 0 && (
              <div style={{ marginBottom: '20px' }}>
                <h5 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                  What's Excluded:
                </h5>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.825rem' }}>
                  {activeCategoryData.standard.excluded.map((exc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#94A3B8' }}>
                      <XCircle size={15} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            onClick={() => handleSelectPlan('standard')}
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: '12px', padding: '12px' }}
          >
            Select Standard Plan <ArrowRight size={16} />
          </button>

          <button
            onClick={() => setMobilePlanType('premium')}
            className="mobile-switch-plan-btn"
            style={{ display: 'none', width: '100%', textAlign: 'center', background: 'none', border: 'none', color: '#29C3BE', fontWeight: 700, fontSize: '0.8rem', marginTop: '10px', cursor: 'pointer' }}
          >
            ⚡ Switch to Premium Plan ({activeCategoryData.premium.priceDisplay}) →
          </button>
        </div>

        {/* Premium Plan Card (Highlighted) */}
        <div
          className={`glass-card calculator-card premium-card ${mobilePlanType === 'premium' ? 'mobile-active' : 'mobile-hidden'}`}
          style={{
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '2px solid #29C3BE',
            position: 'relative',
            borderRadius: '20px',
            background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(41, 195, 190, 0.04) 100%)',
            boxShadow: '0 16px 36px rgba(41, 195, 190, 0.15)'
          }}
        >
          <div style={{
            position: 'absolute',
            top: '-12px',
            right: '20px',
            background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: '0.7rem',
            padding: '3px 12px',
            borderRadius: '20px',
            letterSpacing: '0.05em',
            boxShadow: '0 4px 12px rgba(41, 195, 190, 0.4)'
          }}>
            RECOMMENDED ★
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span className="badge-tag" style={{ fontSize: '0.7rem' }}><Sparkles size={12} /> PREMIUM ULTRA</span>
              <span style={{ fontSize: '0.8rem', color: '#29C3BE', fontWeight: 700 }}>Deep Restoration</span>
            </div>

            <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1C2677', marginBottom: '6px' }}>
              {activeCategoryData.premium.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '14px' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: '#29C3BE' }}>
                {activeCategoryData.premium.priceDisplay}
              </span>
              {activeCategoryData.premium.priceNumeric && (
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '20px' }}>
              {activeCategoryData.premium.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              background: 'rgba(41, 195, 190, 0.1)',
              padding: '14px',
              borderRadius: '14px',
              marginBottom: '20px',
              fontSize: '0.8rem',
              color: '#1C2677',
              fontWeight: 600
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={15} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={15} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.professionals} Pros</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', gridColumn: 'span 2' }}>
                <Calendar size={15} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>Rec: {activeCategoryData.premium.frequency}</span>
              </div>
            </div>

            {/* Included Features */}
            <div style={{ marginBottom: '16px' }}>
              <h5 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '10px' }}>
                Everything in Standard PLUS:
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                {activeCategoryData.premium.included.map((inc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#1B2236', fontWeight: 500 }}>
                    <CheckCircle2 size={15} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '2px' }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('premium')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '12px', padding: '12px' }}
          >
            Select Premium Plan <ArrowRight size={16} />
          </button>

          <button
            onClick={() => setMobilePlanType('standard')}
            className="mobile-switch-plan-btn"
            style={{ display: 'none', width: '100%', textAlign: 'center', background: 'none', border: 'none', color: '#64748B', fontWeight: 700, fontSize: '0.8rem', marginTop: '10px', cursor: 'pointer' }}
          >
            ← Switch to Standard Plan ({activeCategoryData.standard.priceDisplay})
          </button>
        </div>

      </div>

      <style>{`
        .plans-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .category-scroll-bar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 768px) {
          .mobile-plan-switcher {
            display: block !important;
          }
          .mobile-switch-plan-btn {
            display: block !important;
          }
          .plans-grid {
            display: block !important;
          }
          .mobile-hidden {
            display: none !important;
          }
          .mobile-active {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};
