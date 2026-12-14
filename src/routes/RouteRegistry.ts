export interface RouteMetadata {
  id: string;
  path: string;
  title: string;
  icon: string;
  breadcrumb: string;
  isPublic?: boolean;
}

export const ADMIN_ROUTES: RouteMetadata[] = [
  { id: 'dashboard', path: '/admin/dashboard', title: 'Executive BI Dashboard', icon: '📊', breadcrumb: 'Dashboard' },
  { id: 'services', path: '/admin/services', title: 'Service Catalog Management', icon: '🧹', breadcrumb: 'Services' },
  { id: 'categories', path: '/admin/categories', title: 'Category Engine', icon: '📁', breadcrumb: 'Categories' },
  { id: 'attributes', path: '/admin/attributes', title: 'Dynamic Attribute Engine', icon: '⚙️', breadcrumb: 'Attributes' },
  { id: 'packages', path: '/admin/packages', title: 'Package Management', icon: '📦', breadcrumb: 'Packages' },
  { id: 'pricing', path: '/admin/pricing', title: 'Pricing Matrix & Pipeline', icon: '💰', breadcrumb: 'Pricing' },
  { id: 'availability', path: '/admin/availability', title: 'Availability Engine', icon: '⏰', breadcrumb: 'Availability' },
  { id: 'booking-wizard', path: '/admin/booking-wizard', title: 'Booking Wizard', icon: '🧙', breadcrumb: 'Booking Wizard' },
  { id: 'orders', path: '/admin/orders', title: 'Order Lifecycle', icon: '🔄', breadcrumb: 'Orders' },
  { id: 'bookings', path: '/admin/bookings', title: 'Operations Queue', icon: '📅', breadcrumb: 'Bookings' },
  { id: 'configuration', path: '/admin/configuration', title: 'Platform Configuration', icon: '⚙️', breadcrumb: 'Configuration' },
  { id: 'security', path: '/admin/security', title: 'Security & Audit Governance', icon: '🔐', breadcrumb: 'Security' },
  { id: 'communication', path: '/admin/communication', title: 'Communication Center', icon: '📢', breadcrumb: 'Communication' },
];

export const PUBLIC_ROUTES: RouteMetadata[] = [
  { id: 'guest_tracking', path: '/track-order', title: 'Guest Order Tracking Portal', icon: '🔍', breadcrumb: 'Order Tracking', isPublic: true },
];
