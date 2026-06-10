import { ensureSeeded, forceReseed } from '@/lib/firestore/seed';
import { ensureDb, handleRouteError, jsonData, requireSuperAdmin } from '@/lib/api/route-helpers';

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireSuperAdmin(request);
    const force = new URL(request.url).searchParams.get('force') === 'true';
    return jsonData(force ? await forceReseed() : await ensureSeeded());
  } catch (e) {
    return handleRouteError(e);
  }
}
