import { dispensePrescription } from '@/lib/firestore/app-writes';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
} from '@/lib/api/route-helpers';

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { id } = await params;
    const sale = await dispensePrescription(id);
    if (!sale) throw new Error('Prescription not found or already dispensed');
    return jsonData(sale);
  } catch (e) {
    return handleRouteError(e);
  }
}
