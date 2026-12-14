import type { OrderStatus } from '../types/order-lifecycle.types';

export const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  BOOKING_CREATED: ['PAYMENT_PENDING', 'CANCELLED'],
  PAYMENT_PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['TEAM_ASSIGNED', 'ON_HOLD', 'CANCELLED'],
  TEAM_ASSIGNED: ['ON_THE_WAY', 'ON_HOLD', 'CANCELLED'],
  ON_THE_WAY: ['ARRIVED', 'ON_HOLD', 'CANCELLED'],
  ARRIVED: ['SERVICE_STARTED', 'ON_HOLD', 'CANCELLED'],
  SERVICE_STARTED: ['SERVICE_COMPLETED', 'ON_HOLD', 'CANCELLED'],
  SERVICE_COMPLETED: ['PAYMENT_PENDING_BALANCE', 'PAYMENT_COMPLETED'],
  PAYMENT_PENDING_BALANCE: ['PAYMENT_COMPLETED'],
  PAYMENT_COMPLETED: ['CLOSED'],
  CLOSED: [], // Terminal State
  CANCELLED: [], // Terminal State
  ON_HOLD: ['CONFIRMED', 'TEAM_ASSIGNED', 'ON_THE_WAY', 'SERVICE_STARTED', 'CANCELLED'],
};

export const INITIAL_MOCK_ORDERS: Array<{
  orderId: string;
  trackingId: string;
  customerName: string;
  currentStatus: OrderStatus;
  serviceName: string;
  totalAmount: number;
  depositPaid: number;
  balanceDue: number;
  createdAt: string;
  updatedAt: string;
}> = [
  {
    orderId: 'ord_1001',
    trackingId: 'NEX-8891-3412',
    customerName: 'Aditya Sharma',
    currentStatus: 'CONFIRMED',
    serviceName: 'Full Home Deep Cleaning',
    totalAmount: 4129,
    depositPaid: 826,
    balanceDue: 3303,
    createdAt: '2026-08-05T10:00:00Z',
    updatedAt: '2026-08-05T10:05:00Z',
  },
  {
    orderId: 'ord_1002',
    trackingId: 'NEX-7721-9981',
    customerName: 'Priya Sundaram',
    currentStatus: 'SERVICE_COMPLETED',
    serviceName: 'Kitchen Degreasing & Sanitization',
    totalAmount: 2595,
    depositPaid: 519,
    balanceDue: 2076,
    createdAt: '2026-08-06T09:00:00Z',
    updatedAt: '2026-08-06T12:30:00Z',
  },
];
