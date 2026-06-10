import { getAppState, getRoleById } from '@/lib/firestore/app-data';
import { createRole, deleteRole, updateRolePermissions } from '@/lib/firestore/app-writes';
import { roleCreateSchema, rolePermissionsSchema } from '@/lib/validation/entities';
import { ensureSeeded } from '@/lib/firestore/seed';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
  requireSuperAdmin,
} from '@/lib/api/route-helpers';

export async function GET(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    await ensureSeeded();
    const state = await getAppState();
    return jsonData(state.roles);
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const body = roleCreateSchema.parse(await request.json());
    return jsonData(await createRole(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
