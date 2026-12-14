import { ConfigurationRepository } from '../repositories/ConfigurationRepository';
import { ConfigurationApplicationService } from '../services/application/ConfigurationApplicationService';
import { ConfigurationQueryService } from '../services/query/ConfigurationQueryService';
import { validateCrossDomainDependencies } from '../validators/configuration.validator';
import { DEFAULT_PLATFORM_CONFIG } from '../constants/configuration.constants';

export const runPlatformConfigurationTests = async (): Promise<{ passed: boolean; testResults: string[] }> => {
  const results: string[] = [];

  try {
    // Test 1: ConfigurationRepository Singleton & Initial Baseline
    const repository = ConfigurationRepository.getInstance();
    const initialConfig = await repository.getPublishedConfig();

    if (initialConfig.version === 1 && initialConfig.status === 'PUBLISHED') {
      results.push('✅ Test 1 Passed: Repository initializes with published baseline v1');
    } else {
      throw new Error(`Test 1 Failed: Expected v1 PUBLISHED baseline, got v${initialConfig.version} ${initialConfig.status}`);
    }

    // Test 2: ConfigurationQueryService Domain Access
    const queryService = new ConfigurationQueryService();
    const businessProfile = await queryService.getBusinessProfile();
    const pricingConfig = await queryService.getPricingConfig();

    if (businessProfile.companyName && pricingConfig.taxPercentage === 18) {
      results.push('✅ Test 2 Passed: Query Service retrieves correct domain configuration');
    } else {
      throw new Error('Test 2 Failed: Query Service domain values mismatch');
    }

    // Test 3: Draft Editing & Optimistic Cache State
    const appService = new ConfigurationApplicationService();
    const updatedDraft = await appService.updateBusinessProfile({
      updatedBy: 'Test Runner',
      data: { businessName: 'NEXDOOR Premium Cleaning' },
    });

    if (updatedDraft.status === 'DRAFT' && updatedDraft.businessProfile.businessName === 'NEXDOOR Premium Cleaning') {
      results.push('✅ Test 3 Passed: Application Service saves draft state without auto-publishing');
    } else {
      throw new Error('Test 3 Failed: Draft state was not set properly');
    }

    // Test 4: Cross-Domain Dependency Validation Engine
    const invalidState = JSON.parse(JSON.stringify(DEFAULT_PLATFORM_CONFIG));
    invalidState.featureFlags.enableDeposits = true;
    invalidState.pricing.depositPercentage = 0; // Violates rule!

    const validationErrors = validateCrossDomainDependencies(invalidState);
    if (validationErrors.length > 0 && validationErrors[0].ruleCode === 'DEP_FLAG_ZERO_AMOUNT') {
      results.push('✅ Test 4 Passed: Cross-domain dependency engine correctly detects invalid flag/pricing rule');
    } else {
      throw new Error('Test 4 Failed: Cross-domain dependency validation failed to catch deposit rule violation');
    }

    // Test 5: Draft ➔ Validate ➔ Publish Workflow (Promotes to v2)
    const publishedVersion = await appService.publishConfiguration(
      'Test Runner',
      'Updated business profile name for enterprise branding'
    );

    if (publishedVersion.versionNumber === 2 && publishedVersion.status === 'PUBLISHED') {
      results.push('✅ Test 5 Passed: Draft published successfully, promoting to version v2 snapshot');
    } else {
      throw new Error(`Test 5 Failed: Expected v2 PUBLISHED, got v${publishedVersion.versionNumber} ${publishedVersion.status}`);
    }

    // Test 6: Rollback Capability to Historical Version v1
    const restoredVersion = await appService.rollbackToVersion({
      updatedBy: 'Test Runner',
      targetVersion: 1,
    });

    if (restoredVersion.versionNumber === 3) {
      results.push('✅ Test 6 Passed: Rollback engine executed successfully creating audit log entry');
    } else {
      throw new Error(`Test 6 Failed: Rollback failed to create snapshot v3`);
    }

    return { passed: true, testResults: results };
  } catch (err: any) {
    results.push(`❌ Test Failure: ${err.message}`);
    return { passed: false, testResults: results };
  }
};
