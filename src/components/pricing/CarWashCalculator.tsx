import React, { useState } from 'react';
import {
  Car,
  CheckCircle2,
  Clock,
  ArrowRight,
  MapPin
} from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../../data/categories';
import type { VehicleCategoryKey } from '../../types';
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

export const CarWashCalculator: React.FC = () => {
  const navigate = useNavigate();
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCategoryKey>('sedan');
  const [selectedPkgKey, setSelectedPkgKey] = useState<'basic' | 'premium' | 'interior' | 'complete'>('premium');
  const [location, setLocation] = useState<string>('Kakkanad');

  const activeVehicle = VEHICLE_CATEGORIES.find((v) => v.id === selectedVehicle) || VEHICLE_CATEGORIES[1];
  const activePackage = activeVehicle.packages[selectedPkgKey];

  const handleBookCarService = () => {
    navigate(`/book?service=car-wash&vehicle=${selectedVehicle}&package=${selectedPkgKey}&location=${encodeURIComponent(location)}&step=4`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Vehicle Category Selector Bar */}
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
        {VEHICLE_CATEGORIES.map((v) => (
          <button
            key={v.id}
            onClick={() => setSelectedVehicle(v.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '0.875rem',
              background: selectedVehicle === v.id ? '#1C2677' : 'transparent',
              color: selectedVehicle === v.id ? '#FFFFFF' : '#475569',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Car size={15} />
            {v.label}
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

      <div style={{ textAlign: 'center', margin: '0' }}>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1C2677', margin: 0 }}>
          {activeVehicle.label} Car Wash & Detailing
        </h3>
        <p style={{ fontSize: '0.875rem', color: '#64748B', margin: '4px 0 0 0' }}>
          Examples: {activeVehicle.examples}
        </p>
      </div>

      {/* 4 Packages 2-Column Side-by-Side Mobile Grid */}
      <div className="car-packages-grid">
        {(['basic', 'premium', 'interior', 'complete'] as const).map((pkgKey) => {
          const pkg = activeVehicle.packages[pkgKey];
          const isSelected = selectedPkgKey === pkgKey;
          return (
            <div
              key={pkgKey}
              onClick={() => setSelectedPkgKey(pkgKey)}
              className="glass-card pkg-card"
              style={{
                padding: '16px 12px',
                cursor: 'pointer',
                border: isSelected ? '2px solid #29C3BE' : '1px solid #E2E8F0',
                background: isSelected ? 'rgba(41, 195, 190, 0.06)' : '#FFFFFF',
                borderRadius: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: isSelected ? '#1C2677' : '#64748B',
                    letterSpacing: '0.03em'
                  }}>
                    {pkg.name}
                  </span>
                  {pkgKey === 'complete' && (
                    <span style={{ fontSize: '0.6rem', fontWeight: 700, background: '#F59E0B', color: '#FFF', padding: '2px 6px', borderRadius: '6px' }}>
                      360° SPA
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: isSelected ? '#29C3BE' : '#1C2677', marginBottom: '2px' }}>
                  ₹{pkg.price}
                </div>
                
                {/* Reduced Service Description Text Size */}
                <div style={{ fontSize: '0.725rem', color: '#64748B', marginBottom: '8px', lineHeight: 1.35 }}>
                  {pkg.tagline}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.725rem', color: '#475569', marginBottom: '10px', fontWeight: 600 }}>
                  <Clock size={12} style={{ color: '#29C3BE' }} /> {pkg.duration}
                </div>

                {/* MORPHING DIALOG BUTTON FOR INCLUSIONS */}
                <div style={{ marginBottom: '10px' }} onClick={(e) => e.stopPropagation()}>
                  <MorphingDialog>
                    <MorphingDialogTrigger>
                      <button style={{
                        width: '100%',
                        padding: '6px 8px',
                        borderRadius: '10px',
                        background: isSelected ? '#ECFDF5' : '#F8FAFC',
                        border: isSelected ? '1px solid #A7F3D0' : '1px solid #E2E8F0',
                        color: isSelected ? '#047857' : '#475569',
                        fontWeight: 700,
                        fontSize: '0.725rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}>
                        <CheckCircle2 size={12} style={{ color: isSelected ? '#10B981' : '#29C3BE' }} />
                        View Features ({pkg.included.length})
                      </button>
                    </MorphingDialogTrigger>
                    <MorphingDialogContainer>
                      <MorphingDialogContent style={{ padding: '24px' }}>
                        <MorphingDialogTitle style={{ color: isSelected ? '#29C3BE' : '#1C2677' }}>
                          {pkg.name} - Included Features
                        </MorphingDialogTitle>
                        <MorphingDialogSubtitle>
                          {activeVehicle.label} Detailing (Duration: {pkg.duration})
                        </MorphingDialogSubtitle>

                        <div style={{ marginTop: '20px', overflowY: 'auto', maxHeight: '60vh' }}>
                          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {pkg.included.map((inc, idx) => (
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
                </div>
              </div>

              <div>
                <button
                  style={{
                    width: '100%',
                    padding: '8px 6px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.775rem',
                    background: isSelected ? '#29C3BE' : 'transparent',
                    color: isSelected ? '#FFFFFF' : '#1C2677',
                    border: isSelected ? 'none' : '1px solid #1C2677',
                    boxShadow: isSelected ? '0 4px 12px rgba(41, 195, 190, 0.3)' : 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  {isSelected ? 'Selected ✓' : 'Select Package'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Package Deep Breakdown */}
      <div style={{
        background: '#1C2677',
        color: '#FFFFFF',
        borderRadius: '20px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div>
          <div style={{ fontSize: '0.725rem', fontWeight: 700, color: '#29C3BE', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
            Selected Specification Breakdown
          </div>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, marginBottom: '6px', color: '#FFFFFF' }}>
            {activePackage.name} for {activeVehicle.label}
          </h4>
          <p style={{ fontSize: '0.825rem', color: '#CBD5E1', margin: 0, marginBottom: '12px', lineHeight: 1.4 }}>
            {activePackage.overview}
          </p>

          <div style={{ display: 'flex', gap: '14px', fontSize: '0.775rem', color: '#94A3B8', flexWrap: 'wrap' }}>
            <div>⏱️ Duration: <strong style={{ color: '#FFF' }}>{activePackage.duration}</strong></div>
            <div>🗓️ Frequency: <strong style={{ color: '#FFF' }}>{activePackage.frequency}</strong></div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '14px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.725rem', color: '#94A3B8' }}>Package Price</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#29C3BE' }}>₹{activePackage.price}</div>
          </div>
          <button onClick={handleBookCarService} className="btn-primary" style={{ padding: '12px 18px', fontSize: '0.875rem' }}>
            Book Car Service <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .car-packages-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .category-scroll-bar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 992px) {
          .car-packages-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 10px !important;
          }
        }

        @media (max-width: 480px) {
          .car-packages-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 8px !important;
          }
          .pkg-card {
            padding: 12px 10px !important;
          }
        }
      `}</style>
    </div>
  );
};
