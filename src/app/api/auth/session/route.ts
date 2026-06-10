import { getUserById, toPublicUser } from '@/lib/firestore/app-data';
import { getSessionFromRequest } from '@/lib/auth/session';
import { handleRouteError, jsonData } from '@/lib/api/route-helpers';
import { apiError } from '@/lib/http/api-error';

export async function GET(request: Request) {
  try {
    const session = getSessionFromRequest(request);
    if (!session) return apiError('Unauthorized', 401);
    const user = await getUserById(session.userId);
    if (!user) return apiError('User not found', 404);
    return jsonData({
      ...toPublicUser(user),
      ...(session.isDemo ? { isDemo: true } : {}),
    });
  } catch (e) {
    return handleRouteError(e);
  }
}
