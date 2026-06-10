'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Plus, ChevronRight, X, Check, Trash2, Save } from 'lucide-react';
import { CreateButton } from '@/components/ui/action-buttons';
import { useAppActions } from '@/components/ui/app-action-provider';
import {
  createRole,
  deleteRole,
  getAllRoles,
  updateRolePermissions,
  type StoredRoleRecord,
} from '@/lib/auth/roles-store';
import { ALL_PERMISSION_IDS, permissionsByModule } from '@/lib/auth/permissions';
import { cn, formatDate } from '@/lib/utils';

interface RolesPermissionsPanelProps {
  showHeader?: boolean;
}

export default function RolesPermissionsPanel({ showHeader = true }: RolesPermissionsPanelProps) {
  const { toast } = useAppActions();
  const [roles, setRoles] = useState<StoredRoleRecord[]>([]);
  const [editingRole, setEditingRole] = useState<StoredRoleRecord | null>(null);
  const [draftPermissions, setDraftPermissions] = useState<string[]>([]);

  const refresh = useCallback(() => setRoles(getAllRoles()), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const openEditor = (role: StoredRoleRecord) => {
    setEditingRole(role);
    setDraftPermissions([...role.permissionIds]);
  };

  const closeEditor = () => {
    setEditingRole(null);
    setDraftPermissions([]);
  };

  const togglePermission = (id: string) => {
    setDraftPermissions((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const toggleModule = (module: string, ids: string[]) => {
    const allSelected = ids.every((id) => draftPermissions.includes(id));
    if (allSelected) {
      setDraftPermissions((prev) => prev.filter((p) => !ids.includes(p)));
    } else {
      setDraftPermissions((prev) => [...new Set([...prev, ...ids])]);
    }
  };

  const handleSavePermissions = () => {
    if (!editingRole) return;
    try {
      updateRolePermissions(editingRole.id, draftPermissions);
      refresh();
      toast(`Permissions updated for ${editingRole.name}`, 'success');
      closeEditor();
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Failed to save permissions', 'error');
    }
  };

  const handleDeleteRole = (role: StoredRoleRecord) => {
    try {
      deleteRole(role.id);
      refresh();
      toast(`Role "${role.name}" deleted`, 'success');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Cannot delete role', 'error');
    }
  };

  const grouped = permissionsByModule();

  return (
    <div className="space-y-6">
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-2xl font-display font-bold text-primary tracking-tight">Roles & Permissions</h1>
            <p className="text-sm text-ivory-500 font-heading mt-1">
              Create roles and control who can access each hospital module
            </p>
          </div>
          <CreateButton
            title="Create Role"
            description="Add a new role — you can assign permissions after creating"
            submitLabel="Create Role"
            successMessage="Role created — click the card to set permissions"
            validate={(values) => {
              if (getAllRoles().some((r) => r.name.toLowerCase() === values.name.trim().toLowerCase())) {
                return 'A role with this name already exists';
              }
              return null;
            }}
            onSubmit={(values) => {
              createRole({ name: values.name, description: values.description });
              refresh();
            }}
            fields={[
              { name: 'name', label: 'Role Name', placeholder: 'e.g. Ward Manager', required: true },
              { name: 'description', label: 'Description', type: 'textarea', placeholder: 'What this role is responsible for', required: true },
            ]}
          >
            <Plus size={16} /> Create Role
          </CreateButton>
        </motion.div>
      )}

      {!showHeader && (
        <div className="flex justify-end">
          <CreateButton
            title="Create Role"
            description="Add a new role — you can assign permissions after creating"
            submitLabel="Create Role"
            successMessage="Role created — click the card to set permissions"
            validate={(values) => {
              if (getAllRoles().some((r) => r.name.toLowerCase() === values.name.trim().toLowerCase())) {
                return 'A role with this name already exists';
              }
              return null;
            }}
            onSubmit={(values) => {
              createRole({ name: values.name, description: values.description });
              refresh();
            }}
            fields={[
              { name: 'name', label: 'Role Name', placeholder: 'e.g. Ward Manager', required: true },
              { name: 'description', label: 'Description', type: 'textarea', placeholder: 'What this role is responsible for', required: true },
            ]}
          >
            <Plus size={16} /> Create Role
          </CreateButton>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {roles.map((role, i) => {
          const permCount = role.permissionIds.length;
          const total = ALL_PERMISSION_IDS.length;
          return (
            <motion.button
              type="button"
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => openEditor(role)}
              className="glass-card-hover p-5 text-left group w-full"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={cn(
                  'w-10 h-10 rounded-xl flex items-center justify-center',
                  role.name === 'Super Admin' ? 'bg-error-50' : 'bg-gold/10',
                )}>
                  <Shield size={18} className={role.name === 'Super Admin' ? 'text-error' : 'text-gold'} />
                </div>
                <ChevronRight size={16} className="text-ivory-400 group-hover:text-gold transition-colors" />
              </div>
              <h4 className="font-heading font-bold text-primary group-hover:text-gold transition-colors">
                {role.name}
                {role.isSystem && (
                  <span className="ml-2 text-[10px] font-heading font-semibold text-ivory-400 uppercase">System</span>
                )}
              </h4>
              <p className="text-xs text-ivory-500 mt-1 line-clamp-2">{role.description}</p>

              <div className="mt-4 pt-3 border-t border-ivory-200/40">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-heading font-semibold text-ivory-400 uppercase tracking-wider">
                    Permissions
                  </p>
                  <span className="text-[10px] font-heading font-bold text-gold">
                    {permCount}/{total}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-ivory-100 overflow-hidden">
                  <div
                    className="h-full bg-gold rounded-full transition-all"
                    style={{ width: `${total ? (permCount / total) * 100 : 0}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-ivory-200/40">
                <span className="text-xs text-ivory-500 font-heading">{role.usersCount} users assigned</span>
                <span className="text-[10px] text-ivory-400">Click to edit permissions</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Permission editor modal */}
      <AnimatePresence>
        {editingRole && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[90]"
              onClick={closeEditor}
            />
            <div className="fixed inset-0 z-[91] flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                className="pointer-events-auto w-full sm:max-w-2xl sm:mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="glass-premium rounded-t-2xl sm:rounded-2xl shadow-glass-xl flex flex-col max-h-[92vh] sm:max-h-[min(90vh,720px)]">
                  <div className="shrink-0 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-ivory-200/40">
                    <div>
                      <h3 className="font-display font-bold text-primary text-lg">{editingRole.name}</h3>
                      <p className="text-xs text-ivory-500 font-heading mt-0.5">{editingRole.description}</p>
                    </div>
                    <button type="button" onClick={closeEditor} className="p-2 rounded-xl hover:bg-ivory-100">
                      <X size={18} className="text-ivory-500" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-4 space-y-5 min-h-0">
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
                      <span className="text-xs text-ivory-500 font-heading self-center ml-auto">
                        {draftPermissions.length} of {ALL_PERMISSION_IDS.length} selected
                      </span>
                    </div>

                    {Object.entries(grouped).map(([module, perms]) => {
                      const ids = perms.map((p) => p.id);
                      const allOn = ids.every((id) => draftPermissions.includes(id));
                      const someOn = ids.some((id) => draftPermissions.includes(id));
                      return (
                        <div key={module} className="rounded-xl border border-ivory-200/60 overflow-hidden">
                          <button
                            type="button"
                            onClick={() => toggleModule(module, ids)}
                            className="w-full flex items-center justify-between px-4 py-3 bg-ivory-100/50 hover:bg-ivory-100 transition-colors"
                          >
                            <span className="text-sm font-heading font-semibold text-primary">{module}</span>
                            <span className={cn(
                              'text-[10px] font-heading font-bold px-2 py-0.5 rounded-full',
                              allOn ? 'bg-success-50 text-success-600' : someOn ? 'bg-gold-50 text-gold-600' : 'bg-ivory-200 text-ivory-500',
                            )}>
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
                                  <div className={cn(
                                    'w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors',
                                    checked ? 'bg-gold border-gold text-primary' : 'border-ivory-300 bg-white',
                                  )}>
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

                  <div className="shrink-0 border-t border-ivory-200/40 bg-white/90 backdrop-blur-sm px-5 sm:px-6 py-4 flex flex-wrap gap-3">
                    {!editingRole.isSystem && (
                      <button
                        type="button"
                        onClick={() => {
                          handleDeleteRole(editingRole);
                          closeEditor();
                        }}
                        className="btn-ghost text-sm py-3 text-error hover:bg-error/10 flex items-center gap-2"
                      >
                        <Trash2 size={14} /> Delete Role
                      </button>
                    )}
                    <div className="flex-1" />
                    <button type="button" onClick={closeEditor} className="btn-ghost text-sm py-3 px-6">
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSavePermissions}
                      className="btn-gold text-sm py-3 px-6 flex items-center gap-2"
                    >
                      <Save size={14} /> Save Permissions
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
