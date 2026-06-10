import { listInvoices } from '@/lib/firestore/app-data';
import { createInvoice } from '@/lib/firestore/app-writes';
import { invoiceCreateSchema } from '@/lib/validation/entities';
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
    return jsonData(await listInvoices());
  } catch (e) {
    return handleRouteError(e);
  }
}

export async function POST(request: Request) {
  try {
    await ensureDb();
    requireAuth(request);
    const body = invoiceCreateSchema.parse(await request.json());
    const invoice = await createInvoice({
      ...body,
      amount: body.amount ?? 0,
    });
    return jsonData(invoice, 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
