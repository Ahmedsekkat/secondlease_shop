import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 🔧 MAINTENANCE MODE CONFIGURATION
const MAINTENANCE_MODE = false; // Set to true to enable maintenance mode
const BYPASS_SECRET = 'secondlease2024'; // Change this to your secret key
const BYPASS_COOKIE = 'maintenance_bypass';

// Admin IP addresses (optional - leave empty to use only bypass token)
const ADMIN_IPS: string[] = [
  // '123.456.789.0', // Add your IP here
];

export function maintenanceMiddleware(request: NextRequest) {
  // If maintenance mode is OFF, allow all requests
  if (!MAINTENANCE_MODE) {
    return NextResponse.next();
  }

  const { pathname, searchParams } = request.nextUrl;

  // Allow API routes (important for functionality)
  if (pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Allow static files
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/static') ||
    pathname.includes('.') // files with extensions
  ) {
    return NextResponse.next();
  }

  // Check for bypass token in URL
  const bypassToken = searchParams.get('bypass');
  if (bypassToken === BYPASS_SECRET) {
    // Set bypass cookie
    const response = NextResponse.next();
    response.cookies.set(BYPASS_COOKIE, 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return response;
  }

  // Check for bypass cookie
  const bypassCookie = request.cookies.get(BYPASS_COOKIE);
  if (bypassCookie?.value === 'true') {
    return NextResponse.next();
  }

  // Check IP address (optional)
  const clientIP = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip');
  if (clientIP && ADMIN_IPS.includes(clientIP)) {
    return NextResponse.next();
  }

  // If already on maintenance page, allow it
  if (pathname.includes('/maintenance')) {
    return NextResponse.next();
  }

  // Redirect to maintenance page
  const maintenanceUrl = new URL('/fr/maintenance', request.url);
  return NextResponse.redirect(maintenanceUrl);
}
