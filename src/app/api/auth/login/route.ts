import { loginSchema } from '@/lib/validation/entities';
import { getUserByEmail, toPublicUser } from '@/lib/firestore/app-data';
import { verifyPassword } from '@/lib/auth/password-server';
import { createSessionToken, SESSION_COOKIE, sessionCookieOptions } from '@/lib/auth/session';
import { ensureSeeded } from '@/lib/firestore/seed';
import { ensureDb, handleRouteError, jsonData } from '@/lib/api/route-helpers';
import { apiError } from '@/lib/http/api-error';

export async function POST(request: Request) {
  try {
    await ensureDb();
    await ensureSeeded();
    const body = loginSchema.parse(await request.json());
    const user = await getUserByEmail(body.email);
    if (!user || !verifyPassword(body.password, user.passwordHash)) {
      return apiError('Invalid credentials', 401);
    }
    if (user.status !== 'Active') {
      return apiError('This account is inactive. Contact your administrator.', 403);
    }

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });
    const res = jsonData(toPublicUser(user));
    res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
    return res;
  } catch (e) {
    return handleRouteError(e);
  }
}
