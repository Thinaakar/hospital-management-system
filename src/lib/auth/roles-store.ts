import { mockRoles } from '@/lib/mock-data';
import type { Role } from '@/lib/types';
import { ALL_PERMISSION_IDS, DEFAULT_ROLE_PERMISSIONS } from '@/lib/auth/permissions';

export interface StoredRoleRecord {
  id: string;
  name: string;
  description: string;
  permissionIds: string[];
  isSystem: boolean;
  usersCount: number;
  createdAt: string;
}

const STORAGE_KEY = 'medixa-roles-store';
const PERMISSIONS_VERSION_KEY = 'medixa-roles-permissions-version';
/** Bump when DEFAULT_ROLE_PERMISSIONS change for built-in roles. */
const CURRENT_PERMISSIONS_VERSION = 3;

type RolesStore = {
  roles: StoredRoleRecord[];
};

function seedFromMock(): StoredRoleRecord[] {
  return mockRoles.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    permissionIds: DEFAULT_ROLE_PERMISSIONS[r.name] ?? [],
    isSystem: true,
    usersCount: r.usersCount,
    createdAt: r.createdAt,
  }));
}

function mergeMissingSystemRoles(existing: StoredRoleRecord[]): StoredRoleRecord[] {
  const seeded = seedFromMock();
  const names = new Set(existing.map((r) => r.name.toLowerCase()));
  const missing = seeded.filter((r) => !names.has(r.name.toLowerCase()));
  if (!missing.length) return existing;
  const merged = [...existing, ...missing];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ roles: merged }));
  }
  return merged;
}

function migrateSystemRolePermissions(roles: StoredRoleRecord[]): StoredRoleRecord[] {
  if (typeof window === 'undefined') return roles;
  const storedVersion = localStorage.getItem(PERMISSIONS_VERSION_KEY);
  if (storedVersion === String(CURRENT_PERMISSIONS_VERSION)) return roles;

  const updated = roles.map((role) => {
    if (!role.isSystem) return role;
    const defaults = DEFAULT_ROLE_PERMISSIONS[role.name];
    if (!defaults) return role;
    return { ...role, permissionIds: [...defaults] };
  });

  localStorage.setItem(PERMISSIONS_VERSION_KEY, String(CURRENT_PERMISSIONS_VERSION));
  return updated;
}

function readStore(): RolesStore {
  if (typeof window === 'undefined') return { roles: seedFromMock() };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = { roles: seedFromMock() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as RolesStore;
    if (!parsed.roles?.length) return { roles: seedFromMock() };
    const merged = mergeMissingSystemRoles(parsed.roles);
    const migrated = migrateSystemRolePermissions(merged);
    if (migrated !== merged) {
      writeStore({ roles: migrated });
    }
    return { roles: migrated };
  } catch {
    return { roles: seedFromMock() };
  }
}

function writeStore(store: RolesStore) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function getAllRoles(): StoredRoleRecord[] {
  return readStore().roles;
}

export function getRoleById(id: string): StoredRoleRecord | undefined {
  return getAllRoles().find((r) => r.id === id);
}

export function getRoleByName(name: string): StoredRoleRecord | undefined {
  return getAllRoles().find((r) => r.name.toLowerCase() === name.trim().toLowerCase());
}

export function getRoleNames(): string[] {
  return getAllRoles().map((r) => r.name);
}

/** Roles shown when creating staff logins (hides legacy aliases and Super Admin). */
export function getStaffRoleNames(): string[] {
  const names = getRoleNames();
  const hasAttender = names.includes('Attender');
  const hasBilling = names.includes('Billing Staff');
  return names.filter((name) => {
    if (name === 'Super Admin' || name === 'Admin') return false;
    if (hasAttender && name === 'Receptionist') return false;
    if (hasBilling && name === 'Accountant') return false;
    return true;
  });
}

export function createRole(input: { name: string; description: string; permissionIds?: string[] }): StoredRoleRecord {
  const store = readStore();
  const name = input.name.trim();

  if (!name) throw new Error('Role name is required');
  if (store.roles.some((r) => r.name.toLowerCase() === name.toLowerCase())) {
    throw new Error('A role with this name already exists');
  }

  const role: StoredRoleRecord = {
    id: `R${Date.now()}`,
    name,
    description: input.description.trim(),
    permissionIds: input.permissionIds ?? [],
    isSystem: false,
    usersCount: 0,
    createdAt: new Date().toISOString(),
  };

  store.roles.push(role);
  writeStore(store);
  return role;
}

export function updateRolePermissions(roleId: string, permissionIds: string[]): StoredRoleRecord {
  const store = readStore();
  const index = store.roles.findIndex((r) => r.id === roleId);
  if (index === -1) throw new Error('Role not found');

  const valid = permissionIds.filter((id) => ALL_PERMISSION_IDS.includes(id));
  store.roles[index] = { ...store.roles[index], permissionIds: valid };
  writeStore(store);
  return store.roles[index];
}

export function deleteRole(roleId: string): void {
  const store = readStore();
  const role = store.roles.find((r) => r.id === roleId);
  if (!role) throw new Error('Role not found');
  if (role.isSystem) throw new Error('System roles cannot be deleted');

  store.roles = store.roles.filter((r) => r.id !== roleId);
  writeStore(store);
}

export function toDisplayRole(record: StoredRoleRecord): Role {
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    permissions: record.permissionIds.map((id) => {
      const [module, action] = id.split('.');
      return {
        id,
        module,
        action: action as 'create' | 'read' | 'update' | 'delete',
        description: id,
      };
    }),
    usersCount: record.usersCount,
    createdAt: record.createdAt,
  };
}

export function getPermissionsForRoleName(roleName: string): string[] {
  const defaults = DEFAULT_ROLE_PERMISSIONS[roleName] ?? [];
  if (roleName === 'Super Admin') {
    return ALL_PERMISSION_IDS;
  }
  const role = getRoleByName(roleName);
  if (!role) return defaults;
  if (role.permissionIds.length) return role.permissionIds;
  return defaults;
}
