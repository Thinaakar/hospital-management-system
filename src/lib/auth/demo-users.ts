/** Demo-only auth stored in localStorage (replace with Firebase/API in production). */

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  department?: string;
  createdAt: string;
}

export const DEMO_SUPER_ADMIN = {
  email: 'admin@medixa.com',
  password: 'Admin@123',
  name: 'Admin',
  role: 'Super Admin' as const,
};

const STORAGE_KEY = 'medixa-demo-users';
const SESSION_KEY = 'medixa-session';

export function getStoredUsers(): StoredUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

export function addStoredUser(input: {
  name: string;
  email: string;
  password: string;
  role: string;
}): StoredUser {
  const users = getStoredUsers();
  const normalizedEmail = input.email.trim().toLowerCase();

  if (normalizedEmail === DEMO_SUPER_ADMIN.email.toLowerCase()) {
    throw new Error('This email is reserved for the demo Super Admin account.');
  }
  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('A user with this email already exists.');
  }

  const user: StoredUser = {
    id: `U${Date.now()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    password: input.password,
    role: input.role,
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...users, user]));
  return user;
}

export function findStoredUserById(id: string): StoredUser | undefined {
  return getStoredUsers().find((u) => u.id === id);
}

export function updateStoredUser(
  id: string,
  patch: Partial<Pick<StoredUser, 'name' | 'email' | 'role' | 'password'>>,
): StoredUser {
  const users = getStoredUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) throw new Error('User not found');

  const email = patch.email?.trim().toLowerCase();
  if (email && email !== users[index].email) {
    if (email === DEMO_SUPER_ADMIN.email.toLowerCase()) {
      throw new Error('This email is reserved for the demo Super Admin account.');
    }
    if (users.some((u) => u.email.toLowerCase() === email && u.id !== id)) {
      throw new Error('A user with this email already exists.');
    }
  }

  const updated: StoredUser = {
    ...users[index],
    ...patch,
    ...(email ? { email } : {}),
    ...(patch.name ? { name: patch.name.trim() } : {}),
  };

  users[index] = updated;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  return updated;
}

export function deleteStoredUser(id: string): void {
  const users = getStoredUsers().filter((u) => u.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function resetStoredUserPassword(id: string, password: string): StoredUser {
  if (password.length < 8) throw new Error('Password must be at least 8 characters');
  return updateStoredUser(id, { password });
}

export function validateLogin(
  email: string,
  password: string,
): { ok: true; user: { name: string; email: string; role: string } } | { ok: false } {
  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === DEMO_SUPER_ADMIN.email.toLowerCase() &&
    password === DEMO_SUPER_ADMIN.password
  ) {
    return {
      ok: true,
      user: {
        name: DEMO_SUPER_ADMIN.name,
        email: DEMO_SUPER_ADMIN.email,
        role: DEMO_SUPER_ADMIN.role,
      },
    };
  }

  const match = getStoredUsers().find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === password,
  );

  if (match) {
    return { ok: true, user: { name: match.name, email: match.email, role: match.role } };
  }

  return { ok: false };
}

export function saveSession(user: { name: string; email: string; role: string }) {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function getSession(): { name: string; email: string; role: string } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as { name: string; email: string; role: string }) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === 'undefined') return;
  sessionStorage.removeItem(SESSION_KEY);
}
