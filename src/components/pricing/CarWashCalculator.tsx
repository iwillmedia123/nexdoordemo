import React, { useState } from 'react';
import {
  Car,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { VEHICLE_CATEGORIES } from '../../data/categories';
import type { VehicleCategoryKey } from '../../types';
import { useNavigate } from 'react-router-dom';

export const CarWashCalculator: React.FC = () => {
  const navigate = useNavigate();
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCategoryKey>('sedan');
  const [selectedPkgKey, setSelectedPkgKey] = useState<'basic' | 'premium' | 'interior' | 'complete'>('premium');

  const activeVehicle = VEHICLE_CATEGORIES.find((v) => v.id === selectedVehicle) || VEHICLE_CATEGORIES[1];
  const activePackage = activeVehicle.packages[selectedPkgKey];

  const handleBookCarService = () => {
    navigate(`/book?service=car-wash&vehicle=${selectedVehicle}&package=${selectedPkgKey}`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Vehicle Category Selector Bar */}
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
        {VEHICLE_CATEGORIES.map((v) => (
          <button
            key={v.id}
            onClick={() => setSelectedVehicle(v.id)}
            style={{
              padding: '10px 18px',
              borderRadius: '14px',
              fontWeight: 700,
              fontSize: '0.9rem',
              background: selectedVehicle === v.id ? '#1C2677' : 'transparent',
              color: selectedVehicle === v.id ? '#FFFFFF' : '#475569',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.25s ease'
            }}
          >
            <Car size={16} style={{ display: 'inline', marginRight: '6px' }} />
            {v.label}
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1C2677', margin: 0 }}>
          {activeVehicle.label} Car Wash & Detailing
        </h3>
        <p style={{ fontSize: '0.875rem', color: '#64748B', margin: 0, marginTop: '4px' }}>
          Examples: {activeVehicle.examples}
        </p>
      </div>

      {/* 4 Packages Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
        {(['basic', 'premium', 'interior', 'complete'] as const).map((pkgKey) => {
          const pkg = activeVehicle.packages[pkgKey];
          const isSelected = selectedPkgKey === pkgKey;
          return (
            <div
              key={pkgKey}
              onClick={() => setSelectedPkgKey(pkgKey)}
              className="glass-card"
              style={{
                padding: '24px',
                cursor: 'pointer',
                border: isSelected ? '2px solid #29C3BE' : '1px solid #E2E8F0',
                background: isSelected ? 'rgba(41, 195, 190, 0.06)' : '#FFFFFF',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: isSelected ? '#1C2677' : '#64748B'
                  }}>
                    {pkg.name}
                  </span>
                  {pkgKey === 'complete' && (
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#F59E0B', color: '#FFF', padding: '2px 8px', borderRadius: '10px' }}>
                      360° SPA
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '1.75rem', fontWeight: 800, color: isSelected ? '#29C3BE' : '#1C2677', marginBottom: '4px' }}>
                  ₹{pkg.price}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '16px' }}>
                  {pkg.tagline}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#475569', marginBottom: '16px' }}>
                  <Clock size={14} style={{ color: '#29C3BE' }} /> {pkg.duration}
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.825rem', color: '#334155' }}>
                  {pkg.included.slice(0, 4).map((inc, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={14} style={{ color: '#10B981', flexShrink: 0 }} />
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: '20px' }}>
                <button
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '12px',
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    background: isSelected ? '#29C3BE' : 'transparent',
                    color: isSelected ? '#FFFFFF' : '#1C2677',
                    border: isSelected ? 'none' : '1px solid #1C2677',
                    transition: 'all 0.2s'
                  }}
                >
                  {isSelected ? 'Selected' : 'Select Package'}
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
        borderRadius: '24px',
        padding: '32px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '24px'
      }}>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#29C3BE', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>
            Selected Specification Breakdown
          </div>
          <h4 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0, marginBottom: '8px', color: '#FFFFFF' }}>
            {activePackage.name} for {activeVehicle.label}
          </h4>
          <p style={{ fontSize: '0.9rem', color: '#CBD5E1', margin: 0, marginBottom: '16px' }}>
            {activePackage.overview}
          </p>

          <div style={{ display: 'flex', gap: '20px', fontSize: '0.875rem', color: '#94A3B8' }}>
            <div>⏱️ Duration: <strong style={{ color: '#FFF' }}>{activePackage.duration}</strong></div>
            <div>🗓️ Frequency: <strong style={{ color: '#FFF' }}>{activePackage.frequency}</strong></div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Package Price</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#29C3BE' }}>₹{activePackage.price}</div>
          </div>
          <button onClick={handleBookCarService} className="btn-primary" style={{ padding: '14px 28px' }}>
            Book Car Service <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
