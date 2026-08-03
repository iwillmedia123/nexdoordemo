import React, { useState } from 'react';
import {
  Clock,
  Users,
  Calendar,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight
} from 'lucide-react';
import { HOUSE_CATEGORIES } from '../../data/categories';
import type { HouseCategoryKey } from '../../types';
import { useNavigate } from 'react-router-dom';

export const HousePricingCalculator: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<HouseCategoryKey>('2-bhk');

  const activeCategoryData = HOUSE_CATEGORIES.find((c) => c.id === selectedCategory) || HOUSE_CATEGORIES[1];

  const handleSelectPlan = (planType: 'standard' | 'premium') => {
    navigate(`/book?service=house-cleaning&category=${selectedCategory}&plan=${planType}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Category Pills Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        flexWrap: 'wrap',
        background: '#FFFFFF',
        padding: '12px',
        borderRadius: '20px',
        boxShadow: '0 4px 16px rgba(27, 34, 54, 0.05)',
        border: '1px solid #E2E8F0'
      }}>
        {HOUSE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              padding: '10px 20px',
              borderRadius: '14px',
              fontWeight: 700,
              fontSize: '0.95rem',
              background: selectedCategory === cat.id ? '#1C2677' : 'transparent',
              color: selectedCategory === cat.id ? '#FFFFFF' : '#475569',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
              boxShadow: selectedCategory === cat.id ? '0 4px 12px rgba(28, 38, 119, 0.25)' : 'none'
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Selected Category Header Info */}
      <div style={{ textAlign: 'center', marginBottom: '8px' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C2677' }}>
          {activeCategoryData.label} House Cleaning Plans
        </h3>
        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
          {activeCategoryData.description} ({activeCategoryData.sqftRange})
        </p>
      </div>

      {/* Side-by-side Standard vs Premium Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
        
        {/* Standard Plan Card */}
        <div className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span className="badge-secondary">STANDARD PLAN</span>
              <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Everyday General Clean</span>
            </div>

            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1B2236', marginBottom: '8px' }}>
              {activeCategoryData.standard.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '16px' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C2677' }}>
                {activeCategoryData.standard.priceDisplay}
              </span>
              {activeCategoryData.standard.priceNumeric && (
                <span style={{ fontSize: '0.85rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.5, marginBottom: '24px' }}>
              {activeCategoryData.standard.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              background: '#F8FAFC',
              padding: '16px',
              borderRadius: '16px',
              marginBottom: '24px',
              fontSize: '0.85rem',
              color: '#334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} style={{ color: '#29C3BE' }} />
                <span>{activeCategoryData.standard.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} style={{ color: '#29C3BE' }} />
                <span>{activeCategoryData.standard.professionals} Professionals</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', gridColumn: 'span 2' }}>
                <Calendar size={16} style={{ color: '#29C3BE' }} />
                <span>Rec: {activeCategoryData.standard.frequency}</span>
              </div>
            </div>

            {/* Included Features */}
            <div style={{ marginBottom: '20px' }}>
              <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                What's Included:
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem' }}>
                {activeCategoryData.standard.included.map((inc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#334155' }}>
                    <CheckCircle2 size={16} style={{ color: '#10B981', flexShrink: 0, marginTop: '3px' }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Excluded Features */}
            {activeCategoryData.standard.excluded.length > 0 && (
              <div style={{ marginBottom: '24px' }}>
                <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                  What's Excluded:
                </h5>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                  {activeCategoryData.standard.excluded.map((exc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#94A3B8' }}>
                      <XCircle size={16} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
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
            style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
          >
            Select Standard Plan <ArrowRight size={16} />
          </button>
        </div>

        {/* Premium Plan Card (Highlighted) */}
        <div
          className="glass-card"
          style={{
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '2px solid #29C3BE',
            position: 'relative',
            background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(41, 195, 190, 0.04) 100%)',
            boxShadow: '0 16px 36px rgba(41, 195, 190, 0.15)'
          }}
        >
          <div style={{
            position: 'absolute',
            top: '-14px',
            right: '28px',
            background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: '0.75rem',
            padding: '4px 14px',
            borderRadius: '20px',
            letterSpacing: '0.05em',
            boxShadow: '0 4px 12px rgba(41, 195, 190, 0.4)'
          }}>
            MOST RECOMMENDED ★
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span className="badge-tag"><Sparkles size={14} /> PREMIUM ULTRA</span>
              <span style={{ fontSize: '0.85rem', color: '#29C3BE', fontWeight: 700 }}>Deep Restoration</span>
            </div>

            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1C2677', marginBottom: '8px' }}>
              {activeCategoryData.premium.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '16px' }}>
              <span style={{ fontSize: '2.25rem', fontWeight: 800, color: '#29C3BE' }}>
                {activeCategoryData.premium.priceDisplay}
              </span>
              {activeCategoryData.premium.priceNumeric && (
                <span style={{ fontSize: '0.85rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.5, marginBottom: '24px' }}>
              {activeCategoryData.premium.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              background: 'rgba(41, 195, 190, 0.1)',
              padding: '16px',
              borderRadius: '16px',
              marginBottom: '24px',
              fontSize: '0.85rem',
              color: '#1C2677',
              fontWeight: 600
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={16} style={{ color: '#29C3BE' }} />
                <span>{activeCategoryData.premium.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} style={{ color: '#29C3BE' }} />
                <span>{activeCategoryData.premium.professionals} Professionals</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', gridColumn: 'span 2' }}>
                <Calendar size={16} style={{ color: '#29C3BE' }} />
                <span>Rec: {activeCategoryData.premium.frequency}</span>
              </div>
            </div>

            {/* Included Features */}
            <div style={{ marginBottom: '20px' }}>
              <h5 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                Everything in Standard PLUS:
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem' }}>
                {activeCategoryData.premium.included.map((inc, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#1B2236', fontWeight: 500 }}>
                    <CheckCircle2 size={16} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '3px' }} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('premium')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '16px', padding: '14px' }}
          >
            Select Premium Plan <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};
