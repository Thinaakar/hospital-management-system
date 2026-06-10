import { listAppointments } from '@/lib/firestore/app-data';
import { createAppointment } from '@/lib/firestore/app-writes';
import { appointmentCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listAppointments());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = appointmentCreateSchema.parse(await request.json());
    const appointment = await createAppointment(body);
    return jsonData(appointment, 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
