/**
 * @file RepositoryRegistry.ts
 * @description Dependency Registry holding active implementations of all domain repository contracts.
 * Allows swapping Mock -> Supabase without changing application code.
 * @module infrastructure/di
 */

import type { IServiceRepository } from '../../domain/repositories/IServiceRepository';
import type { IBookingRepository } from '../../domain/repositories/IBookingRepository';
import type { ICustomerRepository } from '../../domain/repositories/ICustomerRepository';
import type { IEmployeeRepository } from '../../domain/repositories/IEmployeeRepository';
import type { IBlogRepository } from '../../domain/repositories/IBlogRepository';
import type { IGalleryRepository } from '../../domain/repositories/IGalleryRepository';
import type { IFaqRepository } from '../../domain/repositories/IFaqRepository';
import type { IPaymentRepository } from '../../domain/repositories/IPaymentRepository';
import type { ISettingsRepository } from '../../domain/repositories/ISettingsRepository';
import type { ICouponRepository } from '../../domain/repositories/ICouponRepository';
import type { IServiceAreaRepository } from '../../domain/repositories/IServiceAreaRepository';
import type { ITestimonialRepository } from '../../domain/repositories/ITestimonialRepository';
import type { INotificationRepository } from '../../domain/repositories/INotificationRepository';

import {
  MockServiceRepository,
  MockBookingRepository,
  MockCustomerRepository,
  MockEmployeeRepository,
  MockBlogRepository,
  MockGalleryRepository,
  MockFAQRepository,
  MockPaymentRepository,
  MockSettingsRepository,
  MockCouponRepository,
  MockServiceAreaRepository,
  MockTestimonialRepository,
  MockNotificationRepository
} from '../repositories/mock';

export interface RepositoryContainer {
  serviceRepository: IServiceRepository;
  bookingRepository: IBookingRepository;
  customerRepository: ICustomerRepository;
  employeeRepository: IEmployeeRepository;
  blogRepository: IBlogRepository;
  galleryRepository: IGalleryRepository;
  faqRepository: IFaqRepository;
  paymentRepository: IPaymentRepository;
  settingsRepository: ISettingsRepository;
  couponRepository: ICouponRepository;
  serviceAreaRepository: IServiceAreaRepository;
  testimonialRepository: ITestimonialRepository;
  notificationRepository: INotificationRepository;
}

export class RepositoryRegistry {
  private static instance: RepositoryContainer = {
    serviceRepository: new MockServiceRepository(),
    bookingRepository: new MockBookingRepository(),
    customerRepository: new MockCustomerRepository(),
    employeeRepository: new MockEmployeeRepository(),
    blogRepository: new MockBlogRepository(),
    galleryRepository: new MockGalleryRepository(),
    faqRepository: new MockFAQRepository(),
    paymentRepository: new MockPaymentRepository(),
    settingsRepository: new MockSettingsRepository(),
    couponRepository: new MockCouponRepository(),
    serviceAreaRepository: new MockServiceAreaRepository(),
    testimonialRepository: new MockTestimonialRepository(),
    notificationRepository: new MockNotificationRepository()
  };

  public static getRepositories(): RepositoryContainer {
    return this.instance;
  }

  public static registerRepositories(overrides: Partial<RepositoryContainer>): void {
    this.instance = { ...this.instance, ...overrides };
  }
}
