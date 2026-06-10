import { getUserById, toPublicUser, getUserByEmail } from '@/lib/firestore/app-data';
import { deleteUser, updateUser } from '@/lib/firestore/app-writes';
import { hashPassword } from '@/lib/auth/password-server';
import { userUpdateSchema } from '@/lib/validation/entities';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
  requireSuperAdmin,
} from '@/lib/api/route-helpers';
import { DEMO_SUPER_ADMIN } from '@/lib/data/db-types';

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const user = await getUserById(id);
    if (!user) throw new Error('User not found');
    return jsonData(toPublicUser(user));
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const { id } = await params;
    const body = userUpdateSchema.parse(await request.json());
    const { password, ...patch } = body;
    const updatePatch: Record<string, unknown> = { ...patch };
    if (password) updatePatch.passwordHash = hashPassword(password);
    if (patch.email) {
      const email = patch.email.trim().toLowerCase();
      if (email === DEMO_SUPER_ADMIN.email.toLowerCase()) {
        throw new Error('This email is reserved for the demo Super Admin account.');
      }
      const dup = await getUserByEmail(email);
      if (dup && dup.id !== id) throw new Error('A user with this email already exists.');
      updatePatch.email = email;
    }
    const updated = await updateUser(id, updatePatch);
    if (!updated) throw new Error('User not found');
    return jsonData(toPublicUser(updated));
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const { id } = await params;
    const ok = await deleteUser(id);
    if (!ok) throw new Error('User not found');
    return jsonData({ ok: true });
  } catch (e) {
    return handleRouteError(e);
  }
}
