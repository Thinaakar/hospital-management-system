import { loadClinicalEncounter } from '@/lib/firestore/app-data';
import { saveClinicalEncounter } from '@/lib/firestore/app-writes';
import { clinicalEncounterSchema } from '@/lib/validation/entities';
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
    return jsonData(await loadClinicalEncounter(id));
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function PATCH(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const body = clinicalEncounterSchema.parse(await request.json());
    await saveClinicalEncounter(id, {
      chiefComplaint: body.chiefComplaint,
      consultationNotes: body.consultationNotes ?? '',
      treatmentContent: body.treatmentContent ?? '',
      labTests: body.labTests ?? [],
      labPriority: body.labPriority ?? 'Routine',
      labNotes: body.labNotes ?? '',
      customLabTest: body.customLabTest ?? '',
    });
    return jsonData(await loadClinicalEncounter(id));
  } catch (e) {
    return handleRouteError(e);
  }
}
