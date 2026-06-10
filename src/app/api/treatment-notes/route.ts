import { listTreatmentNotes } from '@/lib/firestore/app-data';
import { createTreatmentNote } from '@/lib/firestore/app-writes';
import { treatmentNoteCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listTreatmentNotes());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = treatmentNoteCreateSchema.parse(await request.json());
    return jsonData(await createTreatmentNote(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
