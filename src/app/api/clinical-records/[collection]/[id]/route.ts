import { deleteClinicalRecord } from '@/lib/firestore/app-writes';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
} from '@/lib/api/route-helpers';

const VALID_COLLECTIONS = new Set([
  'consultations',
  'diagnoses',
  'treatment_notes',
  'medical_history',
  'prescriptions',
  'lab_reports',
]);

type Params = { params: Promise<{ collection: string; id: string }> };

export async function DELETE(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { collection, id } = await params;
    if (!VALID_COLLECTIONS.has(collection)) {
      throw new Error('Invalid clinical record collection');
    }
    const ok = await deleteClinicalRecord(
      collection as Parameters<typeof deleteClinicalRecord>[0],
      id,
    );
    if (!ok) throw new Error('Record not found');
    return jsonData({ ok: true });
  } catch (e) {
    return handleRouteError(e);
  }
}
