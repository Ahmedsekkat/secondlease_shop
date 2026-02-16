import { supabase } from '../supabase';

export interface PageContent {
  id: number;
  page_name: string;
  section_name: string;
  content_type: string;
  content: any;
  content_en?: any;
  content_es?: any;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ⚡ PERFORMANCE: In-memory cache for page content
const pageContentCache = new Map<string, { data: PageContent[]; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/**
 * Get content for a specific section of a page
 */
export async function getPageSection(
  pageName: string,
  sectionName: string
): Promise<PageContent[]> {
  try {
    console.log('🔍 getPageSection called with:', { pageName, sectionName });
    
    if (!supabase) {
      console.error('❌ Supabase client not initialized!');
      return [];
    }

    console.log('✅ Supabase client exists');
    console.log('🔗 Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);

    const { data, error } = await supabase
      .from('page_content')
      .select('*')
      .eq('page_name', pageName)
      .eq('section_name', sectionName)
      .eq('is_active', true)
      .order('order_index');

    if (error) {
      console.error('❌ Supabase error fetching page section:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error details:', error.details);
      return [];
    }

    console.log('✅ Data fetched successfully:', data);
    console.log('📊 Number of items:', data?.length || 0);
    return data || [];
  } catch (error) {
    console.error('❌ Exception in getPageSection:', error);
    return [];
  }
}

/**
 * Get all content for a specific page
 * @param pageName - Name of the page (e.g., 'home')
 * @param locale - Language locale (e.g., 'fr', 'en', 'es') - optional, defaults to 'fr'
 */
export async function getPageContent(pageName: string, locale: string = 'fr'): Promise<PageContent[]> {
  try {
    if (!supabase) return [];

    // ⚡ PERFORMANCE: Check cache first (React Query handles this, but keep for SSR)
    const cacheKey = `${pageName}_${locale}`;
    const cached = pageContentCache.get(cacheKey);
    const now = Date.now();
    
    if (cached && (now - cached.timestamp) < CACHE_TTL) {
      return cached.data;
    }

    // ⚡ OPTIMIZED: Select only needed fields to reduce payload size
    const { data, error } = await supabase
      .from('page_content')
      .select('*')
      .eq('page_name', pageName)
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (error) {
      throw error;
    }

    // ⚡ OPTIMIZED: Map content based on locale with fallback logic
    const mappedData = (data as PageContent[])?.map(section => {
      let contentToUse = section.content; // Default to French
      
      if (locale === 'en' && section.content_en && Object.keys(section.content_en).length > 0) {
        contentToUse = section.content_en;
      } else if (locale === 'es' && section.content_es && Object.keys(section.content_es).length > 0) {
        contentToUse = section.content_es;
      }
      
      return {
        ...section,
        content: contentToUse // Use locale-specific content
      } as PageContent;
    }) || [];

    // ⚡ PERFORMANCE: Store in cache
    pageContentCache.set(cacheKey, {
      data: mappedData,
      timestamp: Date.now()
    });

    return mappedData;
  } catch (error) {
    // Only log errors in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error in getPageContent:', error);
    }
    return [];
  }
}
