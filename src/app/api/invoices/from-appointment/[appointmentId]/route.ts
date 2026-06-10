import { createInvoiceFromAppointment } from '@/lib/firestore/app-writes';
import {
  ensureDb,
  handleRouteError,
  jsonData,
  requireAuth,
} from '@/lib/api/route-helpers';

type Params = { params: Promise<{ appointmentId: string }> };

export async function POST(request: Request, { params }: Params) {
  try {
    await ensureDb();
    requireAuth(request);
    const { appointmentId } = await params;
    const invoice = await createInvoiceFromAppointment(appointmentId);
    if (!invoice) throw new Error('Appointment not found');
    return jsonData(invoice, 201);
  } catch (e) {
    return handleRouteError(e);
  }
}
