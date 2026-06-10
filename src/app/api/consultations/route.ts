import { listConsultations } from '@/lib/firestore/app-data';
import { createConsultation } from '@/lib/firestore/app-writes';
import { consultationCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listConsultations());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = consultationCreateSchema.parse(await request.json());
    return jsonData(await createConsultation(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
