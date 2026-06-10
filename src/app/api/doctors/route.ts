import { listDoctors } from '@/lib/firestore/app-data';
import { createDoctor } from '@/lib/firestore/app-writes';
import { doctorCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listDoctors());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = doctorCreateSchema.parse(await request.json());
    const doctor = await createDoctor(body);
    return jsonData(doctor, 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
