import React, { useState } from 'react';
import type { PermissionMatrixMap, UserRole, PermissionModule, PermissionAction } from '../../types/security.types';
import { ALL_PERMISSION_MODULES, ALL_PERMISSION_ACTIONS, PREDEFINED_ROLES } from '../../constants/security.constants';

interface PermissionMatrixProps {
  matrix: PermissionMatrixMap | null;
  onUpdatePermission: (roleCode: UserRole, module: PermissionModule, action: PermissionAction, isGranted: boolean) => void;
}

export const PermissionMatrix: React.FC<PermissionMatrixProps> = ({ matrix, onUpdatePermission }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('ADMINISTRATOR');

  if (!matrix) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>🔐</span> Fine-Grained Permission Matrix
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Configure view, create, update, delete, approve, and export rights across 14 platform modules.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto bg-zinc-900 border border-zinc-800 rounded-xl p-1">
          {PREDEFINED_ROLES.map((r) => (
            <button
              key={r.code}
              onClick={() => setSelectedRole(r.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                selectedRole === r.code ? 'bg-cyan-500 text-zinc-950 shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </div>

      {/* Permission Table Matrix */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-zinc-950 border-b border-zinc-800 text-zinc-400 uppercase tracking-wider text-[10px]">
                <th className="p-3.5 font-bold">Platform Module</th>
                {ALL_PERMISSION_ACTIONS.map((act) => (
                  <th key={act} className="p-3.5 text-center font-bold">
                    {act}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {ALL_PERMISSION_MODULES.map((mod) => {
                const modPerms = matrix[selectedRole]?.[mod] || {
                  view: false,
                  create: false,
                  update: false,
                  delete: false,
                  approve: false,
                  export: false,
                };

                return (
                  <tr key={mod} className="hover:bg-zinc-800/30 transition">
                    <td className="p-3.5 font-bold text-zinc-200 uppercase tracking-wider text-[11px] flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {mod}
                    </td>

                    {ALL_PERMISSION_ACTIONS.map((act) => {
                      const isGranted = modPerms[act] === true;
                      const isSuperAdmin = selectedRole === 'SUPER_ADMIN';

                      return (
                        <td key={act} className="p-3.5 text-center">
                          <input
                            type="checkbox"
                            checked={isGranted}
                            disabled={isSuperAdmin}
                            onChange={(e) => onUpdatePermission(selectedRole, mod, act, e.target.checked)}
                            className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-cyan-500 focus:ring-cyan-500 disabled:opacity-50 cursor-pointer"
                          />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
