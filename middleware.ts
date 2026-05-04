import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const accessToken = request.cookies.get('accessToken')?.value;

    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');
    const isProtectedPage = pathname.startsWith('/dashboard') || pathname.startsWith('/admin');

    if (isProtectedPage && !accessToken) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (isAuthPage && accessToken) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*', '/admin/:path*', '/login', '/register'],
};
