import type { Metadata } from "next";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { locales, type Locale } from '@/i18n';
import { checkMaintenanceMode } from '@/lib/maintenance';
import { Montserrat } from 'next/font/google';
import "../globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import GoogleTagManager, { GoogleTagManagerNoScript } from "@/components/GoogleTagManager";
import FacebookPixelScript from "@/components/FacebookPixelScript";
import CookieConsent from "@/components/CookieConsent";
import { MobileSidebarProvider } from "@/components/MobileSidebarWrapper";
import { OrganizationSchema, WebsiteSchema, LocalBusinessSchema } from "@/components/StructuredData";
import { QueryProvider } from "@/providers/QueryProvider";
import { generateDynamicMetadata } from "@/lib/seo";

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://secondlease.ma'),
  title: {
    default: "Second Lease - Camions d'Occasion Premium au Maroc | Location & Vente",
    template: "%s | Second Lease Maroc"
  },
  description: "🚛 Leader du camion d'occasion au Maroc. Location et vente de camions premium à Tanger, Casablanca, Rabat. +1500 camions vendus, 98% satisfaction. Devis gratuit 24h.",
  keywords: [
    'camions occasion maroc',
    'location camion maroc',
    'vente camion occasion',
    'camion occasion casablanca',
    'camion occasion tanger',
    'camion occasion rabat',
    'camion frigorifique maroc',
    'camion benne occasion',
    'semi remorque occasion',
    'tracteur routier occasion',
    'camion plateau occasion',
    'camion citerne occasion',
    'location camion longue durée',
    'leasing camion maroc',
    'financement camion occasion',
    'garantie camion occasion',
    'mercedes camion occasion',
    'volvo camion occasion',
    'scania camion occasion',
    'man camion occasion',
    'renault trucks occasion',
    'iveco camion occasion',
    'acheter camion occasion maroc',
    'louer camion maroc',
    'poids lourds occasion maroc',
    'véhicules utilitaires occasion',
  ],
  authors: [{ name: 'Second Lease', url: 'https://secondlease.com' }],
  creator: 'Second Lease',
  publisher: 'Second Lease',
  applicationName: 'Second Lease',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.jpg', type: 'image/jpeg' },
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
    shortcut: '/favicon.jpg',
    apple: '/favicon.jpg',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: 'https://secondlease.ma',
    title: "Second Lease - Camions d'Occasion Premium au Maroc | Location & Vente",
    description: "🚛 Leader du camion d'occasion au Maroc. +1500 camions vendus. Location et vente de camions premium à Tanger, Casablanca, Rabat. Devis gratuit en 24h. 98% satisfaction client.",
    siteName: 'Second Lease',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Second Lease - Camions d\'occasion premium au Maroc - Location et vente',
        type: 'image/jpeg',
      },
    ],
    countryName: 'Morocco',
    emails: ['contact@secondlease.ma'],
    phoneNumbers: ['+212 XXX XXX XXX'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Second Lease - Camions d'Occasion Premium",
    description: "Leader du camion d'occasion premium au Maroc. Qualité garantie.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  alternates: {
    canonical: 'https://secondlease.ma',
    languages: {
      'fr-MA': 'https://secondlease.ma/fr',
      'en': 'https://secondlease.ma/en',
      'es': 'https://secondlease.ma/es',
    },
  },
  category: 'business',
};

// Generate static params for all locales
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({
  children,
  params
}: Props) {
  // Await params (Next.js 16 requirement)
  const { locale } = await params;
  
  // Validate that the incoming locale parameter is valid
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Enable static rendering for this locale (Next.js 16 optimization)
  setRequestLocale(locale);

  // Fetch messages for the locale (locale is automatically detected via setRequestLocale)
  const messages = await getMessages();

  // Check maintenance mode - redirect before rendering anything
  // Note: This only affects pages under [locale] routes, not /maintenance
  const isMaintenanceActive = await checkMaintenanceMode();
  if (isMaintenanceActive) {
    redirect('/maintenance');
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/favicon.jpg" />
      </head>
      <body
        className={`${montserrat.variable} antialiased`}
        style={{ fontFamily: 'var(--font-montserrat)' }}
        suppressHydrationWarning
      >
        <GoogleTagManagerNoScript />
        <GoogleTagManager />
        <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''} />
        <FacebookPixelScript pixelId={process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || ''} />
        <OrganizationSchema />
        <WebsiteSchema />
        <LocalBusinessSchema />
        <QueryProvider>
          <NextIntlClientProvider messages={messages}>
            <MobileSidebarProvider>
              {children}
              <CookieConsent />
            </MobileSidebarProvider>
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
