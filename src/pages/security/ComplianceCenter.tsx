import React from 'react';
import type { ComplianceCheckItem } from '../../types/security.types';

interface ComplianceCenterProps {
  items: ComplianceCheckItem[];
}

export const ComplianceCenter: React.FC<ComplianceCenterProps> = ({ items }) => {
  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-800 pb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span>📋</span> Regulatory Compliance & Security Governance
        </h3>
        <p className="text-xs text-zinc-400 mt-1">
          Compliance tracking against SOC2, GDPR, ISO27001, and PCI-DSS security frameworks.
        </p>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {item.framework}
                </span>
                <span className="font-bold text-sm text-white">{item.requirementName}</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                {item.status}
              </span>
            </div>

            <p className="text-xs text-zinc-400">{item.details}</p>

            <div className="text-[10px] text-zinc-500 pt-1 font-mono">
              Last Audited: {item.lastAuditedDate}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
