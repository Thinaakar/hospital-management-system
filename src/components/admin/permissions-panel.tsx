'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check, Save } from 'lucide-react';
import { useAppActions } from '@/components/ui/app-action-provider';
import {
  getAllRoles,
  updateRolePermissions,
  type StoredRoleRecord,
} from '@/lib/auth/roles-store';
import { ALL_PERMISSION_IDS, permissionsByModule } from '@/lib/auth/permissions';
import { cn } from '@/lib/utils';

export default function PermissionsPanel() {
  const searchParams = useSearchParams();
  const { toast } = useAppActions();
  const [roles, setRoles] = useState<StoredRoleRecord[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [draftPermissions, setDraftPermissions] = useState<string[]>([]);

  useEffect(() => {
    const list = getAllRoles();
    setRoles(list);
    const fromQuery = searchParams.get('role');
    const match = fromQuery ? list.find((r) => r.id === fromQuery) : list[0];
    if (match) {
      setSelectedRoleId(match.id);
      setDraftPermissions([...match.permissionIds]);
    }
  }, [searchParams]);

  const selectedRole = roles.find((r) => r.id === selectedRoleId);

  const selectRole = (role: StoredRoleRecord) => {
    setSelectedRoleId(role.id);
    setDraftPermissions([...role.permissionIds]);
  };

  const togglePermission = (id: string) => {
    setDraftPermissions((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const toggleModule = (ids: string[]) => {
    const allSelected = ids.every((id) => draftPermissions.includes(id));
    if (allSelected) {
      setDraftPermissions((prev) => prev.filter((p) => !ids.includes(p)));
    } else {
      setDraftPermissions((prev) => [...new Set([...prev, ...ids])]);
    }
  };

  const handleSave = () => {
    if (!selectedRole) return;
    try {
      updateRolePermissions(selectedRole.id, draftPermissions);
      setRoles(getAllRoles());
      toast(`Permissions saved for ${selectedRole.name}`, 'success');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Failed to save permissions', 'error');
    }
  };

  const grouped = permissionsByModule();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => selectRole(role)}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-heading font-semibold transition-all',
              selectedRoleId === role.id
                ? 'bg-gold text-primary shadow-sm'
                : 'bg-ivory-100 text-ivory-500 hover:bg-ivory-200',
            )}
          >
            {role.name}
          </button>
        ))}
      </div>

      {selectedRole && (
        <motion.div
          key={selectedRole.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-ivory-200/40 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-heading font-semibold text-primary">{selectedRole.name}</h3>
              <p className="text-xs text-ivory-500 mt-0.5">{selectedRole.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraftPermissions([...ALL_PERMISSION_IDS])}
                className="text-xs font-heading font-semibold px-3 py-1.5 rounded-lg bg-gold/10 text-gold hover:bg-gold/20"
              >
                Select all
              </button>
              <button
                type="button"
                onClick={() => setDraftPermissions([])}
                className="text-xs font-heading font-semibold px-3 py-1.5 rounded-lg bg-ivory-100 text-ivory-500 hover:bg-ivory-200"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="btn-gold text-xs py-2 px-4 flex items-center gap-2"
              >
                <Save size={14} /> Save Permissions
              </button>
            </div>
          </div>

          <div className="px-6 py-2 text-xs text-ivory-500 font-heading border-b border-ivory-100">
            {draftPermissions.length} of {ALL_PERMISSION_IDS.length} permissions selected
          </div>

          <div className="p-6 space-y-5">
            {Object.entries(grouped).map(([module, perms]) => {
              const ids = perms.map((p) => p.id);
              const allOn = ids.every((id) => draftPermissions.includes(id));
              const someOn = ids.some((id) => draftPermissions.includes(id));
              return (
                <div key={module} className="rounded-xl border border-ivory-200/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleModule(ids)}
                    className="w-full flex items-center justify-between px-4 py-3 bg-ivory-100/50 hover:bg-ivory-100 transition-colors"
                  >
                    <span className="text-sm font-heading font-semibold text-primary">{module}</span>
                    <span
                      className={cn(
                        'text-[10px] font-heading font-bold px-2 py-0.5 rounded-full',
                        allOn
                          ? 'bg-success-50 text-success-600'
                          : someOn
                            ? 'bg-gold-50 text-gold-600'
                            : 'bg-ivory-200 text-ivory-500',
                      )}
                    >
                      {allOn ? 'Full access' : someOn ? 'Partial' : 'None'}
                    </span>
                  </button>
                  <div className="divide-y divide-ivory-100">
                    {perms.map((perm) => {
                      const checked = draftPermissions.includes(perm.id);
                      return (
                        <label
                          key={perm.id}
                          className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-ivory-50/80 transition-colors"
                        >
                          <div
                            className={cn(
                              'w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors',
                              checked ? 'bg-gold border-gold text-primary' : 'border-ivory-300 bg-white',
                            )}
                          >
                            {checked && <Check size={12} strokeWidth={3} />}
                          </div>
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={checked}
                            onChange={() => togglePermission(perm.id)}
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-heading font-medium text-primary">{perm.label}</p>
                            <p className="text-[10px] text-ivory-400 font-mono">{perm.id}</p>
                          </div>
                          <span className="text-[10px] uppercase font-heading font-semibold text-ivory-400">
                            {perm.action}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
