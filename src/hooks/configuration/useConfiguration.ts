import { useState, useEffect, useCallback } from 'react';
import { ConfigurationQueryService } from '../../services/query/ConfigurationQueryService';
import { ConfigurationApplicationService } from '../../services/application/ConfigurationApplicationService';
import type {
  PlatformConfigState,
  ConfigVersion,
  AuditTrailEntry,
  CrossDomainValidationError,
  DomainCategory,
} from '../../types/configuration.types';

export const useConfiguration = () => {
  const [configState, setConfigState] = useState<PlatformConfigState | null>(null);
  const [isDraft, setIsDraft] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<CrossDomainValidationError[]>([]);
  const [versionHistory, setVersionHistory] = useState<ConfigVersion[]>([]);
  const [auditTrail, setAuditTrail] = useState<AuditTrailEntry[]>([]);

  const queryService = new ConfigurationQueryService();
  const appService = new ConfigurationApplicationService();

  const fetchConfiguration = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const { state, isDraft: draftFlag } = await queryService.getDraftOrActiveConfig();
      const versions = await queryService.getVersionHistory();
      const audits = await queryService.getAuditTrail();

      setConfigState(state);
      setIsDraft(draftFlag);
      setVersionHistory(versions);
      setAuditTrail(audits);

      const validation = await appService.validateCurrentDraft();
      setValidationErrors(validation.errors);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch configuration');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConfiguration();
  }, [fetchConfiguration]);

  const updateDomain = async (
    updateFn: () => Promise<PlatformConfigState>
  ) => {
    try {
      setIsSaving(true);
      setError(null);
      const updated = await updateFn();
      setConfigState(updated);
      setIsDraft(true);

      const validation = await appService.validateCurrentDraft();
      setValidationErrors(validation.errors);
    } catch (err: any) {
      setError(err.message || 'Failed to update domain configuration');
    } finally {
      setIsSaving(false);
    }
  };

  const publishConfiguration = async (changeDescription: string, domainChanged: DomainCategory | 'ALL' = 'ALL') => {
    try {
      setIsSaving(true);
      setError(null);
      const publishedVersion = await appService.publishConfiguration('Admin User', changeDescription, domainChanged);
      setConfigState(publishedVersion.configState);
      setIsDraft(false);
      await fetchConfiguration();
    } catch (err: any) {
      setError(err.message || 'Failed to publish configuration');
    } finally {
      setIsSaving(false);
    }
  };

  const discardDraft = async () => {
    try {
      setIsSaving(true);
      setError(null);
      const restored = await appService.discardDraft();
      setConfigState(restored);
      setIsDraft(false);
      setValidationErrors([]);
    } catch (err: any) {
      setError(err.message || 'Failed to discard draft');
    } finally {
      setIsSaving(false);
    }
  };

  const rollbackToVersion = async (versionNumber: number) => {
    try {
      setIsSaving(true);
      setError(null);
      const restored = await appService.rollbackToVersion({
        updatedBy: 'Admin User',
        targetVersion: versionNumber,
      });
      setConfigState(restored.configState);
      setIsDraft(false);
      await fetchConfiguration();
    } catch (err: any) {
      setError(err.message || 'Failed to rollback version');
    } finally {
      setIsSaving(false);
    }
  };

  return {
    configState,
    isDraft,
    isLoading,
    isSaving,
    error,
    validationErrors,
    versionHistory,
    auditTrail,
    refresh: fetchConfiguration,
    updateDomain,
    publishConfiguration,
    discardDraft,
    rollbackToVersion,
    appService,
  };
};
