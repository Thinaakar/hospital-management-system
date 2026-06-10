import { getPatientTimeline } from '@/lib/firestore/app-data';
import { ensureSeeded } from '@/lib/firestore/seed';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
} from '@/lib/api/route-helpers';

export async function GET(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    await ensureSeeded();
    const patientName = new URL(request.url).searchParams.get('patientName') ?? undefined;
    return jsonData(await getPatientTimeline(patientName));
  } catch (e) {
    return handleRouteError(e);
  }
}
