import { listUsers, toPublicUser, getUserByEmail } from '@/lib/firestore/app-data';
import { createUser, nextUserId } from '@/lib/firestore/app-writes';
import { hashPassword } from '@/lib/auth/password-server';
import { userCreateSchema } from '@/lib/validation/entities';
import { ensureSeeded } from '@/lib/firestore/seed';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
  requireSuperAdmin,
} from '@/lib/api/route-helpers';
import type { DbUser } from '@/lib/data/db-types';
import { DEMO_SUPER_ADMIN } from '@/lib/data/db-types';

export async function GET(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    await ensureSeeded();
    const users = await listUsers();
    return jsonData(users.map(toPublicUser));
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const body = userCreateSchema.parse(await request.json());
    const normalizedEmail = body.email.trim().toLowerCase();
    if (normalizedEmail === DEMO_SUPER_ADMIN.email.toLowerCase()) {
      throw new Error('This email is reserved for the demo Super Admin account.');
    }
    const existing = await getUserByEmail(normalizedEmail);
    if (existing) throw new Error('A user with this email already exists.');

    const id = body.id ?? (await nextUserId());
    const user: DbUser = {
      id,
      name: body.name.trim(),
      email: normalizedEmail,
      passwordHash: hashPassword(body.password),
      role: body.role,
      department: body.department,
      status: body.status ?? 'Active',
      createdAt: new Date().toISOString(),
    };
    const created = await createUser(user);
    return jsonData(toPublicUser(created), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
