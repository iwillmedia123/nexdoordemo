/**
 * @file index.ts
 * @description Local Development Repositories implementing aggregate root repository contracts.
 * @module infrastructure/repositories/mock
 */

export * from './MockServiceRepository';
export * from './MockBookingRepository';
export * from './MockCustomerRepository';
export * from './MockEmployeeRepository';
export * from './MockBlogRepository';
export * from './MockGalleryRepository';
export * from './MockFAQRepository';
export * from './MockPaymentRepository';
export * from './MockSettingsRepository';
export * from './MockCouponRepository';
export * from './MockServiceAreaRepository';
export * from './MockTestimonialRepository';
export * from './MockNotificationRepository';

// Standardized Enterprise Development Adapter Aliases
export { MockServiceRepository as LocalServiceRepository } from './MockServiceRepository';
export { MockBookingRepository as LocalBookingRepository } from './MockBookingRepository';
export { MockCustomerRepository as LocalCustomerRepository } from './MockCustomerRepository';
export { MockEmployeeRepository as LocalEmployeeRepository } from './MockEmployeeRepository';
export { MockBlogRepository as LocalBlogRepository } from './MockBlogRepository';
export { MockGalleryRepository as LocalGalleryRepository } from './MockGalleryRepository';
export { MockFAQRepository as LocalFAQRepository } from './MockFAQRepository';
export { MockPaymentRepository as LocalPaymentRepository } from './MockPaymentRepository';
export { MockSettingsRepository as LocalSettingsRepository } from './MockSettingsRepository';
export { MockCouponRepository as LocalCouponRepository } from './MockCouponRepository';
export { MockServiceAreaRepository as LocalServiceAreaRepository } from './MockServiceAreaRepository';
export { MockTestimonialRepository as LocalTestimonialRepository } from './MockTestimonialRepository';
export { MockNotificationRepository as LocalNotificationRepository } from './MockNotificationRepository';
