import { listDiagnoses } from '@/lib/firestore/app-data';
import { createDiagnosis } from '@/lib/firestore/app-writes';
import { diagnosisCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listDiagnoses());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = diagnosisCreateSchema.parse(await request.json());
    return jsonData(await createDiagnosis(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
