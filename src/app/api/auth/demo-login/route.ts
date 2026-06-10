import { loginSchema } from '@/lib/validation/entities';
import { DEMO_SUPER_ADMIN } from '@/lib/data/db-types';
import { getUserByEmail, toPublicUser } from '@/lib/firestore/app-data';
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from '@/lib/auth/session';
import { ensureSeeded } from '@/lib/firestore/seed';
import { ensureDb, handleRouteError, jsonData } from '@/lib/api/route-helpers';
import { apiError } from '@/lib/http/api-error';

export async function POST(request: Request) {
  try {
    await ensureDb();
    await ensureSeeded();
    const body = loginSchema.parse(await request.json());
    if (
      body.email.trim().toLowerCase() !== DEMO_SUPER_ADMIN.email.toLowerCase() ||
      body.password !== DEMO_SUPER_ADMIN.password
    ) {
      return apiError('Invalid demo credentials', 401);
    }

    const user = await getUserByEmail(DEMO_SUPER_ADMIN.email);
    if (!user || user.status !== 'Active') {
      return apiError('Demo account is not available.', 404);
    }

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      isDemo: true,
    });
    const res = jsonData({ ...toPublicUser(user), isDemo: true });
    res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return res;
  } catch (e) {
    return handleRouteError(e);
  }
}
