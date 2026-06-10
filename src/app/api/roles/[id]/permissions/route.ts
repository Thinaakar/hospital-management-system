import { updateRolePermissions } from '@/lib/firestore/app-writes';
import { rolePermissionsSchema } from '@/lib/validation/entities';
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
    const body = rolePermissionsSchema.parse(await request.json());
    const updated = await updateRolePermissions(id, body.permissionIds);
    if (!updated) throw new Error('Role not found');
    return jsonData(updated);
  } catch (e) {
    return handleRouteError(e);
  }
}
