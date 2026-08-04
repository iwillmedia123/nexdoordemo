import React, { useState } from 'react';
import {
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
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

      {/* 2-Column Side-by-Side Cards Grid (Mobile & Desktop) */}
      <div className="house-plans-grid">
        
        {/* Standard Plan Card */}
        <div
          className="glass-card calculator-card house-card"
          style={{
            padding: '18px 14px',
            borderRadius: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid #E2E8F0',
            background: '#FFFFFF'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span className="badge-secondary" style={{ fontSize: '0.675rem', padding: '2px 8px' }}>STANDARD</span>
              <span style={{ fontSize: '0.725rem', color: '#64748B' }}>Everyday</span>
            </div>

            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1B2236', marginBottom: '4px' }}>
              {activeCategoryData.standard.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '10px' }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#1C2677' }}>
                {activeCategoryData.standard.priceDisplay}
              </span>
              {activeCategoryData.standard.priceNumeric && (
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            <p style={{ fontSize: '0.775rem', color: '#475569', lineHeight: 1.35, marginBottom: '12px' }}>
              {activeCategoryData.standard.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              background: '#F8FAFC',
              padding: '10px',
              borderRadius: '12px',
              marginBottom: '14px',
              fontSize: '0.75rem',
              color: '#334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={13} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Users size={13} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.professionals} Pros</span>
              </div>
            </div>

            {/* Included Features */}
            <div style={{ marginBottom: '12px' }}>
              <h5 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '8px' }}>
                WHAT'S INCLUDED:
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem' }}>
                {activeCategoryData.standard.included.map((inc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', color: '#334155' }}>
                    <CheckCircle2 size={13} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ lineHeight: 1.3 }}>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('standard')}
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: '12px', padding: '8px 6px', fontSize: '0.8rem', fontWeight: 700 }}
          >
            Select Standard
          </button>
        </div>

        {/* Premium Plan Card (Highlighted) */}
        <div
          className="glass-card calculator-card house-card"
          style={{
            padding: '18px 14px',
            borderRadius: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '2px solid #29C3BE',
            position: 'relative',
            background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(41, 195, 190, 0.05) 100%)',
            boxShadow: '0 12px 28px rgba(41, 195, 190, 0.15)'
          }}
        >
          <div style={{
            position: 'absolute',
            top: '-10px',
            right: '12px',
            background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: '0.625rem',
            padding: '2px 8px',
            borderRadius: '14px',
            letterSpacing: '0.04em',
            boxShadow: '0 4px 10px rgba(41, 195, 190, 0.3)'
          }}>
            RECOMMENDED ★
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span className="badge-tag" style={{ fontSize: '0.675rem', padding: '2px 8px' }}><Sparkles size={11} /> PREMIUM</span>
              <span style={{ fontSize: '0.725rem', color: '#29C3BE', fontWeight: 700 }}>Deep Restoration</span>
            </div>

            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1C2677', marginBottom: '4px' }}>
              {activeCategoryData.premium.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '10px' }}>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#29C3BE' }}>
                {activeCategoryData.premium.priceDisplay}
              </span>
              {activeCategoryData.premium.priceNumeric && (
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            <p style={{ fontSize: '0.775rem', color: '#475569', lineHeight: 1.35, marginBottom: '12px' }}>
              {activeCategoryData.premium.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              background: 'rgba(41, 195, 190, 0.1)',
              padding: '10px',
              borderRadius: '12px',
              marginBottom: '14px',
              fontSize: '0.75rem',
              color: '#1C2677',
              fontWeight: 600
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={13} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Users size={13} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.professionals} Pros</span>
              </div>
            </div>

            {/* Included Features */}
            <div style={{ marginBottom: '12px' }}>
              <h5 style={{ fontSize: '0.75rem', fontWeight: 800, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '8px' }}>
                STANDARD PLUS:
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem' }}>
                {activeCategoryData.premium.included.map((inc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', color: '#1B2236', fontWeight: 500 }}>
                    <CheckCircle2 size={13} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ lineHeight: 1.3 }}>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('premium')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '12px', padding: '8px 6px', fontSize: '0.8rem', fontWeight: 700 }}
          >
            Selected ✓
          </button>
        </div>

      </div>

      <style>{`
        .house-plans-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .category-scroll-bar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 640px) {
          .house-plans-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
          }
          .house-card {
            padding: 14px 10px !important;
          }
        }
      `}</style>
    </div>
  );
};
