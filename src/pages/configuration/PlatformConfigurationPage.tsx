import React, { useState } from 'react';
import { useConfiguration } from '../../hooks/configuration/useConfiguration';
import { CONFIGURATION_DOMAINS } from '../../constants/configuration.constants';
import type { DomainCategory } from '../../types/configuration.types';

import { BusinessProfileSettings } from './BusinessProfileSettings';
import { BookingConfiguration } from './BookingConfiguration';
import { AvailabilityConfiguration } from './AvailabilityConfiguration';
import { PricingConfiguration } from './PricingConfiguration';
import { NotificationTemplates } from './NotificationTemplates';
import { FeatureFlags } from './FeatureFlags';
import { RegionalSettings } from './RegionalSettings';
import { BrandingSettings } from './BrandingSettings';
import { SystemPreferences } from './SystemPreferences';
import { HolidayCalendar } from './HolidayCalendar';
import { WorkingHoursSettings } from './WorkingHoursSettings';

export const PlatformConfigurationPage: React.FC = () => {
  const {
    configState,
    isDraft,
    isLoading,
    isSaving,
    error,
    validationErrors,
    versionHistory,
    auditTrail,
    updateDomain,
    publishConfiguration,
    discardDraft,
    rollbackToVersion,
    appService,
  } = useConfiguration();

  const [activeTab, setActiveTab] = useState<DomainCategory>('business_profile');
  const [searchQuery, setSearchQuery] = useState('');
  const [publishReason, setPublishReason] = useState('');
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (isLoading || !configState) {
    return (
      <div className="flex-1 min-h-[400px] flex items-center justify-center bg-zinc-950">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-500 border-t-transparent" />
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Loading Configuration Engine...</span>
        </div>
      </div>
    );
  }

  const handlePublish = async () => {
    const reason = publishReason.trim() || `Updated ${activeTab} platform settings`;
    await publishConfiguration(reason, activeTab);
    setPublishReason('');
    setSuccessMessage('Configuration published successfully! Active state updated.');
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  const handleRollback = async (versionNumber: number) => {
    if (window.confirm(`Are you sure you want to rollback platform configuration to version v${versionNumber}?`)) {
      await rollbackToVersion(versionNumber);
      setShowHistoryModal(false);
      setSuccessMessage(`Configuration rolled back to v${versionNumber} successfully!`);
      setTimeout(() => setSuccessMessage(null), 4000);
    }
  };

  const filteredDomains = CONFIGURATION_DOMAINS.filter(
    (d) =>
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black tracking-tight text-white">Platform Configuration Engine</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              v{configState.version} ({configState.status})
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Single Source of Truth for business rules, pricing, availability, feature flags & notifications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowHistoryModal(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-semibold text-zinc-300 transition"
          >
            <span>📜</span> Version History ({versionHistory.length}) & Audit Logs ({auditTrail.length})
          </button>
        </div>
      </div>

      {/* Error & Success Toasts */}
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 text-xs font-semibold text-rose-300 flex items-center justify-between">
          <span>⚠️ {error}</span>
        </div>
      )}

      {successMessage && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-xs font-semibold text-emerald-300 flex items-center justify-between">
          <span>✅ {successMessage}</span>
        </div>
      )}

      {/* Draft State & Publish Banner */}
      {isDraft && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400 animate-pulse" />
                <h4 className="text-sm font-bold text-amber-300">Pending Draft Changes Detected</h4>
              </div>
              <p className="text-xs text-amber-200/70 mt-0.5">
                Configuration edits are saved in DRAFT mode. Changes will not be active for engines until published.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={discardDraft}
                disabled={isSaving}
                className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-xs font-semibold text-zinc-300 transition"
              >
                Discard Draft
              </button>
            </div>
          </div>

          {/* Validation Warnings */}
          {validationErrors.length > 0 && (
            <div className="bg-rose-950/40 border border-rose-500/30 rounded-lg p-3 space-y-1 text-xs text-rose-300">
              <span className="font-bold">Cross-Domain Validation Failures (Must resolve to Publish):</span>
              <ul className="list-disc list-inside space-y-0.5 pl-1 text-[11px]">
                {validationErrors.map((ve, idx) => (
                  <li key={idx}>
                    <span className="font-semibold uppercase">{ve.domain}:</span> {ve.message}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Publish Input Form */}
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-amber-500/20">
            <input
              type="text"
              placeholder="Enter publish reason / changelog summary..."
              value={publishReason}
              onChange={(e) => setPublishReason(e.target.value)}
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-100 focus:outline-none focus:border-amber-500 min-w-[240px]"
            />
            <button
              onClick={handlePublish}
              disabled={isSaving || validationErrors.length > 0}
              className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 font-bold text-xs text-zinc-950 transition disabled:opacity-50"
            >
              {isSaving ? 'Publishing...' : '🚀 Publish Configuration'}
            </button>
          </div>
        </div>
      )}

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Domain Navigation Sidebar */}
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Search configuration domains..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-cyan-500"
          />

          <div className="space-y-1">
            {filteredDomains.map((dom) => {
              const isActive = activeTab === dom.id;
              return (
                <button
                  key={dom.id}
                  onClick={() => setActiveTab(dom.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/5'
                      : 'bg-zinc-900/50 hover:bg-zinc-900 text-zinc-400 border border-transparent'
                  }`}
                >
                  <span className="text-base mt-0.5">{dom.icon}</span>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-200">{dom.title}</h4>
                    <p className="text-[10px] text-zinc-500 line-clamp-1 mt-0.5">{dom.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Domain Setting Content */}
        <div className="lg:col-span-3 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
          {activeTab === 'business_profile' && (
            <BusinessProfileSettings
              config={configState.businessProfile}
              onChange={(data) => updateDomain(() => appService.updateBusinessProfile({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'booking' && (
            <BookingConfiguration
              config={configState.booking}
              onChange={(data) => updateDomain(() => appService.updateBookingConfig({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'availability' && (
            <AvailabilityConfiguration
              config={configState.availability}
              onChange={(data) => updateDomain(() => appService.updateAvailabilityConfig({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'pricing' && (
            <PricingConfiguration
              config={configState.pricing}
              onChange={(data) => updateDomain(() => appService.updatePricingConfig({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationTemplates
              templates={configState.notifications}
              onChange={(template) => updateDomain(() => appService.updateNotificationTemplate({ updatedBy: 'Admin User', template }))}
            />
          )}

          {activeTab === 'feature_flags' && (
            <FeatureFlags
              flags={configState.featureFlags}
              onChange={(data) => updateDomain(() => appService.updateFeatureFlags({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'regional' && (
            <RegionalSettings
              config={configState.regional}
              onChange={(data) => updateDomain(() => appService.updateRegionalSettings({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'branding' && (
            <BrandingSettings
              config={configState.branding}
              onChange={(data) => updateDomain(() => appService.updateBranding({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'system_preferences' && (
            <SystemPreferences
              config={configState.systemPreferences}
              onChange={(data) => updateDomain(() => appService.updateSystemPreferences({ updatedBy: 'Admin User', data }))}
            />
          )}

          {activeTab === 'holidays' && (
            <HolidayCalendar
              holidays={configState.holidays}
              onChange={(holidays) => updateDomain(() => appService.updateHolidayCalendar({ updatedBy: 'Admin User', holidays }))}
            />
          )}

          {activeTab === 'working_hours' && (
            <WorkingHoursSettings
              workingHours={configState.workingHours}
              onChange={(workingHours) => updateDomain(() => appService.updateWorkingHours({ updatedBy: 'Admin User', workingHours }))}
            />
          )}
        </div>
      </div>

      {/* Version History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <span>📜</span> Configuration Version History & Audit Log
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Immutable audit trail of published releases with one-click rollback capabilities.
                </p>
              </div>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="text-zinc-400 hover:text-white transition font-bold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {versionHistory.map((ver) => (
                <div key={ver.versionNumber} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        v{ver.versionNumber}
                      </span>
                      <span className="text-xs text-zinc-300 font-semibold">{ver.publishedBy}</span>
                      <span className="text-[10px] text-zinc-500">
                        {ver.publishedAt ? new Date(ver.publishedAt).toLocaleString() : ''}
                      </span>
                    </div>

                    {ver.versionNumber !== configState.version && (
                      <button
                        onClick={() => handleRollback(ver.versionNumber)}
                        className="text-xs font-bold text-cyan-400 hover:underline"
                      >
                        Rollback to v{ver.versionNumber}
                      </button>
                    )}
                  </div>

                  {ver.auditLogs.map((log) => (
                    <p key={log.id} className="text-xs text-zinc-400 font-mono bg-zinc-900/60 p-2 rounded">
                      {log.changeDescription}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-zinc-800 flex justify-end">
              <button
                onClick={() => setShowHistoryModal(false)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold rounded-lg transition"
              >
                Close History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
