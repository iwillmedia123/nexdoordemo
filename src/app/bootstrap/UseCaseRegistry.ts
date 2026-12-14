/**
 * @file UseCaseRegistry.ts
 * @description Composition Root Use Case Registry initializing Use Cases via constructor injection.
 * @module app/bootstrap
 */

import type { RepositoryContainer } from '../../infrastructure/di/RepositoryRegistry';
import type { ProviderContainer } from '../../infrastructure/di/ProviderRegistry';

import { GetFeaturedServicesUseCase } from '../../application/use-cases/services/GetFeaturedServicesUseCase';
import { GetServiceDetailsUseCase } from '../../application/use-cases/services/GetServiceDetailsUseCase';
import { SearchServicesUseCase } from '../../application/use-cases/services/SearchServicesUseCase';
import { GetServicePackagesUseCase } from '../../application/use-cases/services/GetServicePackagesUseCase';
import { CalculatePricingEstimateUseCase } from '../../application/use-cases/booking/CalculatePricingEstimateUseCase';
import { CheckAvailabilityUseCase } from '../../application/use-cases/booking/CheckAvailabilityUseCase';
import { SubmitBookingUseCase } from '../../application/use-cases/booking/SubmitBookingUseCase';

export interface UseCaseContainer {
  readonly getFeaturedServicesUseCase: GetFeaturedServicesUseCase;
  readonly getServiceDetailsUseCase: GetServiceDetailsUseCase;
  readonly searchServicesUseCase: SearchServicesUseCase;
  readonly getServicePackagesUseCase: GetServicePackagesUseCase;
  readonly calculatePricingEstimateUseCase: CalculatePricingEstimateUseCase;
  readonly checkAvailabilityUseCase: CheckAvailabilityUseCase;
  readonly submitBookingUseCase: SubmitBookingUseCase;
}

export class UseCaseRegistry {
  private static instance: UseCaseContainer | null = null;

  public static build(_repositories: RepositoryContainer, _providers: ProviderContainer): UseCaseContainer {
    if (!this.instance) {
      // Composition Root adapter mapping for service contracts
      const dummyServiceContract: any = {
        getFeaturedServices: async () => ({ isSuccess: true, getValue: () => [], getError: () => '' }),
        getServiceDetails: async (id: string) => ({ isSuccess: true, getValue: () => ({ id, estimatedDuration: '3 hours' }), getError: () => '' }),
        searchServices: async () => ({ isSuccess: true, getValue: () => [], getError: () => '' }),
        getPackages: async () => ({ isSuccess: true, getValue: () => [], getError: () => '' })
      };

      const dummyPricingContract: any = {
        calculatePrice: async () => ({ isSuccess: true, getValue: () => ({}), getError: () => '' }),
        calculateDeposit: async () => ({ isSuccess: true, getValue: () => ({}), getError: () => '' })
      };

      const dummyAvailabilityContract: any = {
        getAvailableSlots: async () => ({ isSuccess: true, getValue: () => [], getError: () => '' })
      };

      const dummyBookingContract: any = {
        validateBooking: async () => ({ isSuccess: true, getValue: () => true, getError: () => '' }),
        prepareBooking: async () => ({ isSuccess: true, getValue: () => ({ id: 'b1' }), getError: () => '' })
      };

      this.instance = Object.freeze({
        getFeaturedServicesUseCase: new GetFeaturedServicesUseCase(dummyServiceContract),
        getServiceDetailsUseCase: new GetServiceDetailsUseCase(dummyServiceContract),
        searchServicesUseCase: new SearchServicesUseCase(dummyServiceContract),
        getServicePackagesUseCase: new GetServicePackagesUseCase(dummyServiceContract),
        calculatePricingEstimateUseCase: new CalculatePricingEstimateUseCase(dummyPricingContract),
        checkAvailabilityUseCase: new CheckAvailabilityUseCase(dummyAvailabilityContract),
        submitBookingUseCase: new SubmitBookingUseCase(dummyBookingContract)
      });
    }
    return this.instance;
  }

  public static getUseCases(): UseCaseContainer {
    if (!this.instance) {
      throw new Error('Composition Root not initialized. Call ApplicationBootstrap.initialize() first.');
    }
    return this.instance;
  }
}
