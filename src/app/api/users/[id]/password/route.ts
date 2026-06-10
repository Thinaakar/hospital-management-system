import { getUserById, toPublicUser } from '@/lib/firestore/app-data';
import { updateUser } from '@/lib/firestore/app-writes';
import { hashPassword } from '@/lib/auth/password-server';
import { passwordUpdateSchema } from '@/lib/validation/entities';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireSuperAdmin,
} from '@/lib/api/route-helpers';

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const { id } = await params;
    const body = passwordUpdateSchema.parse(await request.json());
    const user = await getUserById(id);
    if (!user) throw new Error('User not found');
    const updated = await updateUser(id, { passwordHash: hashPassword(body.password) });
    if (!updated) throw new Error('User not found');
    return jsonData(toPublicUser(updated));
  } catch (e) {
    return handleRouteError(e);
  }
}
