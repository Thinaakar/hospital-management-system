import { getRoleById } from '@/lib/firestore/app-data';
import { deleteRole } from '@/lib/firestore/app-writes';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
  requireSuperAdmin,
} from '@/lib/api/route-helpers';

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const role = await getRoleById(id);
    if (!role) throw new Error('Role not found');
    return jsonData(role);
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function DELETE(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const { id } = await params;
    const ok = await deleteRole(id);
    if (!ok) throw new Error('Role not found or is a system role');
    return jsonData({ ok: true });
  } catch (e) {
    return handleRouteError(e);
  }
}
