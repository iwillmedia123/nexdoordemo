import React, { useState } from 'react';
import {
  Home,
  Car,
  Shirt,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { HousePricingCalculator } from '../components/pricing/HousePricingCalculator';
import { CarWashCalculator } from '../components/pricing/CarWashCalculator';
import { LaundryCalculator } from '../components/pricing/LaundryCalculator';
import { PLAN_COMPARISON_MATRIX } from '../data/plans';
import { RefundableBanner } from '../components/common/RefundableBanner';

export const PricingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'house' | 'car' | 'laundry'>('house');

  return (
    <div>
      {/* Hero Header */}
      <section style={{ padding: '60px 0', background: 'linear-gradient(180deg, rgba(41, 195, 190, 0.1) 0%, rgba(248, 250, 252, 0) 100%)' }}>
        <div className="container">
          <div style={{ maxWidth: '750px', margin: '0 auto', textAlign: 'center' }}>
            <span className="badge-tag">TRANSPARENT SAAS-STYLE PRICING</span>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1C2677', marginTop: '12px', marginBottom: '16px' }}>
              Interactive Pricing & Estimator Matrix
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#64748B', lineHeight: 1.6, marginBottom: '24px' }}>
              Zero hidden fees, zero surprise charges. All rates are pre-calculated with demo data according to scope, house size, vehicle type, and laundry weight.
            </p>
            <RefundableBanner variant="compact" />
          </div>
        </div>
      </section>

      {/* Main Pricing Section */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">

          {/* Service Selector Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '48px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('house')}
              style={{
                padding: '14px 28px',
                borderRadius: '16px',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: activeTab === 'house' ? '#1C2677' : '#F8FAFC',
                color: activeTab === 'house' ? '#FFFFFF' : '#475569',
                border: '1px solid #E2E8F0',
                cursor: 'pointer',
                boxShadow: activeTab === 'house' ? '0 6px 20px rgba(28, 38, 119, 0.25)' : 'none'
              }}
            >
              <Home size={18} /> House Cleaning Pricing
            </button>

            <button
              onClick={() => setActiveTab('car')}
              style={{
                padding: '14px 28px',
                borderRadius: '16px',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: activeTab === 'car' ? '#1C2677' : '#F8FAFC',
                color: activeTab === 'car' ? '#FFFFFF' : '#475569',
                border: '1px solid #E2E8F0',
                cursor: 'pointer',
                boxShadow: activeTab === 'car' ? '0 6px 20px rgba(28, 38, 119, 0.25)' : 'none'
              }}
            >
              <Car size={18} /> Car Wash Pricing
            </button>

            <button
              onClick={() => setActiveTab('laundry')}
              style={{
                padding: '14px 28px',
                borderRadius: '16px',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: activeTab === 'laundry' ? '#1C2677' : '#F8FAFC',
                color: activeTab === 'laundry' ? '#FFFFFF' : '#475569',
                border: '1px solid #E2E8F0',
                cursor: 'pointer',
                boxShadow: activeTab === 'laundry' ? '0 6px 20px rgba(28, 38, 119, 0.25)' : 'none'
              }}
            >
              <Shirt size={18} /> Laundry Pricing
            </button>
          </div>

          {/* Calculator Output */}
          <div>
            {activeTab === 'house' && <HousePricingCalculator />}
            {activeTab === 'car' && <CarWashCalculator />}
            {activeTab === 'laundry' && <LaundryCalculator />}
          </div>

        </div>
      </section>

      {/* PLAN COMPARISON MATRIX */}
      <section className="section-padding" style={{ background: '#F8FAFC' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 40px auto' }}>
            <span className="badge-secondary">DETAILED COMPARISON</span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
              Standard vs Premium Protocol Matrix
            </h2>
          </div>

          <div className="glass-card" style={{ padding: '32px', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.95rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #CBD5E1', color: '#1C2677' }}>
                  <th style={{ padding: '16px', fontSize: '1.05rem' }}>Service Feature</th>
                  <th style={{ padding: '16px', fontSize: '1.05rem', color: '#475569' }}>Standard Plan</th>
                  <th style={{ padding: '16px', fontSize: '1.05rem', color: '#29C3BE' }}>Premium Plan</th>
                </tr>
              </thead>
              <tbody>
                {PLAN_COMPARISON_MATRIX.map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #E2E8F0' }}>
                    <td style={{ padding: '16px', fontWeight: 600, color: '#1B2236' }}>{row.feature}</td>
                    <td style={{ padding: '16px', color: '#475569' }}>
                      {typeof row.standard === 'boolean' ? (
                        row.standard ? <CheckCircle2 size={18} style={{ color: '#10B981' }} /> : <XCircle size={18} style={{ color: '#CBD5E1' }} />
                      ) : row.standard}
                    </td>
                    <td style={{ padding: '16px', fontWeight: 700, color: '#1C2677' }}>
                      {typeof row.premium === 'boolean' ? (
                        row.premium ? <CheckCircle2 size={18} style={{ color: '#29C3BE' }} /> : <XCircle size={18} style={{ color: '#CBD5E1' }} />
                      ) : row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
