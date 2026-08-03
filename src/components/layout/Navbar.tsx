import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Home as HomeIcon,
  Car,
  Shirt,
  ChevronDown,
  Menu,
  X,
  CalendarCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdown(false);
  }, [location.pathname]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Blog', path: '/blog' },
    { label: 'Careers', path: '/careers' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <header
      className="glass-nav"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
        boxShadow: scrolled ? '0 8px 24px rgba(27, 34, 54, 0.08)' : 'none'
      }}
    >
      <div className="container navbar-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #1C2677 0%, #29C3BE 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(41, 195, 190, 0.3)',
            flexShrink: 0
          }}>
            <Sparkles size={20} style={{ color: '#FFFFFF' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.25rem',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: '#1C2677',
              lineHeight: 1
            }}>
              NEXDOOR
            </span>
            <span className="logo-subtext" style={{ fontSize: '0.6rem', fontWeight: 700, color: '#29C3BE', letterSpacing: '0.15em', marginTop: '2px' }}>
              CLEANING SOLUTIONS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="desktop-nav">
          <Link
            to="/"
            style={{
              fontWeight: location.pathname === '/' ? 700 : 500,
              color: location.pathname === '/' ? '#29C3BE' : '#1B2236',
              fontSize: '0.95rem'
            }}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              style={{
                background: 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: location.pathname.startsWith('/services') ? 700 : 500,
                color: location.pathname.startsWith('/services') ? '#29C3BE' : '#1B2236',
                fontSize: '0.95rem',
                padding: '8px 0',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Services <ChevronDown size={16} style={{ transform: servicesDropdown ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
            </button>

            <AnimatePresence>
              {servicesDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: '-20px',
                    width: '320px',
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    boxShadow: '0 16px 40px rgba(27, 34, 54, 0.12)',
                    border: '1px solid #E2E8F0',
                    padding: '12px',
                    zIndex: 110
                  }}
                >
                  <Link
                    to="/services/house-cleaning"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '12px',
                      borderRadius: '12px',
                      transition: 'background 0.2s',
                      textDecoration: 'none'
                    }}
                    className="dropdown-item"
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(41, 195, 190, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <HomeIcon size={20} style={{ color: '#29C3BE' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1B2236' }}>House Cleaning</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>1 BHK to Villas, Standard & Premium</div>
                    </div>
                  </Link>

                  <Link
                    to="/services/car-wash"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '12px',
                      borderRadius: '12px',
                      transition: 'background 0.2s',
                      textDecoration: 'none'
                    }}
                    className="dropdown-item"
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(28, 38, 119, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Car size={20} style={{ color: '#1C2677' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1B2236' }}>Car Wash & Detailing</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Hatchback to Luxury SUVs</div>
                    </div>
                  </Link>

                  <Link
                    to="/services/laundry"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      padding: '12px',
                      borderRadius: '12px',
                      transition: 'background 0.2s',
                      textDecoration: 'none'
                    }}
                    className="dropdown-item"
                  >
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Shirt size={20} style={{ color: '#F59E0B' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1B2236' }}>Laundry Services</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748B' }}>Weight-based, Free Pickup & Delivery</div>
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/pricing"
            style={{
              fontWeight: location.pathname === '/pricing' ? 700 : 500,
              color: location.pathname === '/pricing' ? '#29C3BE' : '#1B2236',
              fontSize: '0.95rem'
            }}
          >
            Pricing
          </Link>

          <Link
            to="/about"
            style={{
              fontWeight: location.pathname === '/about' ? 700 : 500,
              color: location.pathname === '/about' ? '#29C3BE' : '#1B2236',
              fontSize: '0.95rem'
            }}
          >
            About Us
          </Link>

          <Link
            to="/blog"
            style={{
              fontWeight: location.pathname === '/blog' ? 700 : 500,
              color: location.pathname === '/blog' ? '#29C3BE' : '#1B2236',
              fontSize: '0.95rem'
            }}
          >
            Blog
          </Link>

          <Link
            to="/contact"
            style={{
              fontWeight: location.pathname === '/contact' ? 700 : 500,
              color: location.pathname === '/contact' ? '#29C3BE' : '#1B2236',
              fontSize: '0.95rem'
            }}
          >
            Contact
          </Link>
        </nav>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Desktop Full Button */}
          <Link
            to="/book"
            className="btn-primary desktop-book-btn"
            style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            <CalendarCheck size={18} />
            Book Service
          </Link>

          {/* Mobile Sleek Compact Button */}
          <Link
            to="/book"
            className="mobile-book-btn"
            style={{
              textDecoration: 'none',
              background: '#29C3BE',
              color: '#1C2677',
              fontWeight: 800,
              fontSize: '0.8rem',
              padding: '7px 14px',
              borderRadius: '20px',
              whiteSpace: 'nowrap',
              display: 'none',
              alignItems: 'center',
              gap: '4px',
              boxShadow: '0 2px 10px rgba(41, 195, 190, 0.3)'
            }}
          >
            <CalendarCheck size={14} /> Book
          </Link>

          {/* Mobile Hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            style={{
              background: mobileMenuOpen ? 'rgba(28, 38, 119, 0.08)' : 'transparent',
              border: 'none',
              padding: '6px',
              color: '#1C2677',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: '#FFFFFF',
              borderBottom: '1px solid #E2E8F0',
              overflow: 'hidden',
              padding: '20px 24px',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.1)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ fontWeight: 700, fontSize: '0.75rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Main Services
              </div>
              <Link to="/services/house-cleaning" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: '#1B2236', textDecoration: 'none' }}>
                <HomeIcon size={18} style={{ color: '#29C3BE' }} /> House Cleaning
              </Link>
              <Link to="/services/car-wash" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: '#1C2677', textDecoration: 'none' }}>
                <Car size={18} style={{ color: '#1C2677' }} /> Car Wash & Detailing
              </Link>
              <Link to="/services/laundry" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 600, color: '#1B2236', textDecoration: 'none' }}>
                <Shirt size={18} style={{ color: '#F59E0B' }} /> Laundry Services
              </Link>

              <hr style={{ border: 'none', borderTop: '1px solid #F1F5F9', margin: '4px 0' }} />

              <div style={{ fontWeight: 700, fontSize: '0.75rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Navigation
              </div>
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    fontWeight: location.pathname === item.path ? 700 : 500,
                    color: location.pathname === item.path ? '#29C3BE' : '#1B2236',
                    fontSize: '0.95rem',
                    textDecoration: 'none'
                  }}
                >
                  {item.label}
                </Link>
              ))}

              <div style={{ marginTop: '12px' }}>
                <Link to="/book" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <CalendarCheck size={18} /> Book Online Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav {
          display: flex;
        }
        .desktop-book-btn {
          display: inline-flex !important;
        }
        .mobile-book-btn {
          display: none !important;
        }
        .mobile-toggle {
          display: none !important;
        }
        .dropdown-item:hover {
          background: #F8FAFC;
        }

        @media (max-width: 992px) {
          .desktop-nav {
            display: none !important;
          }
          .desktop-book-btn {
            display: none !important;
          }
          .mobile-book-btn {
            display: inline-flex !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
          .logo-subtext {
            display: none !important;
          }
          .navbar-container {
            height: 62px !important;
          }
        }
      `}</style>
    </header>
  );
};
