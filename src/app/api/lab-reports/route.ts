import { listLabReports } from '@/lib/firestore/app-data';
import { createLabReport } from '@/lib/firestore/app-writes';
import { labReportCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listLabReports());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = labReportCreateSchema.parse(await request.json());
    return jsonData(await createLabReport(body), 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
