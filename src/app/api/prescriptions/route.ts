import { listPrescriptions } from '@/lib/firestore/app-data';
import { createPrescription } from '@/lib/firestore/app-writes';
import { prescriptionCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listPrescriptions());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = prescriptionCreateSchema.parse(await request.json());
    return jsonData(await createPrescription(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
