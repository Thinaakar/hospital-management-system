import { getInvoice, getInvoiceDisplayStatus } from '@/lib/firestore/app-data';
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
    const invoice = await getInvoice(id);
    if (!invoice) throw new Error('Invoice not found');
    const status = await getInvoiceDisplayStatus(invoice);
    return jsonData({ ...invoice, status });
  } catch (e) {
    return handleRouteError(e);
  }
}
