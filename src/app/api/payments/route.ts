import { listPayments } from '@/lib/firestore/app-data';
import { createPayment } from '@/lib/firestore/app-writes';
import { paymentCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listPayments());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = paymentCreateSchema.parse(await request.json());
    return jsonData(await createPayment(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
