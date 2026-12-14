import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AdminLayout, MarketingLayout, GuestLayout } from '../layouts';
import { RouteGuard } from './RouteGuard';
import { NotFoundPage } from '../pages/NotFoundPage';
import { AppSpinner } from '../components/primitives/AppSpinner';

// Lazy loaded Marketing Page Modules
const Home = lazy(() => import('../pages/Home').then(m => ({ default: m.Home })));
const AboutPage = lazy(() => import('../pages/AboutPage').then(m => ({ default: m.AboutPage })));
const HouseCleaningPage = lazy(() => import('../pages/HouseCleaningPage').then(m => ({ default: m.HouseCleaningPage })));
const CarWashPage = lazy(() => import('../pages/CarWashPage').then(m => ({ default: m.CarWashPage })));
const LaundryPage = lazy(() => import('../pages/LaundryPage').then(m => ({ default: m.LaundryPage })));
const PricingPage = lazy(() => import('../pages/PricingPage').then(m => ({ default: m.PricingPage })));
const BookServicePage = lazy(() => import('../pages/BookServicePage').then(m => ({ default: m.BookServicePage })));
const FAQPage = lazy(() => import('../pages/FAQPage').then(m => ({ default: m.FAQPage })));
const CareersPage = lazy(() => import('../pages/CareersPage').then(m => ({ default: m.CareersPage })));
const BlogPage = lazy(() => import('../pages/BlogPage').then(m => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() => import('../pages/BlogPostPage').then(m => ({ default: m.BlogPostPage })));
const ContactPage = lazy(() => import('../pages/ContactPage').then(m => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('../pages/LegalPages').then(m => ({ default: m.PrivacyPolicyPage })));
const TermsConditionsPage = lazy(() => import('../pages/LegalPages').then(m => ({ default: m.TermsConditionsPage })));
const RefundPolicyPage = lazy(() => import('../pages/LegalPages').then(m => ({ default: m.RefundPolicyPage })));
const CancellationPolicyPage = lazy(() => import('../pages/LegalPages').then(m => ({ default: m.CancellationPolicyPage })));

// Lazy loaded Guest Page Modules
const GuestOrderTrackingPage = lazy(() => import('../pages/GuestOrderTrackingPage').then(m => ({ default: m.GuestOrderTrackingPage })));

// Lazy loaded Admin Page Modules
const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage').then(m => ({ default: m.AdminLoginPage })));
const ExecutiveDashboardPage = lazy(() => import('../pages/admin/ExecutiveDashboardPage').then(m => ({ default: m.ExecutiveDashboardPage })));
const ServiceCatalogPage = lazy(() => import('../pages/admin/ServiceCatalogPage').then(m => ({ default: m.ServiceCatalogPage })));
const CategoryManagementPage = lazy(() => import('../pages/admin/CategoryManagementPage').then(m => ({ default: m.CategoryManagementPage })));
const AttributeManagementPage = lazy(() => import('../pages/admin/AttributeManagementPage').then(m => ({ default: m.AttributeManagementPage })));
const PackageManagementPage = lazy(() => import('../pages/admin/PackageManagementPage').then(m => ({ default: m.PackageManagementPage })));
const PricingManagementPage = lazy(() => import('../pages/admin/PricingPipelinePage').then(m => ({ default: m.PricingPipelinePage })));
const PricingSimulatorPage = lazy(() => import('../pages/pricing/PricingSimulatorPage').then(m => ({ default: m.PricingSimulatorPage })));
const AvailabilityDashboard = lazy(() => import('../pages/availability/AvailabilityDashboard').then(m => ({ default: m.AvailabilityDashboard })));
const WorkingHoursPage = lazy(() => import('../pages/availability/WorkingHoursPage').then(m => ({ default: m.WorkingHoursPage })));
const BlockedDatesPage = lazy(() => import('../pages/availability/BlockedDatesPage').then(m => ({ default: m.BlockedDatesPage })));
const AvailabilityCalendar = lazy(() => import('../pages/availability/AvailabilityCalendar').then(m => ({ default: m.AvailabilityCalendar })));
const AvailabilitySimulator = lazy(() => import('../pages/availability/AvailabilitySimulator').then(m => ({ default: m.AvailabilitySimulator })));
const BookingWizardPage = lazy(() => import('../pages/booking/BookingWizardPage').then(m => ({ default: m.BookingWizardPage })));
const OrderLifecyclePage = lazy(() => import('../pages/orders/OrderLifecyclePage').then(m => ({ default: m.OrderLifecyclePage })));
const OperationsCenterPage = lazy(() => import('../pages/admin/OperationsCenterPage').then(m => ({ default: m.OperationsCenterPage })));
const ConfigurationCenterPage = lazy(() => import('../pages/admin/ConfigurationCenterPage').then(m => ({ default: m.ConfigurationCenterPage })));
const SecurityAuditCenterPage = lazy(() => import('../pages/admin/SecurityAuditCenterPage').then(m => ({ default: m.SecurityAuditCenterPage })));
const CommunicationCenterPage = lazy(() => import('../pages/admin/CommunicationCenterPage').then(m => ({ default: m.CommunicationCenterPage })));

const RouteLoadingFallback = () => (
  <div className="flex-1 min-h-[400px] flex items-center justify-center bg-zinc-950">
    <div className="flex flex-col items-center gap-3">
      <AppSpinner size="md" />
      <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Loading Module...</span>
    </div>
  </div>
);

export const AppRouter: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        {/* ==========================================
            MARKETING ROUTES GROUP (MarketingLayout)
           ========================================== */}
        <Route
          path="/"
          element={
            <MarketingLayout>
              <Home />
            </MarketingLayout>
          }
        />
        <Route
          path="/about"
          element={
            <MarketingLayout>
              <AboutPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/services/house-cleaning"
          element={
            <MarketingLayout>
              <HouseCleaningPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/services/car-wash"
          element={
            <MarketingLayout>
              <CarWashPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/services/laundry"
          element={
            <MarketingLayout>
              <LaundryPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/pricing"
          element={
            <MarketingLayout>
              <PricingPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/book"
          element={
            <MarketingLayout>
              <BookServicePage />
            </MarketingLayout>
          }
        />
        <Route
          path="/faq"
          element={
            <MarketingLayout>
              <FAQPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/careers"
          element={
            <MarketingLayout>
              <CareersPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/blog"
          element={
            <MarketingLayout>
              <BlogPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/blog/:slug"
          element={
            <MarketingLayout>
              <BlogPostPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <MarketingLayout>
              <ContactPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <MarketingLayout>
              <PrivacyPolicyPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <MarketingLayout>
              <TermsConditionsPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/refund-policy"
          element={
            <MarketingLayout>
              <RefundPolicyPage />
            </MarketingLayout>
          }
        />
        <Route
          path="/cancellation-policy"
          element={
            <MarketingLayout>
              <CancellationPolicyPage />
            </MarketingLayout>
          }
        />

        {/* ==========================================
            GUEST ROUTES GROUP (GuestLayout)
           ========================================== */}
        <Route
          path="/track-order"
          element={
            <GuestLayout>
              <GuestOrderTrackingPage />
            </GuestLayout>
          }
        />

        {/* ==========================================
            ADMIN ROUTES GROUP (Protected by RouteGuard)
           ========================================== */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin"
          element={
            <RouteGuard requireAuth>
              <Navigate to="/admin/dashboard" replace />
            </RouteGuard>
          }
        />
        <Route
          path="/admin/*"
          element={
            <RouteGuard requireAuth>
              <AdminLayout activePath={location.pathname} onNavigate={handleNavigate}>
                <Routes>
                <Route
                  path="dashboard"
                  element={
                    <RouteGuard requireAuth>
                      <ExecutiveDashboardPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="services"
                  element={
                    <RouteGuard requireAuth>
                      <ServiceCatalogPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="categories"
                  element={
                    <RouteGuard requireAuth>
                      <CategoryManagementPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="attributes"
                  element={
                    <RouteGuard requireAuth>
                      <AttributeManagementPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="packages"
                  element={
                    <RouteGuard requireAuth>
                      <PackageManagementPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="pricing"
                  element={
                    <RouteGuard requireAuth>
                      <PricingManagementPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="pricing-simulator"
                  element={
                    <RouteGuard requireAuth>
                      <PricingSimulatorPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="availability"
                  element={
                    <RouteGuard requireAuth>
                      <AvailabilityDashboard />
                    </RouteGuard>
                  }
                />
                <Route
                  path="working-hours"
                  element={
                    <RouteGuard requireAuth>
                      <WorkingHoursPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="blocked-dates"
                  element={
                    <RouteGuard requireAuth>
                      <BlockedDatesPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="availability-calendar"
                  element={
                    <RouteGuard requireAuth>
                      <AvailabilityCalendar />
                    </RouteGuard>
                  }
                />
                <Route
                  path="availability-simulator"
                  element={
                    <RouteGuard requireAuth>
                      <AvailabilitySimulator />
                    </RouteGuard>
                  }
                />
                <Route
                  path="booking-wizard"
                  element={
                    <RouteGuard requireAuth>
                      <BookingWizardPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="orders"
                  element={
                    <RouteGuard requireAuth>
                      <OrderLifecyclePage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="operations"
                  element={
                    <RouteGuard requireAuth>
                      <OperationsCenterPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="bookings"
                  element={
                    <RouteGuard requireAuth>
                      <OperationsCenterPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="configuration"
                  element={
                    <RouteGuard requireAuth>
                      <ConfigurationCenterPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="security"
                  element={
                    <RouteGuard requireAuth>
                      <SecurityAuditCenterPage />
                    </RouteGuard>
                  }
                />
                <Route
                  path="communication"
                  element={
                    <RouteGuard requireAuth>
                      <CommunicationCenterPage />
                    </RouteGuard>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </AdminLayout>
            </RouteGuard>
          }
        />

        {/* Global Catch-all 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};
