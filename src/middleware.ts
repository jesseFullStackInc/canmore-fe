import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const url = req.nextUrl.clone();
  const pathname = url.pathname;

  // ✅ Public pages that don't require auth
  const isPublic = pathname === '/' || pathname.startsWith('/signin') || pathname.startsWith('/register');

  // ⛔️ Block access to protected routes if not authenticated
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL('/signin', req.url));
  }

  // ✅ Redirect logged-in user from "/" to role dashboard
  if (pathname === '/' && token) {
    if (token.role === 'admin') {
      url.pathname = '/admin';
      return NextResponse.redirect(url);
    }
    if (token.role === 'user') {
      url.pathname = '/dashboard';
      return NextResponse.redirect(url);
    }
  }

  // ⛔️ Prevent users from accessing unauthorized role paths
  if (pathname.startsWith('/admin') && token?.role !== 'admin') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  if (pathname.startsWith('/dashboard') && token?.role !== 'user') {
    return NextResponse.redirect(new URL('/', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/admin/:path*',
    '/dashboard/:path*',
    // '/executive',
    // '/financial',
    // '/analytics',
    // '/logistics/:path*',
    // '/ecommerce/:path*',
    // '/support/:path*',
    // '/file/:path*',
    // '/file-manager',
    // '/invoice/:path*',
    // '/forms/profile-settings/:path*',
  ],
};