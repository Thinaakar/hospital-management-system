'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { CreateButton } from '@/components/ui/action-buttons';
import { useAppActions } from '@/components/ui/app-action-provider';
import {
  createRole,
  deleteRole,
  getAllRoles,
  type StoredRoleRecord,
} from '@/lib/auth/roles-store';
import { ALL_PERMISSION_IDS } from '@/lib/auth/permissions';
import { cn, formatDate } from '@/lib/utils';

export default function RolesPanel() {
  const { toast } = useAppActions();
  const [roles, setRoles] = useState<StoredRoleRecord[]>([]);

  const refresh = useCallback(() => setRoles(getAllRoles()), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleDeleteRole = (role: StoredRoleRecord) => {
    try {
      deleteRole(role.id);
      refresh();
      toast(`Role "${role.name}" deleted`, 'success');
    } catch (e) {
      toast(e instanceof Error ? e.message : 'Cannot delete role', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <CreateButton
          title="Create Role"
          description="Add a new role — assign permissions on the Permissions page"
          submitLabel="Create Role"
          successMessage="Role created — go to Permissions to assign access"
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
            {
              name: 'description',
              label: 'Description',
              type: 'textarea',
              placeholder: 'What this role is responsible for',
              required: true,
            },
          ]}
        >
          <Plus size={16} /> Create Role
        </CreateButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {roles.map((role, i) => {
          const permCount = role.permissionIds.length;
          const total = ALL_PERMISSION_IDS.length;
          return (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card-hover p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center',
                    role.name === 'Super Admin' ? 'bg-error-50' : 'bg-gold/10',
                  )}
                >
                  <Shield
                    size={18}
                    className={role.name === 'Super Admin' ? 'text-error' : 'text-gold'}
                  />
                </div>
                {!role.isSystem && (
                  <button
                    type="button"
                    onClick={() => handleDeleteRole(role)}
                    className="p-2 rounded-lg hover:bg-error/10 text-ivory-400 hover:text-error transition-colors"
                    title="Delete role"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>

              <h4 className="font-heading font-bold text-primary">
                {role.name}
                {role.isSystem && (
                  <span className="ml-2 text-[10px] font-heading font-semibold text-ivory-400 uppercase">
                    System
                  </span>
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
                <span className="text-xs text-ivory-500 font-heading">
                  {role.usersCount} users · {formatDate(role.createdAt)}
                </span>
                <Link
                  href={`/admin/permissions?role=${encodeURIComponent(role.id)}`}
                  className="text-xs font-heading font-bold text-gold hover:text-gold-600"
                >
                  Manage permissions →
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
