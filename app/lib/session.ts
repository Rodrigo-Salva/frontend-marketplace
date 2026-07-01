import 'server-only';
import { cookies } from 'next/headers';
import { decodeJwt } from 'jose';
import { SessionUser } from '@/types/user';

const COOKIE_NAME = 'session';

export async function setSessionCookie(token: string) {
    const cookieStore = await cookies();
    const payload = decodeSession(token);
    const expires = payload?.exp ? new Date(payload.exp * 1000) : undefined;

    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        expires,
    });
}

export async function getSessionCookie(): Promise<string | undefined> {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIE_NAME)?.value;
}

export async function deleteSessionCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}

export function decodeSession(token: string): SessionUser & { exp?: number } | null {
    try {
        const payload = decodeJwt(token);
        return payload as unknown as SessionUser & { exp?: number };
    } catch {
        return null;
    }
}
