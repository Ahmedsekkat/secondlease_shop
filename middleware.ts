import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from './src/i18n';

// 🔧 MAINTENANCE MODE CONFIGURATION
const MAINTENANCE_MODE = false; // Set to true to enable maintenance mode
const BYPASS_SECRET = 'secondlease2024'; // Change this to your secret key
const BYPASS_COOKIE = 'maintenance_bypass';

// Create next-intl middleware with Next.js 16 compatible config
const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
  localeDetection: true
});

export default function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // If maintenance mode is enabled
  if (MAINTENANCE_MODE) {
    // Allow API routes
    if (pathname.startsWith('/api')) {
      return intlMiddleware(request);
    }

    // Allow static files
    if (pathname.startsWith('/_next') || pathname.startsWith('/static') || pathname.includes('.')) {
      return intlMiddleware(request);
    }

    // Check for bypass token in URL
    const bypassToken = searchParams.get('bypass');
    if (bypassToken === BYPASS_SECRET) {
      const response = intlMiddleware(request);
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
      return intlMiddleware(request);
    }

    // If already on maintenance page, allow it
    if (pathname.includes('/maintenance')) {
      return intlMiddleware(request);
    }

    // Redirect to maintenance page
    const maintenanceUrl = new URL('/fr/maintenance', request.url);
    return NextResponse.redirect(maintenanceUrl);
  }

  // Normal i18n routing
  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
