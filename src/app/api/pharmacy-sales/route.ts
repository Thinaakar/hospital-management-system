import { listPharmacySales } from '@/lib/firestore/app-data';
import { createPharmacySale } from '@/lib/firestore/app-writes';
import { pharmacySaleCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listPharmacySales());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = pharmacySaleCreateSchema.parse(await request.json());
    return jsonData(await createPharmacySale(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
