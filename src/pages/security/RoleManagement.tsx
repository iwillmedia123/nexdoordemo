import React, { useState } from 'react';
import type { RoleDefinition, UserRole } from '../../types/security.types';

interface RoleManagementProps {
  roles: RoleDefinition[];
  onCreateRole: (name: string, code: UserRole, level: number, description: string, inheritsFromRoleCode?: UserRole) => void;
}

export const RoleManagement: React.FC<RoleManagementProps> = ({ roles, onCreateRole }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [roleName, setRoleName] = useState('');
  const [roleCode, setRoleCode] = useState<UserRole>('CUSTOM');
  const [roleLevel, setRoleLevel] = useState(4);
  const [description, setDescription] = useState('');
  const [inheritsFrom, setInheritsFrom] = useState<UserRole | ''>('');

  const handleCreate = () => {
    if (!roleName) return;
    onCreateRole(roleName, roleCode, roleLevel, description, inheritsFrom || undefined);
    setShowCreateModal(false);
    setRoleName('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>👥</span> Role Hierarchy & Inheritance Management
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Predefined and custom roles with hierarchical permission inheritance chain.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs rounded-lg px-4 py-2 transition"
        >
          + Create Custom Role
        </button>
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role) => (
          <div key={role.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3 relative">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-white">{role.name}</h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Level {role.level}
              </span>
            </div>

            <p className="text-xs text-zinc-400 min-h-[36px] line-clamp-2">{role.description}</p>

            {role.inheritsFromRoleCode && (
              <div className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                ↳ Inherits from: <strong>{role.inheritsFromRoleCode}</strong>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-800/80">
              <span>Assigned Users: <strong className="text-zinc-200">{role.assignedUsersCount}</strong></span>
              <span className="font-mono text-[10px] text-zinc-400">{role.code}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Custom Role Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Create Custom Security Role</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Role Identifier Code</label>
                <select
                  value={roleCode}
                  onChange={(e) => setRoleCode(e.target.value as UserRole)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500 font-mono"
                >
                  <option value="CUSTOM">CUSTOM</option>
                  <option value="FIELD_STAFF">FIELD_STAFF</option>
                  <option value="TEAM_LEADER">TEAM_LEADER</option>
                  <option value="OPERATIONS_EXECUTIVE">OPERATIONS_EXECUTIVE</option>
                  <option value="OPERATIONS_MANAGER">OPERATIONS_MANAGER</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Role Level (1-7)</label>
                <input
                  type="number"
                  min={1}
                  max={7}
                  value={roleLevel}
                  onChange={(e) => setRoleLevel(parseInt(e.target.value) || 4)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Inherit Permissions From</label>
                <select
                  value={inheritsFrom}
                  onChange={(e) => setInheritsFrom(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="">No Base Inheritance (Standalone)</option>
                  {roles.map((r) => (
                    <option key={r.code} value={r.code}>
                      {r.name} ({r.code})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-zinc-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Describe scope of authority..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-zinc-800 text-zinc-300 text-xs font-semibold rounded-lg hover:bg-zinc-700 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                disabled={!roleName}
                className="px-4 py-2 bg-cyan-500 text-zinc-950 text-xs font-bold rounded-lg hover:bg-cyan-400 transition disabled:opacity-50"
              >
                Save Role
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
