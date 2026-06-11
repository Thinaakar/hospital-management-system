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

      // ── Doctors module ──
      { source: '/admin/doctors', destination: '/doctors', permanent: true },
      { source: '/operations/doctors', destination: '/doctors', permanent: true },
      { source: '/appointments/schedules', destination: '/doctors/schedules', permanent: true },
      { source: '/clinic/scheduling', destination: '/doctors/schedules', permanent: true },

      // ── Appointments ──
      { source: '/patients/appointments', destination: '/appointments/booking', permanent: true },
      { source: '/patients/opd', destination: '/appointments/queue', permanent: true },

      // ── Patients (simplified) ──
      { source: '/patients/records', destination: '/patients', permanent: true },
      { source: '/patients/history', destination: '/clinical/timeline', permanent: true },
      { source: '/patients/emergency', destination: '/patients', permanent: true },
      { source: '/patients/discharge', destination: '/patients', permanent: true },

      // ── Pharmacy & billing ──
      { source: '/pharmacy', destination: '/pharmacy/payment', permanent: true },
      { source: '/pharmacy/sales', destination: '/pharmacy/payment', permanent: true },
      { source: '/finance', destination: '/reports', permanent: true },
      { source: '/finance/payments', destination: '/reports', permanent: true },
      { source: '/finance/revenue', destination: '/reports', permanent: true },
      { source: '/clinic/billing', destination: '/reports', permanent: true },
      { source: '/billing', destination: '/reports', permanent: true },
      { source: '/billing/invoices', destination: '/reports', permanent: true },
      { source: '/billing/payments', destination: '/reports', permanent: true },
      { source: '/billing/reports', destination: '/reports', permanent: true },
      { source: '/reports/invoices', destination: '/reports', permanent: true },
      { source: '/reports/revenue', destination: '/reports', permanent: true },
      { source: '/reports/patients', destination: '/reports', permanent: true },
      { source: '/reports/medicines', destination: '/reports', permanent: true },

      // ── Removed modules ──
      { source: '/telemedicine', destination: '/dashboard', permanent: true },
      { source: '/telemedicine/:path*', destination: '/dashboard', permanent: true },
      { source: '/operations', destination: '/dashboard', permanent: true },
      { source: '/operations/:path*', destination: '/dashboard', permanent: true },
      { source: '/diagnostics', destination: '/clinical/encounter', permanent: true },
      { source: '/diagnostics/:path*', destination: '/dashboard', permanent: true },
      { source: '/pharmacy/prescriptions', destination: '/pharmacy/inventory', permanent: true },
      { source: '/pharmacy/stock', destination: '/pharmacy/inventory', permanent: true },
      { source: '/finance/insurance', destination: '/reports', permanent: true },
      { source: '/finance/accounting', destination: '/reports', permanent: true },
      { source: '/finance/assets', destination: '/reports', permanent: true },
      { source: '/finance/procurement', destination: '/reports', permanent: true },
      { source: '/finance/inventory', destination: '/reports', permanent: true },
      { source: '/clinic/staff', destination: '/dashboard', permanent: true },
      { source: '/clinic/rooms', destination: '/dashboard', permanent: true },
      { source: '/emr/allergies', destination: '/clinical/timeline', permanent: true },
      { source: '/emr/immunizations', destination: '/clinical/timeline', permanent: true },
      { source: '/emr/treatment-plans', destination: '/clinical/timeline', permanent: true },
      { source: '/dashboard/analytics', destination: '/dashboard', permanent: true },
    ];
  },
};

export default nextConfig;
