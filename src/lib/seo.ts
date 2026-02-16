import { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

// Create Supabase client for server-side SEO fetching
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Fetch SEO data directly from Supabase database
 */
export async function fetchPageSEO(slug: string) {
  try {
    const { data, error } = await supabase
      .from('page_seo')
      .select('*')
      .eq('page_slug', slug)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = not found
      console.error('Error fetching SEO data:', error);
      return null;
    }

    return data || null;
  } catch (error) {
    console.error('Error fetching SEO data:', error);
    return null;
  }
}

/**
 * Generate SEO-optimized metadata for pages with portal integration
 */
export async function generateDynamicMetadata(slug: string, fallback: {
  title: string;
  description: string;
  keywords?: string[];
}): Promise<Metadata> {
  // Try to fetch from portal first
  const portalSEO = await fetchPageSEO(slug);
  
  if (portalSEO) {
    return generateMetadata({
      title: portalSEO.meta_title || fallback.title,
      description: portalSEO.meta_description || fallback.description,
      keywords: portalSEO.meta_keywords ? portalSEO.meta_keywords.split(',').map((k: string) => k.trim()) : fallback.keywords,
      url: slug,
    });
  }
  
  // Fallback to default
  return generateMetadata({
    title: fallback.title,
    description: fallback.description,
    keywords: fallback.keywords,
    url: slug,
  });
}

/**
 * Generate SEO-optimized metadata for pages
 */
export function generateMetadata({
  title,
  description,
  keywords = [],
  image = '/og-image.jpg',
  url,
  type = 'website' as 'website' | 'article',
  locale = 'fr_MA',
  noIndex = false,
}: {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  locale?: string;
  noIndex?: boolean;
}): Metadata {
  const baseUrl = 'https://secondlease.ma';
  const fullUrl = url ? `${baseUrl}${url}` : baseUrl;
  const fullImage = image.startsWith('http') ? image : `${baseUrl}${image}`;

  return {
    title,
    description,
    keywords,
    openGraph: {
      type: type === 'product' ? 'website' : type,
      locale,
      url: fullUrl,
      title,
      description,
      siteName: 'Second Lease',
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
    alternates: {
      canonical: fullUrl,
    },
  };
}

/**
 * Generate truck-specific metadata
 */
export function generateTruckMetadata({
  brand,
  model,
  year,
  reference,
  price,
  type,
  image,
  locale = 'fr',
}: {
  brand: string;
  model: string;
  year: number;
  reference: string;
  price?: number;
  type?: string;
  image?: string;
  locale?: string;
}) {
  const title = `${brand} ${model} ${year} - ${reference} | Second Lease`;
  const priceText = price ? `Prix: ${price.toLocaleString('fr-MA')} MAD` : 'Prix sur demande';
  const typeText = type ? `${type} - ` : '';
  
  const description = `${typeText}${brand} ${model} ${year} d'occasion au Maroc. ${priceText}. Camion premium vérifié et garanti. Disponible chez Second Lease. Devis gratuit en 24h.`;

  const keywords = [
    `${brand.toLowerCase()} ${model.toLowerCase()} occasion`,
    `${brand.toLowerCase()} ${year}`,
    `camion ${brand.toLowerCase()} maroc`,
    `${model.toLowerCase()} occasion maroc`,
    type?.toLowerCase() || '',
    'camion occasion maroc',
    'second lease',
    reference.toLowerCase(),
  ].filter(Boolean);

  return generateMetadata({
    title,
    description,
    keywords,
    image: image || '/og-image.jpg',
    url: `/${locale}/trucks/${reference}`,
    type: 'product',
  });
}

/**
 * Generate SEO-friendly URL slug
 */
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

/**
 * Generate alt text for images
 */
export function generateAltText({
  brand,
  model,
  year,
  type,
  angle = 'vue générale',
}: {
  brand: string;
  model: string;
  year?: number;
  type?: string;
  angle?: string;
}): string {
  const parts = [type, brand, model, year, angle].filter(Boolean);
  return parts.join(' - ');
}

/**
 * Extract keywords from text
 */
export function extractKeywords(text: string, maxKeywords = 10): string[] {
  // Common French stop words to exclude
  const stopWords = new Set([
    'le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'mais',
    'pour', 'avec', 'dans', 'sur', 'par', 'est', 'sont', 'a', 'au', 'aux',
    'ce', 'cette', 'ces', 'son', 'sa', 'ses', 'notre', 'nos', 'votre', 'vos',
  ]);

  const words = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/\s+/)
    .filter((word) => word.length > 3 && !stopWords.has(word));

  // Count word frequency
  const frequency = new Map<string, number>();
  words.forEach((word) => {
    frequency.set(word, (frequency.get(word) || 0) + 1);
  });

  // Sort by frequency and return top keywords
  return Array.from(frequency.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxKeywords)
    .map(([word]) => word);
}

/**
 * Optimize text for SEO (add keywords naturally)
 */
export function optimizeText(text: string, keywords: string[]): string {
  // This is a simple implementation
  // In production, you'd want more sophisticated NLP
  return text;
}

/**
 * Generate breadcrumb data
 */
export function generateBreadcrumbs(
  path: string,
  locale = 'fr'
): Array<{ name: string; url: string }> {
  const baseUrl = 'https://secondlease.ma';
  const segments = path.split('/').filter(Boolean);
  
  const breadcrumbs = [
    { name: 'Accueil', url: `${baseUrl}/${locale}` },
  ];

  let currentPath = `/${locale}`;
  
  segments.forEach((segment, index) => {
    if (segment === locale) return; // Skip locale segment
    
    currentPath += `/${segment}`;
    
    // Translate segment to readable name
    const names: Record<string, string> = {
      trucks: 'Camions',
      services: 'Services',
      about: 'À Propos',
      contact: 'Contact',
      faq: 'FAQ',
      blog: 'Blog',
    };

    breadcrumbs.push({
      name: names[segment] || segment,
      url: `${baseUrl}${currentPath}`,
    });
  });

  return breadcrumbs;
}

/**
 * Calculate reading time
 */
export function calculateReadingTime(text: string): number {
  const wordsPerMinute = 200;
  const wordCount = text.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Validate and sanitize meta description
 */
export function sanitizeDescription(description: string, maxLength = 160): string {
  // Remove HTML tags
  const clean = description.replace(/<[^>]*>/g, '');
  
  // Truncate if too long
  if (clean.length <= maxLength) return clean;
  
  // Find last complete sentence within limit
  const truncated = clean.substring(0, maxLength);
  const lastPeriod = truncated.lastIndexOf('.');
  const lastSpace = truncated.lastIndexOf(' ');
  
  if (lastPeriod > maxLength - 20) {
    return truncated.substring(0, lastPeriod + 1);
  }
  
  return truncated.substring(0, lastSpace) + '...';
}

/**
 * Generate FAQ schema-ready data
 */
export function generateFAQData(faqs: Array<{ question: string; answer: string }>) {
  return faqs.map((faq) => ({
    question: faq.question,
    answer: sanitizeDescription(faq.answer, 500),
  }));
}

/**
 * Check if URL is SEO-friendly
 */
export function isSEOFriendlyURL(url: string): boolean {
  // Check for:
  // - No uppercase letters
  // - No special characters except hyphens
  // - No consecutive hyphens
  // - Reasonable length
  const regex = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  return regex.test(url) && url.length <= 100;
}

/**
 * Generate canonical URL
 */
export function generateCanonicalURL(path: string, locale = 'fr'): string {
  const baseUrl = 'https://secondlease.ma';
  const cleanPath = path.replace(/\/$/, ''); // Remove trailing slash
  return `${baseUrl}/${locale}${cleanPath}`;
}
