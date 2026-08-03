import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Heart
} from 'lucide-react';
import { REFUNDABLE_DEPOSIT_NOTICE } from '../../data/pricing';

export const Footer: React.FC = () => {
  return (
    <footer style={{ background: '#1C2677', color: '#FFFFFF', paddingTop: '80px', paddingBottom: '32px' }}>
      <div className="container">
        {/* Top Guarantee Strip */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '20px',
          padding: '24px 32px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          marginBottom: '64px',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: '#29C3BE',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(41, 195, 190, 0.4)'
            }}>
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
                NEXDOOR Booking Protection
              </h4>
              <p style={{ fontSize: '0.875rem', color: '#94A3B8', margin: 0, marginTop: '2px' }}>
                {REFUNDABLE_DEPOSIT_NOTICE}
              </p>
            </div>
          </div>
          <Link to="/book" className="btn-primary" style={{ textDecoration: 'none' }}>
            Book Service Online <ArrowRight size={18} />
          </Link>
        </div>

        {/* 4-Column Footer Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '40px',
          marginBottom: '64px'
        }}>
          {/* Column 1: Brand & Contact Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '12px',
                background: '#29C3BE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={22} style={{ color: '#FFFFFF' }} />
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF' }}>
                  NEXDOOR
                </span>
                <div style={{ fontSize: '0.6rem', color: '#29C3BE', fontWeight: 700, letterSpacing: '0.1em' }}>
                  CLEANING SOLUTIONS
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '20px' }}>
              Enterprise-grade doorstep home cleaning, mobile car wash detailing, and weight-based laundry solutions engineered with SaaS precision.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem', color: '#CBD5E1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone size={16} style={{ color: '#29C3BE' }} /> +91 98765 43210
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail size={16} style={{ color: '#29C3BE' }} /> support@nexdoorclean.com
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <MapPin size={16} style={{ color: '#29C3BE' }} /> Kakkanad, Edappally & Kalamassery, Kochi
              </div>
            </div>
          </div>

          {/* Column 2: Main Services */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', color: '#FFFFFF', letterSpacing: '-0.01em' }}>
              Our Services
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li>
                <Link to="/services/house-cleaning" style={{ transition: 'color 0.2s' }} className="footer-link">
                  House Cleaning (1 BHK to Villa)
                </Link>
              </li>
              <li>
                <Link to="/services/house-cleaning#featured" style={{ transition: 'color 0.2s' }} className="footer-link">
                  Deep Home Cleaning
                </Link>
              </li>
              <li>
                <Link to="/services/house-cleaning#featured" style={{ transition: 'color 0.2s' }} className="footer-link">
                  Move-In / Move-Out Cleaning
                </Link>
              </li>
              <li>
                <Link to="/services/car-wash" style={{ transition: 'color 0.2s' }} className="footer-link">
                  Mobile Car Wash & Detailing
                </Link>
              </li>
              <li>
                <Link to="/services/laundry" style={{ transition: 'color 0.2s' }} className="footer-link">
                  Laundry (Weight-based)
                </Link>
              </li>
              <li>
                <Link to="/pricing" style={{ transition: 'color 0.2s' }} className="footer-link">
                  Interactive Pricing Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', color: '#FFFFFF', letterSpacing: '-0.01em' }}>
              Service Areas
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: '#CBD5E1' }}>
              <li><span style={{ color: '#29C3BE', fontWeight: 600 }}>● Kakkanad</span> (SmartCity & Infopark)</li>
              <li><span style={{ color: '#29C3BE', fontWeight: 600 }}>● Edappally</span> (Lulu Mall & Bypass)</li>
              <li><span style={{ color: '#29C3BE', fontWeight: 600 }}>● Kalamassery</span> (CUSAT & KINFRA)</li>
              <li style={{ marginTop: '8px', fontSize: '0.8rem', color: '#94A3B8' }}>
                <em>Coming Soon: Vyttila, Aluva, Tripunithura & Fort Kochi</em>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Links & Legal */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '20px', color: '#FFFFFF', letterSpacing: '-0.01em' }}>
              Company & Policies
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem', color: '#CBD5E1' }}>
              <li><Link to="/about" className="footer-link">About NEXDOOR</Link></li>
              <li><Link to="/careers" className="footer-link">Careers & Hiring</Link></li>
              <li><Link to="/faq" className="footer-link">Frequently Asked Questions</Link></li>
              <li><Link to="/blog" className="footer-link">Blog & Maintenance Guides</Link></li>
              <li><Link to="/privacy-policy" className="footer-link">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="footer-link">Terms & Conditions</Link></li>
              <li><Link to="/refund-policy" className="footer-link">Refund Policy</Link></li>
              <li><Link to="/cancellation-policy" className="footer-link">Cancellation Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '24px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          fontSize: '0.85rem',
          color: '#94A3B8'
        }}>
          <div>
            © {new Date().getFullYear()} NEXDOOR Cleaning Solutions. All rights reserved. Built with modern technology.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            Made with <Heart size={14} style={{ color: '#29C3BE', fill: '#29C3BE' }} /> for Pristine Homes & Cars.
          </div>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: #29C3BE !important;
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
};
