import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const role = request.cookies.get('role')?.value;
  const { pathname } = request.nextUrl;

  // Public routes that don't require authentication
  const publicRoutes = ['/auth/login', '/auth/register', '/', '/about', '/services'];
  
  // Check if the route is public
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));
  
  // If trying to access protected route without token
  if (!isPublicRoute && !token) {
    const redirectUrl = new URL('/auth/login', request.url);
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // Role-based access control
  if (token && role) {
    // Admin routes - only accessible by admin
    if (pathname.startsWith('/dashboard/admin') && role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    // Developer routes - only accessible by developer or admin
    if (pathname.startsWith('/dashboard/developer') && !['developer', 'admin'].includes(role)) {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    // Client dashboard - accessible by all authenticated users
    if (pathname === '/dashboard' && role === 'admin') {
      return NextResponse.redirect(new URL('/dashboard/admin', request.url));
    }
    
    if (pathname === '/dashboard' && role === 'developer') {
      return NextResponse.redirect(new URL('/dashboard/developer', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/projects/:path*',
    '/invoices/:path*',
    '/messages/:path*',
  ],
};