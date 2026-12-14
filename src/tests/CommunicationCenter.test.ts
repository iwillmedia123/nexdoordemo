import { PlatformEventBus } from '../services/application/PlatformEventBus';
import { NotificationDispatcher } from '../services/application/NotificationDispatcher';
import { PreferenceRepository } from '../repositories/PreferenceRepository';
import { ProviderRegistry } from '../services/application/ProviderRegistry';
import { RetryPolicyEngine } from '../services/application/RetryPolicyEngine';
import { DeliveryAnalyticsEngine } from '../services/application/DeliveryAnalyticsEngine';
import { NotificationRepository } from '../repositories/NotificationRepository';

export const runCommunicationCenterTests = async (): Promise<{ passed: boolean; testResults: string[] }> => {
  const results: string[] = [];

  try {
    // Test 1: PlatformEventBus Subscription & Event Emission
    const eventBus = PlatformEventBus.getInstance();
    let eventReceived = false;
    eventBus.subscribe('BOOKING_CONFIRMED', async () => {
      eventReceived = true;
    });
    await eventBus.publish('BOOKING_CONFIRMED', { test: true });

    if (eventReceived) {
      results.push('✅ Test 1 Passed: PlatformEventBus successfully emitted and processed event');
    } else {
      throw new Error('Test 1 Failed: PlatformEventBus event not received');
    }

    // Test 2: NotificationDispatcher Template Rendering & Dispatch
    const dispatcher = new NotificationDispatcher();
    const dispatched = await dispatcher.dispatch('BOOKING_CONFIRMED', 'test.user@nexdoor.in', 'EMAIL', {
      guest_name: 'Rahul',
      booking_ref: 'NXD-9901',
      service_name: 'Home Cleaning',
      service_date: '2026-08-10',
      time_slot: '10:00 AM',
      deposit_paid: '₹500',
    });

    const notifRepo = NotificationRepository.getInstance();
    const sentHistory = await notifRepo.getMessages();
    const processedMessage = sentHistory.find((m) => m.id === dispatched?.id);

    if (dispatched && processedMessage && processedMessage.status === 'SENT' && processedMessage.body.includes('Rahul')) {
      results.push('✅ Test 2 Passed: NotificationDispatcher rendered template and dispatched message to provider');
    } else {
      throw new Error('Test 2 Failed: NotificationDispatcher dispatch failed');
    }

    // Test 3: PreferenceRepository Opt-Out Enforcement
    const prefRepo = PreferenceRepository.getInstance();
    await prefRepo.setChannelOptIn('opted_out_user@nexdoor.in', 'WHATSAPP', false);
    const blockedMsg = await dispatcher.dispatch('BOOKING_CREATED', 'opted_out_user@nexdoor.in', 'WHATSAPP', {
      guest_name: 'User',
      booking_ref: 'NXD-8802',
    });

    if (blockedMsg === null) {
      results.push('✅ Test 3 Passed: PreferenceRepository correctly blocked opted-out channel dispatch');
    } else {
      throw new Error('Test 3 Failed: Opted-out message was not blocked');
    }

    // Test 4: ProviderRegistry Driver Lookup
    const registry = ProviderRegistry.getInstance();
    const emailProvider = registry.getProvider('EMAIL');

    if (emailProvider && emailProvider.name.includes('AWS SES')) {
      results.push('✅ Test 4 Passed: ProviderRegistry correctly retrieved registered provider driver');
    } else {
      throw new Error('Test 4 Failed: ProviderRegistry driver lookup failed');
    }

    // Test 5: RetryPolicyEngine Exponential Backoff Calculation
    const retryEngine = new RetryPolicyEngine(1000, 3);
    const shouldRetry = retryEngine.shouldRetry(1);
    const nextTimestamp = retryEngine.calculateNextRetryTimestamp(1);

    if (shouldRetry && new Date(nextTimestamp).getTime() > Date.now()) {
      results.push('✅ Test 5 Passed: RetryPolicyEngine calculated correct exponential backoff timestamp');
    } else {
      throw new Error('Test 5 Failed: RetryPolicyEngine calculation failed');
    }

    // Test 6: DeliveryAnalyticsEngine Metrics Computation
    const analytics = new DeliveryAnalyticsEngine();
    const health = await analytics.getAnalytics();

    if (health.successRate > 0 && health.todayMessagesCount > 0) {
      results.push('✅ Test 6 Passed: DeliveryAnalyticsEngine computed valid communication metrics');
    } else {
      throw new Error('Test 6 Failed: DeliveryAnalyticsEngine failed to compute metrics');
    }

    return { passed: true, testResults: results };
  } catch (err: any) {
    results.push(`❌ Test Failure: ${err.message}`);
    return { passed: false, testResults: results };
  }
};
