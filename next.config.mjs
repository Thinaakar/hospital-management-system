/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  serverExternalPackages: ['firebase-admin'],
  async redirects() {
    return [
      // ── Clinical (merged Clinic + EMR) ──
      { source: '/clinical', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/consultation', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/diagnosis', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/treatment-notes', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/lab-reports', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/laboratory', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/radiology', destination: '/clinical/encounter', permanent: true },
      { source: '/clinical/ot', destination: '/dashboard', permanent: true },
      { source: '/clinical/blood-bank', destination: '/dashboard', permanent: true },
      { source: '/clinical/pharmacy', destination: '/pharmacy/inventory', permanent: true },
      { source: '/clinic/consultation', destination: '/clinical/encounter', permanent: true },
      { source: '/clinic/diagnosis', destination: '/clinical/encounter', permanent: true },
      { source: '/clinic/treatment-notes', destination: '/clinical/encounter', permanent: true },
      { source: '/clinic', destination: '/clinical/encounter', permanent: true },
      { source: '/emr/history', destination: '/clinical/timeline', permanent: true },
      { source: '/emr/prescriptions', destination: '/clinical/prescriptions', permanent: true },
      { source: '/emr/lab-reports', destination: '/clinical/encounter', permanent: true },
      { source: '/emr/diagnoses', destination: '/clinical/encounter', permanent: true },
      { source: '/emr/clinical-notes', destination: '/clinical/encounter', permanent: true },
      { source: '/emr', destination: '/clinical/timeline', permanent: true },
      { source: '/diagnostics/laboratory', destination: '/clinical/encounter', permanent: true },

      // ── Appointments (schedules moved here) ──
      { source: '/doctors/schedules', destination: '/appointments/schedules', permanent: true },
      { source: '/clinic/scheduling', destination: '/appointments/schedules', permanent: true },
      { source: '/patients/appointments', destination: '/appointments/booking', permanent: true },
      { source: '/patients/opd', destination: '/appointments/queue', permanent: true },

      // ── Administration (doctors moved here) ──
      { source: '/doctors', destination: '/admin/doctors', permanent: true },
      { source: '/operations/doctors', destination: '/admin/doctors', permanent: true },

      // ── Patients (simplified) ──
      { source: '/patients/records', destination: '/patients', permanent: true },
      { source: '/patients/history', destination: '/clinical/timeline', permanent: true },
      { source: '/patients/emergency', destination: '/patients', permanent: true },
      { source: '/patients/discharge', destination: '/patients', permanent: true },

      // ── Pharmacy & billing ──
      { source: '/pharmacy', destination: '/pharmacy/inventory', permanent: true },
      { source: '/pharmacy/orders', destination: '/pharmacy/purchases', permanent: true },
      { source: '/finance', destination: '/billing/invoices', permanent: true },
      { source: '/finance/payments', destination: '/billing/payments', permanent: true },
      { source: '/finance/revenue', destination: '/reports/revenue', permanent: true },
      { source: '/clinic/billing', destination: '/billing/invoices', permanent: true },

      // ── Reports (sidebar removed — access via dashboard) ──
      { source: '/reports', destination: '/dashboard', permanent: true },

      // ── Removed modules ──
      { source: '/telemedicine', destination: '/dashboard', permanent: true },
      { source: '/telemedicine/:path*', destination: '/dashboard', permanent: true },
      { source: '/operations', destination: '/dashboard', permanent: true },
      { source: '/operations/:path*', destination: '/dashboard', permanent: true },
      { source: '/diagnostics', destination: '/clinical/encounter', permanent: true },
      { source: '/diagnostics/:path*', destination: '/dashboard', permanent: true },
      { source: '/pharmacy/prescriptions', destination: '/pharmacy/inventory', permanent: true },
      { source: '/pharmacy/stock', destination: '/pharmacy/inventory', permanent: true },
      { source: '/finance/insurance', destination: '/billing/invoices', permanent: true },
      { source: '/finance/accounting', destination: '/billing/invoices', permanent: true },
      { source: '/finance/assets', destination: '/billing/invoices', permanent: true },
      { source: '/finance/procurement', destination: '/billing/invoices', permanent: true },
      { source: '/finance/inventory', destination: '/billing/invoices', permanent: true },
      { source: '/clinic/staff', destination: '/dashboard', permanent: true },
      { source: '/clinic/rooms', destination: '/dashboard', permanent: true },
      { source: '/emr/allergies', destination: '/clinical/timeline', permanent: true },
      { source: '/emr/immunizations', destination: '/clinical/timeline', permanent: true },
      { source: '/emr/treatment-plans', destination: '/clinical/timeline', permanent: true },
      { source: '/dashboard/analytics', destination: '/dashboard', permanent: true },
      { source: '/reports/invoices', destination: '/billing/invoices', permanent: true },
    ];
  },
};

export default nextConfig;
