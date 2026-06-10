import { getAppState } from '@/lib/firestore/app-data';
import { updateSettings } from '@/lib/firestore/app-writes';
import { settingsUpdateSchema } from '@/lib/validation/entities';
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
    return jsonData(state.settings);
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function PATCH(request: Request) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const body = settingsUpdateSchema.parse(await request.json());
    return jsonData(await updateSettings(body));
  } catch (e) {
    return handleRouteError(e);
  }
}
