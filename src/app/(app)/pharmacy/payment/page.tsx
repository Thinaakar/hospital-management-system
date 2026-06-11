import { Suspense } from 'react';
import PharmacyPaymentPage from '../sales/page';

export default function PharmacyPaymentRoute() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-ivory-400">Loading payments…</div>}>
      <PharmacyPaymentPage />
    </Suspense>
  );
}
