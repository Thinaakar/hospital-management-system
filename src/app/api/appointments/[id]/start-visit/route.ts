import { startVisitFromAppointment } from '@/lib/firestore/app-writes';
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
    const consultation = await startVisitFromAppointment(id);
    if (!consultation) throw new Error('Cannot start visit for this appointment');
    return jsonData(consultation);
  } catch (e) {
    return handleRouteError(e);
  }
}
