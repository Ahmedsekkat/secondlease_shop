import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // Hide X-Powered-By header to prevent technology fingerprinting
  poweredByHeader: false,
  
  // Enable compression for faster downloads
  compress: true,
  
  // Image optimization for mobile
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'secondlease.ma',
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  
  // Optimize production builds
  productionBrowserSourceMaps: false,
  
  // Enable React strict mode
  reactStrictMode: true,
  
  // Security and Performance headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // HSTS - Force HTTPS for 1 year
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload'
          },
          // Prevent clickjacking attacks
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          // Prevent MIME type sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          // Enable XSS protection
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          // Control referrer information
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          // Restrict browser features
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
          },
          // DNS prefetch control
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          // Hide server information
          {
            key: 'Server',
            value: 'SecondLease'
          },
          // Content Security Policy - Enhanced Security
          {
            key: 'Content-Security-Policy',
            value: [
              "base-uri 'self'",
              "default-src 'self'",
              // Scripts: Allow Google Analytics, Facebook Pixel, Vercel, and inline scripts
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://secondleasewebsite.vercel.app https://vercel.live https://*.vercel.live https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net blob:",
              // Styles: Allow inline and Google Fonts
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              // Images: Allow all HTTPS images
              "img-src 'self' data: https: blob:",
              // Fonts: Allow Google Fonts
              "font-src 'self' data: https://fonts.gstatic.com",
              // Connections: Allow Supabase, Vercel, Google Analytics, and Facebook
              "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://cclshprqeethkmagftmj.supabase.co wss://cclshprqeethkmagftmj.supabase.co https://vercel.live https://*.vercel.live wss://*.vercel.live https://www.google-analytics.com https://www.googletagmanager.com https://overbridgenet.com https://www.facebook.com https://*.facebook.com https://connect.facebook.net",
              // Frames: Allow Vercel and Google (for Maps, etc.)
              "frame-src 'self' https://vercel.live https://*.vercel.live https://www.google.com https://google.com",
              // No plugins
              "object-src 'none'",
              // Media from self only
              "media-src 'self'",
              // Forms to self only
              "form-action 'self'",
              // Prevent being framed
              "frame-ancestors 'none'",
              // Upgrade HTTP to HTTPS
              "upgrade-insecure-requests"
            ].join('; ')
          },
        ],
      },
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  
  // Redirect root to default language
  async redirects() {
    return [
      {
        source: '/',
        destination: '/fr',
        permanent: false,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
