import { completeVisit } from '@/lib/firestore/app-writes';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
} from '@/lib/api/route-helpers';

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const appointment = await completeVisit(id);
    if (!appointment) throw new Error('Appointment not found or not In Progress');
    return jsonData(appointment);
  } catch (e) {
    return handleRouteError(e);
  }
}
