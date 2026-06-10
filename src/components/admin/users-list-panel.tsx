'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { Search, Plus, MoreHorizontal, Pencil, KeyRound, Trash2 } from 'lucide-react';
import { ActionButton, CreateButton } from '@/components/ui/action-buttons';
import { useAppActions } from '@/components/ui/app-action-provider';
import { DEMO_SUPER_ADMIN, getStoredUsers, type StoredUser } from '@/lib/auth/demo-users';
import { addUser, deleteUser, resetUserPassword, updateUser } from '@/lib/data/hms-data';
import { getStaffRoleNames } from '@/lib/auth/roles-store';
import { mockUsers } from '@/lib/mock-data';
import { cn, getRelativeTime } from '@/lib/utils';
import type { User } from '@/lib/types';

const roleColors: Record<string, string> = {
  'Super Admin': 'badge-error',
  Doctor: 'badge-gold',
  Nurse: 'badge-success',
  Attender: 'bg-blue-50 text-blue-600 badge',
  Receptionist: 'bg-blue-50 text-blue-600 badge',
  'Billing Staff': 'bg-cyan-50 text-cyan-600 badge',
  'Lab Technician': 'bg-violet-50 text-violet-600 badge',
  Pharmacist: 'bg-emerald-50 text-emerald-600 badge',
  Accountant: 'bg-cyan-50 text-cyan-600 badge',
};

export default function UsersListPanel() {
  const [search, setSearch] = useState('');
  const [createdUsers, setCreatedUsers] = useState<StoredUser[]>([]);
  const [roleOptions, setRoleOptions] = useState<string[]>([]);
  const [menuUserId, setMenuUserId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { toast, openForm, confirm } = useAppActions();

  const refresh = () => {
    setCreatedUsers(getStoredUsers());
    setRoleOptions(getStaffRoleNames());
  };

  useEffect(() => {
    refresh();
  }, []);

  useEffect(() => {
    if (!menuUserId) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuUserId(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [menuUserId]);

  const allUsers: User[] = useMemo(() => {
    const extra: User[] = createdUsers.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role as User['role'],
      lastLogin: 'Never',
      status: 'Active',
      permissions: [],
    }));
    return [...mockUsers, ...extra];
  }, [createdUsers]);

  const filtered = allUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  const roleSelectOptions = roleOptions.length ? roleOptions : getStaffRoleNames();

  const openEditUser = (stored: StoredUser) => {
    setMenuUserId(null);
    openForm({
      title: 'Edit User',
      description: 'Update name, email, or role. Password is changed separately.',
      initialValues: { name: stored.name, email: stored.email, role: stored.role },
      submitLabel: 'Save Changes',
      fields: [
        { name: 'name', label: 'Full Name', required: true },
        { name: 'email', label: 'Email (login username)', type: 'email', required: true },
        {
          name: 'role',
          label: 'Role',
          type: 'select',
          required: true,
          options: roleSelectOptions,
        },
      ],
      validate: (values) => {
        const email = values.email.trim().toLowerCase();
        if (email === DEMO_SUPER_ADMIN.email.toLowerCase()) {
          return 'This email is reserved for the demo Super Admin account';
        }
        if (getStoredUsers().some((u) => u.email.toLowerCase() === email && u.id !== stored.id)) {
          return 'A user with this email already exists';
        }
        return null;
      },
      onSubmit: (values) => {
        updateUser(stored.id, {
          name: values.name,
          email: values.email,
          role: values.role,
        });
        refresh();
        toast('User updated', 'success');
      },
    });
  };

  const openResetPassword = (stored: StoredUser) => {
    setMenuUserId(null);
    openForm({
      title: 'Reset Password',
      description: `Set a new password for ${stored.name}. Share it with them securely — no email is sent in demo mode.`,
      submitLabel: 'Update Password',
      fields: [
        { name: 'password', label: 'New Password', type: 'password', placeholder: 'Minimum 8 characters', required: true },
        { name: 'confirmPassword', label: 'Confirm Password', type: 'password', required: true },
      ],
      validate: (values) => {
        if (values.password.length < 8) return 'Password must be at least 8 characters';
        if (values.password !== values.confirmPassword) return 'Passwords do not match';
        return null;
      },
      onSubmit: (values) => {
        resetUserPassword(stored.id, values.password);
        toast(`Password updated for ${stored.email}`, 'success');
      },
    });
  };

  const openDeleteUser = (stored: StoredUser) => {
    setMenuUserId(null);
    confirm({
      title: 'Delete User',
      message: `Remove ${stored.name} (${stored.email})? They will no longer be able to log in.`,
      confirmLabel: 'Delete',
      onConfirm: () => {
        deleteUser(stored.id);
        refresh();
        toast('User deleted', 'success');
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ivory-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-premium pl-10"
          />
        </div>
        <CreateButton
          className="shrink-0"
          title="Add User"
          submitLabel="Create User"
            successMessage="User created — share email and password with staff"
            validate={(values) => {
              if (values.password.length < 8) return 'Password must be at least 8 characters';
              if (values.password !== values.confirmPassword) return 'Passwords do not match';
              const email = values.email.trim().toLowerCase();
              if (email === DEMO_SUPER_ADMIN.email.toLowerCase()) {
                return 'This email is reserved for the demo Super Admin account';
              }
              if (getStoredUsers().some((u) => u.email.toLowerCase() === email)) {
                return 'A user with this email already exists';
              }
              return null;
            }}
            onSubmit={(values) => {
              addUser({
                name: values.name,
                email: values.email,
                password: values.password,
                role: values.role,
              });
              refresh();
              toast(`Login ready: ${values.email.trim().toLowerCase()}`, 'info');
            }}
            fields={[
              { name: 'name', label: 'Full Name', placeholder: 'e.g. Dr. Priya Nair', required: true },
              { name: 'email', label: 'Email (login username)', type: 'email', placeholder: 'priya@medixa.com', required: true },
              {
                name: 'role',
                label: 'Role',
                type: 'select',
                placeholder: 'Select role',
                required: true,
                options: roleSelectOptions,
              },
              { name: 'password', label: 'Password', type: 'password', placeholder: 'Minimum 8 characters', required: true },
              { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Re-enter password', required: true },
            ]}
          >
            <Plus size={16} /> Add User
          </CreateButton>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="table-premium">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Last Login</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => {
              const stored = createdUsers.find((u) => u.id === user.id);
              const editable = Boolean(stored);

              return (
                <tr key={user.id}>
                  <td>
                    <div>
                      <p className="font-heading font-semibold text-sm text-primary">{user.name}</p>
                      <p className="text-xs text-ivory-500">{user.email}</p>
                    </div>
                  </td>
                  <td>
                    <span className={roleColors[user.role] ?? 'badge-gold'}>{user.role}</span>
                  </td>
                  <td className="text-sm text-ivory-500">{user.department ?? '—'}</td>
                  <td>
                    <span
                      className={cn(
                        'badge',
                        user.status === 'Active' ? 'badge-success' : 'bg-ivory-100 text-ivory-500',
                      )}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="text-xs text-ivory-500">{getRelativeTime(user.lastLogin)}</td>
                  <td className="relative">
                    {editable && stored ? (
                      <div ref={menuUserId === user.id ? menuRef : undefined} className="relative inline-block">
                        <ActionButton
                          onClick={() => setMenuUserId(menuUserId === user.id ? null : user.id)}
                          className="p-1.5 rounded-lg hover:bg-ivory-100 transition-colors border-0 bg-transparent"
                        >
                          <MoreHorizontal size={16} className="text-ivory-400" />
                        </ActionButton>
                        {menuUserId === user.id && (
                          <div className="absolute right-0 top-full z-20 mt-1 min-w-[160px] rounded-xl border border-ivory-200/80 bg-white py-1 shadow-lg">
                            <button
                              type="button"
                              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-primary hover:bg-ivory-50"
                              onClick={() => openEditUser(stored)}
                            >
                              <Pencil size={14} /> Edit
                            </button>
                            <button
                              type="button"
                              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-primary hover:bg-ivory-50"
                              onClick={() => openResetPassword(stored)}
                            >
                              <KeyRound size={14} /> Reset password
                            </button>
                            <button
                              type="button"
                              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
                              onClick={() => openDeleteUser(stored)}
                            >
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-ivory-400">Demo seed</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
