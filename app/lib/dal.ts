import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { getSessionCookie, decodeSession } from './session';

export const verifySession = cache(async () => {
    const token = await getSessionCookie();
    const session = token ? decodeSession(token) : null;

    if (!session) {
        redirect('/login');
    }

    return { isAuth: true, token: token as string, ...session };
});

export const getOptionalSession = cache(async () => {
    const token = await getSessionCookie();
    const session = token ? decodeSession(token) : null;

    if (!session) {
        return null;
    }

    return { isAuth: true, token: token as string, ...session };
});
