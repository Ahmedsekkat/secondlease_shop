import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://secondlease.ma';
  const locales = ['fr', 'en', 'es'];
  
  // Fetch all published trucks
  const { data: trucks } = await supabase
    .from('trucks')
    .select('reference, updated_at')
    .eq('status', 'published')
    .order('updated_at', { ascending: false });

  // Static pages
  const staticPages = [
    '',
    '/about',
    '/services',
    '/trucks',
    '/contact',
    '/faq',
    '/blog',
    '/demande-offre',
    '/maintenance',
    '/privacy',
    '/terms',
  ];

  // Generate sitemap entries for static pages (all locales)
  const staticEntries: MetadataRoute.Sitemap = [];
  
  for (const locale of locales) {
    for (const page of staticPages) {
      staticEntries.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' || page === '/trucks' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : page === '/trucks' ? 0.9 : 0.7,
        alternates: {
          languages: {
            fr: `${baseUrl}/fr${page}`,
            en: `${baseUrl}/en${page}`,
            es: `${baseUrl}/es${page}`,
          },
        },
      });
    }
  }

  // Generate sitemap entries for truck detail pages
  const truckEntries: MetadataRoute.Sitemap = trucks?.map((truck) => ({
    url: `${baseUrl}/fr/trucks/${truck.reference}`,
    lastModified: new Date(truck.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
    alternates: {
      languages: {
        fr: `${baseUrl}/fr/trucks/${truck.reference}`,
        en: `${baseUrl}/en/trucks/${truck.reference}`,
        es: `${baseUrl}/es/trucks/${truck.reference}`,
      },
    },
  })) || [];

  return [...staticEntries, ...truckEntries];
}
