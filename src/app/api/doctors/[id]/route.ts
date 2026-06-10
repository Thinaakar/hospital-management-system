import { getDoctor } from '@/lib/firestore/app-data';
import { updateDoctor } from '@/lib/firestore/app-writes';
import { doctorUpdateSchema } from '@/lib/validation/entities';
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
    const doctor = await getDoctor(id);
    if (!doctor) throw new Error('Doctor not found');
    return jsonData(doctor);
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const body = doctorUpdateSchema.parse(await request.json());
    const updated = await updateDoctor(id, body);
    if (!updated) throw new Error('Doctor not found');
    return jsonData(updated);
  } catch (e) {
    return handleRouteError(e);
  }
}
