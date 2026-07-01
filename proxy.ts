import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decodeJwt } from 'jose';

const adminRoutes = ['/admin'];
const authRoutes = ['/login', '/register'];

export function proxy(request: NextRequest) {
    const path = request.nextUrl.pathname;
    const isAdminRoute = adminRoutes.some((route) => path.startsWith(route));
    const isAuthRoute = authRoutes.includes(path);

    const token = request.cookies.get('session')?.value;
    let session: { role?: string; exp?: number } | null = null;

    if (token) {
        try {
            session = decodeJwt(token);
        } catch {
            session = null;
        }
    }

    const isExpired = session?.exp ? session.exp * 1000 < Date.now() : false;
    const isAuthenticated = Boolean(session) && !isExpired;

    if (isAdminRoute && (!isAuthenticated || session?.role !== 'ADMIN')) {
        return NextResponse.redirect(new URL('/login', request.nextUrl));
    }

    if (isAuthRoute && isAuthenticated) {
        return NextResponse.redirect(new URL('/', request.nextUrl));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
