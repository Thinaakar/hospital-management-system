import { getPatient } from '@/lib/firestore/app-data';
import { updatePatient } from '@/lib/firestore/app-writes';
import { patientUpdateSchema } from '@/lib/validation/entities';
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
    const patient = await getPatient(id);
    if (!patient) throw new Error('Patient not found');
    return jsonData(patient);
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const body = patientUpdateSchema.parse(await request.json());
    const updated = await updatePatient(id, body);
    if (!updated) throw new Error('Patient not found');
    return jsonData(updated);
  } catch (e) {
    return handleRouteError(e);
  }
}
