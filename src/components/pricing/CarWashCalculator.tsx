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

      {/* 4 Packages Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        {(['basic', 'premium', 'interior', 'complete'] as const).map((pkgKey) => {
          const pkg = activeVehicle.packages[pkgKey];
          const isSelected = selectedPkgKey === pkgKey;
          return (
            <div
              key={pkgKey}
              onClick={() => setSelectedPkgKey(pkgKey)}
              className="glass-card"
              style={{
                padding: '20px',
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: isSelected ? '#1C2677' : '#64748B'
                  }}>
                    {pkg.name}
                  </span>
                  {pkgKey === 'complete' && (
                    <span style={{ fontSize: '0.675rem', fontWeight: 700, background: '#F59E0B', color: '#FFF', padding: '2px 6px', borderRadius: '8px' }}>
                      360° SPA
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: isSelected ? '#29C3BE' : '#1C2677', marginBottom: '2px' }}>
                  ₹{pkg.price}
                </div>
                <div style={{ fontSize: '0.775rem', color: '#64748B', marginBottom: '12px' }}>
                  {pkg.tagline}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.775rem', color: '#475569', marginBottom: '12px' }}>
                  <Clock size={14} style={{ color: '#29C3BE' }} /> {pkg.duration}
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem', color: '#334155' }}>
                  {pkg.included.slice(0, 4).map((inc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={13} style={{ color: '#10B981', flexShrink: 0 }} />
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: '16px' }}>
                <button
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.825rem',
                    background: isSelected ? '#29C3BE' : 'transparent',
                    color: isSelected ? '#FFFFFF' : '#1C2677',
                    border: isSelected ? 'none' : '1px solid #1C2677',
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
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#29C3BE', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
            Selected Specification Breakdown
          </div>
          <h4 style={{ fontSize: '1.3rem', fontWeight: 800, margin: 0, marginBottom: '6px', color: '#FFFFFF' }}>
            {activePackage.name} for {activeVehicle.label}
          </h4>
          <p style={{ fontSize: '0.85rem', color: '#CBD5E1', margin: 0, marginBottom: '14px', lineHeight: 1.4 }}>
            {activePackage.overview}
          </p>

          <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem', color: '#94A3B8', flexWrap: 'wrap' }}>
            <div>⏱️ Duration: <strong style={{ color: '#FFF' }}>{activePackage.duration}</strong></div>
            <div>🗓️ Frequency: <strong style={{ color: '#FFF' }}>{activePackage.frequency}</strong></div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '16px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Package Price</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#29C3BE' }}>₹{activePackage.price}</div>
          </div>
          <button onClick={handleBookCarService} className="btn-primary" style={{ padding: '12px 20px', fontSize: '0.9rem' }}>
            Book Car Service <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <style>{`
        .category-scroll-bar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};
