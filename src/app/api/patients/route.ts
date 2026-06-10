import { listPatients } from '@/lib/firestore/app-data';
import { createPatient } from '@/lib/firestore/app-writes';
import { patientCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listPatients());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = patientCreateSchema.parse(await request.json());
    const patient = await createPatient(body);
    return jsonData(patient, 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
