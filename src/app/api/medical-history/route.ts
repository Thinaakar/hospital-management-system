import { listMedicalHistory } from '@/lib/firestore/app-data';
import { createMedicalHistory } from '@/lib/firestore/app-writes';
import { medicalHistoryCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listMedicalHistory());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = medicalHistoryCreateSchema.parse(await request.json());
    return jsonData(await createMedicalHistory(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
