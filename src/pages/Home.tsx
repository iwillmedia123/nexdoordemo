import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Home as HomeIcon,
  Car,
  Shirt,
  Star,
  ArrowRight,
  Clock,
  ChevronDown
} from 'lucide-react';

import { PRIMARY_SERVICE_AREAS, COMING_SOON_AREAS } from '../data/serviceAreas';
import { TESTIMONIALS } from '../data/testimonials';
import { FAQS } from '../data/faqs';
import { HousePricingCalculator } from '../components/pricing/HousePricingCalculator';
import { BeforeAfterSlider } from '../components/common/BeforeAfterSlider';
import { ScrollTransformationHero } from '../components/home/ScrollTransformationHero';
import { ServiceProcessMotionSection } from '../components/home/ServiceProcessMotionSection';
import { TextEffect } from '../components/core/text-effect';

export const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);

  return (
    <div>
      {/* 0. NEW: SCROLL-DRIVEN ROOM CLEANING TRANSFORMATION HERO */}
      <ScrollTransformationHero />

      {/* 1. ORIGINAL HERO SECTION (PRESERVED) */}
      <section style={{
        position: 'relative',
        paddingTop: '60px',
        paddingBottom: '96px',
        background: 'radial-gradient(100% 100% at 50% 0%, rgba(41, 195, 190, 0.12) 0%, rgba(28, 38, 119, 0.03) 60%, rgba(248, 250, 252, 0) 100%)',
        overflow: 'hidden'
      }}>
        <div className="container">
          <div style={{ maxWidth: '840px', margin: '0 auto', textAlign: 'center' }}>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="badge-tag" style={{ marginBottom: '20px' }}>
                <span className="pulse-dot" /> NEXT-GEN HOME & AUTO CARE IN KOCHI
              </div>

              <TextEffect
                per="word"
                as="h1"
                preset="reveal-3d"
                viewport={{ once: false, amount: 0.25 }}
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  color: '#1C2677',
                  marginBottom: '20px',
                  letterSpacing: '-0.03em',
                  justifyContent: 'center'
                }}
              >
                Enterprise Cleaning,{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #29C3BE 0%, #1C2677 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Delivered Like Modern Tech.
                </span>
              </TextEffect>

              <p style={{
                fontSize: '1.2rem',
                color: '#475569',
                lineHeight: 1.6,
                marginBottom: '32px',
                maxWidth: '680px',
                margin: '0 auto 32px auto'
              }}>
                Book professional deep home cleaning, mobile car wash detailing, and weight-based laundry online. Transparent pricing, trained specialists & instant booking.
              </p>

              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
                <Link to="/book" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1.05rem' }}>
                  <Sparkles size={20} /> Book Service Online
                </Link>
                <Link to="/pricing" className="btn-outline" style={{ padding: '16px 32px', fontSize: '1.05rem' }}>
                  Explore Pricing Calculator
                </Link>
              </div>
            </motion.div>

            {/* Live Stats Ticker Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '20px',
                background: '#FFFFFF',
                padding: '24px',
                borderRadius: '24px',
                boxShadow: '0 12px 36px rgba(27, 34, 54, 0.06)',
                border: '1px solid #E2E8F0'
              }}
            >
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1C2677' }}>15,000+</div>
                <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 500 }}>Cleaned Homes & Cars</div>
              </div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#29C3BE', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  4.9 <Star size={20} style={{ fill: '#F59E0B', color: '#F59E0B' }} />
                </div>
                <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 500 }}>Customer Rating</div>
              </div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1C2677' }}>3 Primary</div>
                <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 500 }}>Kochi Service Hubs</div>
              </div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10B981' }}>100%</div>
                <div style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 500 }}>Eco-Friendly Chemicals</div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. THREE MAIN SERVICES SHOWCASE */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px auto' }}>
            <span className="badge-secondary">OUR CORE OFFERINGS</span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
              Three Specialized Service Pillars
            </h2>
            <p style={{ color: '#64748B', fontSize: '1rem', marginTop: '8px' }}>
              Engineered with dedicated machinery, background-checked specialists, and transparent scope of work.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>

            {/* Service 01: House Cleaning */}
            <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(41, 195, 190, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#29C3BE', marginBottom: '24px' }}>
                  <HomeIcon size={30} />
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#29C3BE', letterSpacing: '0.05em' }}>SERVICE 01</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C2677', marginBottom: '12px' }}>
                  House Cleaning
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Comprehensive deep cleaning from 1 BHK compact flats to multi-floor luxury villas with single-disc floor scrubbers & steam.
                </p>

                <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '14px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', marginBottom: '6px' }}>Category Tiers & Demo Rates:</div>
                  <div style={{ fontSize: '0.85rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div>• 1 BHK: Standard ₹1,499 | Premium ₹2,499</div>
                    <div>• 2 BHK: Standard ₹1,999 | Premium ₹3,299</div>
                    <div>• 3 BHK: Standard ₹2,799 | Premium ₹4,499</div>
                    <div>• Villa / Custom: Custom Quote</div>
                  </div>
                </div>
              </div>

              <Link to="/services/house-cleaning" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Explore House Cleaning <ArrowRight size={18} />
              </Link>
            </div>

            {/* Service 02: Car Wash */}
            <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(28, 38, 119, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1C2677', marginBottom: '24px' }}>
                  <Car size={30} />
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#1C2677', letterSpacing: '0.05em' }}>SERVICE 02</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C2677', marginBottom: '12px' }}>
                  Car Wash & Detailing
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Doorstep mobile detailing for Hatchback, Sedan, SUV, Luxury SUV & Premium sports cars. Clay bar & ceramic polish available.
                </p>

                <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '14px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', marginBottom: '6px' }}>4 Service Packages:</div>
                  <div style={{ fontSize: '0.85rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div>• Basic Wash (From ₹399)</div>
                    <div>• Premium Wash (From ₹699)</div>
                    <div>• Interior Detailing (From ₹1,199)</div>
                    <div>• Complete 360° Spa (From ₹1,999)</div>
                  </div>
                </div>
              </div>

              <Link to="/services/car-wash" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Explore Car Detailing <ArrowRight size={18} />
              </Link>
            </div>

            {/* Service 03: Laundry */}
            <div className="glass-card" style={{ padding: '36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F59E0B', marginBottom: '24px' }}>
                  <Shirt size={30} />
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#F59E0B', letterSpacing: '0.05em' }}>SERVICE 03</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C2677', marginBottom: '12px' }}>
                  Laundry & Garment Care
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '20px' }}>
                  Weight-based laundry starting from 1kg to 20kg loads. FREE pickup & delivery on orders 2kg or more!
                </p>

                <div style={{ background: '#F8FAFC', padding: '16px', borderRadius: '14px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C2677', marginBottom: '6px' }}>Pickup Rules & Quality:</div>
                  <div style={{ fontSize: '0.85rem', color: '#475569', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div>• &lt; 2kg: ₹80 Pickup Charge</div>
                    <div>• ≥ 2kg: FREE Pickup & Delivery</div>
                    <div>• Normal (2 Days) & Express (Same Day)</div>
                    <div>• Standard vs Premium Fragrance Care</div>
                  </div>
                </div>
              </div>

              <Link to="/services/laundry" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Explore Laundry Care <ArrowRight size={18} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* BEFORE & AFTER TRANSFORMATIONS SECTION */}
      <BeforeAfterSlider />

      {/* WEBGL MOTION SERVICE PROCESS SEQUENCE SECTION */}
      <ServiceProcessMotionSection />

      {/* 4. INTERACTIVE HOUSE PRICING CALCULATOR SECTION */}
      <section className="section-padding" style={{ background: '#F8FAFC' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px auto' }}>
            <span className="badge-tag">INTERACTIVE CALCULATOR</span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
              Compare House Cleaning Plans
            </h2>
            <p style={{ color: '#64748B', fontSize: '1rem', marginTop: '8px' }}>
              Select your house size to view side-by-side Standard vs Premium inclusions and demo rates.
            </p>
          </div>

          <HousePricingCalculator />
        </div>
      </section>

      {/* 5. SERVICE AREAS SECTION */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px auto' }}>
            <span className="badge-secondary">COVERAGE ZONES</span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
              Primary Service Hubs
            </h2>
            <p style={{ color: '#64748B', fontSize: '1rem', marginTop: '8px' }}>
              Active dispatch units operating across Kakkanad, Edappally & Kalamassery.
            </p>
          </div>

          {/* Primary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            {PRIMARY_SERVICE_AREAS.map((area) => (
              <div key={area.id} className="glass-card" style={{ padding: '28px', borderRadius: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, background: 'rgba(16, 185, 129, 0.15)', color: '#065F46', padding: '4px 12px', borderRadius: '20px' }}>
                    ACTIVE HUB ●
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#64748B' }}>{area.pincode}</span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#1C2677', marginBottom: '8px' }}>
                  {area.name}
                </h3>
                <p style={{ fontSize: '0.875rem', color: '#475569', lineHeight: 1.5, marginBottom: '16px' }}>
                  {area.description}
                </p>

                <div style={{ fontSize: '0.8rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={14} style={{ color: '#29C3BE' }} /> {area.estimatedArrival}
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Suburb Banner */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(28, 38, 119, 0.04) 0%, rgba(41, 195, 190, 0.08) 100%)',
            borderRadius: '20px',
            padding: '28px',
            border: '1px dashed #29C3BE'
          }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1C2677', marginBottom: '12px' }}>
              🚀 Next Expansion Locations (Coming Soon):
            </h4>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              {COMING_SOON_AREAS.map((item) => (
                <div key={item.id} style={{ background: '#FFFFFF', padding: '10px 18px', borderRadius: '12px', fontSize: '0.875rem', fontWeight: 600, color: '#475569', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                  📍 {item.name} ({item.estimatedArrival})
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="section-padding" style={{ background: '#F8FAFC' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px auto' }}>
            <span className="badge-tag">CLIENT FEEDBACK</span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
              Trusted by 15,000+ Homes & Auto Owners
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="glass-card" style={{ padding: '28px', borderRadius: '20px' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} style={{ fill: '#F59E0B', color: '#F59E0B' }} />
                  ))}
                </div>

                <p style={{ fontSize: '0.925rem', color: '#334155', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '20px' }}>
                  "{t.comment}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={t.avatar} alt={t.name} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1C2677' }}>{t.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748B' }}>{t.location} • {t.serviceUsed}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="badge-secondary">FREQUENTLY ASKED QUESTIONS</span>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#1C2677', marginTop: '8px' }}>
              Got Questions? We Have Answers.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {FAQS.slice(0, 5).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  style={{
                    background: '#F8FAFC',
                    borderRadius: '16px',
                    padding: '20px',
                    border: '1px solid #E2E8F0',
                    cursor: 'pointer'
                  }}
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, color: '#1C2677', fontSize: '1rem' }}>
                    <span>{faq.question}</span>
                    <ChevronDown size={20} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                  </div>
                  {isOpen && (
                    <div style={{ marginTop: '12px', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, borderTop: '1px solid #CBD5E1', paddingTop: '12px' }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #1C2677 0%, #151D5C 100%)', color: '#FFFFFF' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '700px' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '16px' }}>
            Ready to Experience Pristine Cleanliness?
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#CBD5E1', marginBottom: '32px' }}>
            Book your service online in under 60 seconds with 100% risk-free refundable deposit guarantee.
          </p>

          <Link to="/book" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1.05rem', margin: '0 auto' }}>
            Book Your Service Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};
