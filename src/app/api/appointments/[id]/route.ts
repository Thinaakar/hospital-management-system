import { getAppointment } from '@/lib/firestore/app-data';
import { updateAppointment } from '@/lib/firestore/app-writes';
import { appointmentStatusSchema } from '@/lib/validation/entities';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
} from '@/lib/api/route-helpers';

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const appointment = await getAppointment(id);
    if (!appointment) throw new Error('Appointment not found');
    return jsonData(appointment);
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const body = appointmentStatusSchema.parse(await request.json());
    const updated = await updateAppointment(id, { status: body.status });
    if (!updated) throw new Error('Appointment not found');
    return jsonData(updated);
  } catch (e) {
    return handleRouteError(e);
  }
}
