/**
 * MEDIXA API smoke tests — run while dev server is up:
 *   node scripts/test-apis.mjs
 * Optional: BASE_URL=http://localhost:3001 node scripts/test-apis.mjs
 */

const BASE = process.env.BASE_URL ?? 'http://localhost:3001';

let cookie = '';
let passed = 0;
let failed = 0;

async function req(method, path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const setCookie = res.headers.get('set-cookie');
  if (setCookie) {
    const match = setCookie.match(/medixa_session=[^;]+/);
    if (match) cookie = match[0];
  }
  const json = await res.json().catch(() => null);
  return { status: res.status, json };
}

function assert(name, ok, detail = '') {
  if (ok) {
    passed += 1;
    console.log(`  ✓ ${name}`);
  } else {
    failed += 1;
    console.error(`  ✗ ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

async function main() {
  console.log(`Testing MEDIXA APIs at ${BASE}\n`);

  let r = await req('GET', '/api/health');
  assert('GET /api/health', r.status === 200 && r.json?.firebase === 'connected', JSON.stringify(r.json));

  r = await req('POST', '/api/auth/login', { email: 'admin@medixa.com', password: 'Admin@123' });
  assert('POST /api/auth/login', r.status === 200 && r.json?.data?.role === 'Super Admin', JSON.stringify(r.json));

  r = await req('GET', '/api/auth/session');
  assert('GET /api/auth/session', r.status === 200 && r.json?.data?.email === 'admin@medixa.com');

  r = await req('GET', '/api/patients');
  assert('GET /api/patients', r.status === 200 && Array.isArray(r.json?.data) && r.json.data.length >= 2);

  r = await req('GET', '/api/doctors');
  assert('GET /api/doctors', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/appointments');
  assert('GET /api/appointments', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/invoices');
  assert('GET /api/invoices', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/payments');
  assert('GET /api/payments', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/pharmacy-sales');
  assert('GET /api/pharmacy-sales', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/consultations');
  assert('GET /api/consultations', r.status === 200 && Array.isArray(r.json?.data));

  r = await req('GET', '/api/prescriptions');
  assert('GET /api/prescriptions', r.status === 200 && Array.isArray(r.json?.data));

  r = await req('GET', '/api/inventory');
  assert('GET /api/inventory', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/billing/stats');
  assert('GET /api/billing/stats', r.status === 200 && typeof r.json?.data?.totalInvoiced === 'number');

  r = await req('GET', '/api/dashboard/kpis');
  assert('GET /api/dashboard/kpis', r.status === 200 && typeof r.json?.data?.patients === 'number');

  r = await req('GET', '/api/roles');
  assert('GET /api/roles', r.status === 200 && r.json?.data?.length >= 9);

  r = await req('GET', '/api/users');
  assert('GET /api/users', r.status === 200 && r.json?.data?.length >= 2);

  r = await req('GET', '/api/timeline?patientName=John');
  assert('GET /api/timeline', r.status === 200 && Array.isArray(r.json?.data));

  r = await req('POST', '/api/auth/logout');
  assert('POST /api/auth/logout', r.status === 200);
  cookie = '';

  r = await req('GET', '/api/patients');
  assert('GET /api/patients (unauth)', r.status === 401);

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed > 0 ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
