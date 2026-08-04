import React, { useState } from 'react';
import {
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  XCircle,
  MapPin
} from 'lucide-react';
import { HOUSE_CATEGORIES } from '../../data/categories';
import type { HouseCategoryKey } from '../../types';
import { useNavigate } from 'react-router-dom';
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogSubtitle,
  MorphingDialogClose
} from '../core/morphing-dialog';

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
        <p style={{ color: '#64748B', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
          {activeCategoryData.description} ({activeCategoryData.sqftRange})
        </p>
      </div>

      {/* 2-Column Side-by-Side Cards Grid (Mobile & Desktop) */}
      <div className="house-plans-grid">
        
        {/* Standard Plan Card */}
        <div
          className="glass-card calculator-card house-card"
          style={{
            padding: '16px 12px',
            borderRadius: '18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            border: '1px solid #E2E8F0',
            background: '#FFFFFF'
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span className="badge-secondary" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>STANDARD</span>
              <span style={{ fontSize: '0.7rem', color: '#64748B' }}>Everyday</span>
            </div>

            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1B2236', marginBottom: '4px' }}>
              {activeCategoryData.standard.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C2677' }}>
                {activeCategoryData.standard.priceDisplay}
              </span>
              {activeCategoryData.standard.priceNumeric && (
                <span style={{ fontSize: '0.7rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            {/* Reduced Description Text Size */}
            <p style={{ fontSize: '0.725rem', color: '#64748B', lineHeight: 1.35, marginBottom: '10px' }}>
              {activeCategoryData.standard.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              background: '#F8FAFC',
              padding: '8px',
              borderRadius: '10px',
              marginBottom: '12px',
              fontSize: '0.725rem',
              color: '#334155'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={12} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Users size={12} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.standard.professionals} Pros</span>
              </div>
            </div>

            {/* MORPHING DIALOG BUTTONS FOR INCLUSIONS & EXCLUSIONS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
              
              {/* Included Morphing Dialog */}
              <MorphingDialog>
                <MorphingDialogTrigger>
                  <button style={{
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
                    justifyContent: 'center',
                    gap: '4px'
                  }}>
                    <CheckCircle2 size={13} style={{ color: '#10B981' }} />
                    Included ({activeCategoryData.standard.included.length})
                  </button>
                </MorphingDialogTrigger>
                <MorphingDialogContainer>
                  <MorphingDialogContent style={{ padding: '24px' }}>
                    <MorphingDialogTitle>
                      Standard Plan - What's Included
                    </MorphingDialogTitle>
                    <MorphingDialogSubtitle>
                      {activeCategoryData.label} ({activeCategoryData.sqftRange})
                    </MorphingDialogSubtitle>

                    <div style={{ marginTop: '20px', overflowY: 'auto', maxHeight: '60vh' }}>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {activeCategoryData.standard.included.map((inc, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                            <CheckCircle2 size={18} style={{ color: '#10B981', flexShrink: 0, marginTop: '2px' }} />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <MorphingDialogClose />
                  </MorphingDialogContent>
                </MorphingDialogContainer>
              </MorphingDialog>

              {/* Excluded Morphing Dialog */}
              {activeCategoryData.standard.excluded.length > 0 && (
                <MorphingDialog>
                  <MorphingDialogTrigger>
                    <button style={{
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
                      justifyContent: 'center',
                      gap: '4px'
                    }}>
                      <XCircle size={13} style={{ color: '#94A3B8' }} />
                      Excluded ({activeCategoryData.standard.excluded.length})
                    </button>
                  </MorphingDialogTrigger>
                  <MorphingDialogContainer>
                    <MorphingDialogContent style={{ padding: '24px' }}>
                      <MorphingDialogTitle style={{ color: '#64748B' }}>
                        Standard Plan - What's Excluded
                      </MorphingDialogTitle>
                      <MorphingDialogSubtitle>
                        Excluded from Standard (Available in Premium)
                      </MorphingDialogSubtitle>

                      <div style={{ marginTop: '20px', overflowY: 'auto', maxHeight: '60vh' }}>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {activeCategoryData.standard.excluded.map((exc, idx) => (
                            <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: '#64748B' }}>
                              <XCircle size={18} style={{ color: '#CBD5E1', flexShrink: 0, marginTop: '2px' }} />
                              <span>{exc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <MorphingDialogClose />
                    </MorphingDialogContent>
                  </MorphingDialogContainer>
                </MorphingDialog>
              )}

            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('standard')}
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: '8px', padding: '8px 6px', fontSize: '0.775rem', fontWeight: 700 }}
          >
            Select Standard
          </button>
        </div>

        {/* Premium Plan Card (Highlighted) */}
        <div
          className="glass-card calculator-card house-card"
          style={{
            padding: '16px 12px',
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
            right: '10px',
            background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: '0.6rem',
            padding: '2px 8px',
            borderRadius: '14px',
            letterSpacing: '0.04em',
            boxShadow: '0 4px 10px rgba(41, 195, 190, 0.3)'
          }}>
            RECOMMENDED ★
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <span className="badge-tag" style={{ fontSize: '0.65rem', padding: '2px 6px' }}><Sparkles size={11} /> PREMIUM</span>
              <span style={{ fontSize: '0.7rem', color: '#29C3BE', fontWeight: 700 }}>Deep Restoration</span>
            </div>

            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1C2677', marginBottom: '4px' }}>
              {activeCategoryData.premium.name}
            </h4>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '8px' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#29C3BE' }}>
                {activeCategoryData.premium.priceDisplay}
              </span>
              {activeCategoryData.premium.priceNumeric && (
                <span style={{ fontSize: '0.7rem', color: '#64748B' }}>/ service</span>
              )}
            </div>

            {/* Reduced Description Text Size */}
            <p style={{ fontSize: '0.725rem', color: '#64748B', lineHeight: 1.35, marginBottom: '10px' }}>
              {activeCategoryData.premium.description}
            </p>

            {/* Quick Stats Grid */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              background: 'rgba(41, 195, 190, 0.1)',
              padding: '8px',
              borderRadius: '10px',
              marginBottom: '12px',
              fontSize: '0.725rem',
              color: '#1C2677',
              fontWeight: 600
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Clock size={12} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Users size={12} style={{ color: '#29C3BE', flexShrink: 0 }} />
                <span>{activeCategoryData.premium.professionals} Pros</span>
              </div>
            </div>

            {/* MORPHING DIALOG BUTTON FOR PREMIUM INCLUSIONS */}
            <div style={{ marginBottom: '12px' }}>
              <MorphingDialog>
                <MorphingDialogTrigger>
                  <button style={{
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
                    justifyContent: 'center',
                    gap: '4px'
                  }}>
                    <Sparkles size={13} style={{ color: '#29C3BE' }} />
                    Full Inclusions ({activeCategoryData.premium.included.length})
                  </button>
                </MorphingDialogTrigger>
                <MorphingDialogContainer>
                  <MorphingDialogContent style={{ padding: '24px' }}>
                    <MorphingDialogTitle style={{ color: '#29C3BE' }}>
                      Premium Ultra Plan - Full Inclusions
                    </MorphingDialogTitle>
                    <MorphingDialogSubtitle>
                      Everything in Standard PLUS Deep Restoration
                    </MorphingDialogSubtitle>

                    <div style={{ marginTop: '20px', overflowY: 'auto', maxHeight: '60vh' }}>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {activeCategoryData.premium.included.map((inc, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: '#1B2236', fontWeight: 500 }}>
                            <CheckCircle2 size={18} style={{ color: '#29C3BE', flexShrink: 0, marginTop: '2px' }} />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <MorphingDialogClose />
                  </MorphingDialogContent>
                </MorphingDialogContainer>
              </MorphingDialog>
            </div>
          </div>

          <button
            onClick={() => handleSelectPlan('premium')}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '8px', padding: '8px 6px', fontSize: '0.775rem', fontWeight: 700 }}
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
