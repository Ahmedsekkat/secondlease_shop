import { supabase } from './supabase';

/**
 * Transform truck data to include images array
 * Combines image1-image10 columns into images array
 */
function transformTruckData(truck: any) {
  if (!truck) return truck;
  
  // Collect all image URLs from image1-image10 columns
  const imageUrls: string[] = [];
  for (let i = 1; i <= 10; i++) {
    const imageKey = `image${i}`;
    if (truck[imageKey]) {
      let imageValue = truck[imageKey];
      
      // Handle different formats
      if (typeof imageValue === 'string') {
        // Try to parse if it looks like JSON
        if (imageValue.startsWith('{') || imageValue.startsWith('[')) {
          try {
            const parsed = JSON.parse(imageValue);
            // If it's an object with a url property, extract it
            if (parsed && parsed.url) {
              imageUrls.push(parsed.url);
            } else if (typeof parsed === 'string') {
              imageUrls.push(parsed);
            }
          } catch (e) {
            // Not JSON, use as is
            imageUrls.push(imageValue);
          }
        } else {
          // Plain string URL
          imageUrls.push(imageValue);
        }
      } else if (imageValue && typeof imageValue === 'object' && imageValue.url) {
        // Already an object with url property
        imageUrls.push(imageValue.url);
      }
    }
  }
  
  // Also check for any imageX columns that might exist
  Object.keys(truck).forEach(key => {
    if (key.match(/^image\d+$/) && truck[key]) {
      let imageValue = truck[key];
      if (typeof imageValue === 'string' && !imageUrls.includes(imageValue)) {
        imageUrls.push(imageValue);
      } else if (imageValue && typeof imageValue === 'object' && imageValue.url && !imageUrls.includes(imageValue.url)) {
        imageUrls.push(imageValue.url);
      }
    }
  });
  
  // If images column exists, handle different formats
  if (truck.images) {
    if (typeof truck.images === 'string') {
      try {
        // Try to parse as JSON
        const parsedImages = JSON.parse(truck.images);
        if (Array.isArray(parsedImages)) {
          // Handle array of objects with url property or plain strings
          parsedImages.forEach((img: any) => {
            if (img && typeof img === 'object' && img.url) {
              imageUrls.push(img.url);
            } else if (img && typeof img === 'string') {
              imageUrls.push(img);
            }
          });
        }
      } catch (e) {
        // If not JSON, treat as single URL
        if (truck.images && truck.images !== '[object Object]') {
          imageUrls.push(truck.images);
        }
      }
    } else if (Array.isArray(truck.images)) {
      // Already an array, handle objects with url property or plain strings
      truck.images.forEach((img: any) => {
        if (img && typeof img === 'object' && img.url) {
          imageUrls.push(img.url);
        } else if (img && typeof img === 'string') {
          imageUrls.push(img);
        }
      });
    } else if (typeof truck.images === 'object') {
      // If it's an object, try to extract values
      const values = Object.values(truck.images).filter((img: any) => img && typeof img === 'string') as string[];
      imageUrls.push(...values);
    }
  }
  
  // Remove duplicates and filter out null/undefined
  const uniqueImages = [...new Set(imageUrls)].filter(Boolean);
  
  // Debug log - show truck images
  if (truck.sl_reference === 'SL-394747E' || truck.sl_reference === 'SL-673477Q') {
    console.log(`[Transform] ${truck.sl_reference}:`, {
      marque: truck.marque,
      modele: truck.modele,
      rawImagesField: truck.images,
      rawImagesType: typeof truck.images,
      rawImagesIsArray: Array.isArray(truck.images),
      totalImagesFound: uniqueImages.length,
      allImagesArray: uniqueImages
    });
  }
  
  return {
    ...truck,
    images: uniqueImages,
    titre: truck.title || truck.titre || 'Tracteur routier' // Map title column to titre for app
  };
}

// Get published trucks
export async function getPublishedTrucks() {
  try {
    console.log('[API] Fetching published trucks from Supabase...');
    const { data, error } = await supabase
      .from('trucks')
      .select('*')
      .not('published_at', 'is', null)
      .order('published_at', { ascending: false });
    
    if (error) {
      console.error('[API] Supabase error:', error);
      throw error;
    }
    
    console.log(`[API] ✅ Fetched ${data?.length || 0} published trucks from database`);
    
    if (data && data.length > 0) {
      console.log('[API] First truck:', {
        id: data[0].id,
        sl_reference: data[0].sl_reference,
        marque: data[0].marque,
        modele: data[0].modele,
        status: data[0].status,
        published_at: data[0].published_at
      });
    }
    
    // Transform data to include images array
    const transformedData = (data || []).map(transformTruckData);
    
    console.log(`[API] ✅ Transformed ${transformedData.length} trucks`);
    
    return transformedData;
  } catch (error) {
    console.error('[API] ❌ Error fetching trucks:', error);
    return [];
  }
}

// Get featured trucks
export async function getFeaturedTrucks() {
  try {
    const { data, error } = await supabase
      .from('trucks')
      .select('*')
      .eq('status', 'PUBLISHED')
      .eq('featured', true)
      .limit(6);
    
    if (error) throw error;
    
    // Transform data to include images array
    const transformedData = (data || []).map(transformTruckData);
    
    return transformedData;
  } catch (error) {
    console.error('Error fetching featured trucks:', error);
    return [];
  }
}

// Get truck by slug
export async function getTruckBySlug(slug: string) {
  try {
    const { data, error } = await supabase
      .from('trucks')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'PUBLISHED')
      .single();
    
    if (error) throw error;
    
    // Transform data to include images array
    return transformTruckData(data);
  } catch (error) {
    console.error('Error fetching truck:', error);
    return null;
  }
}

// Submit inquiry
export async function submitInquiry(inquiry: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  truck_id?: number;
  truck_reference?: string;
}) {
  try {
    const { error } = await supabase
      .from('inquiries')
      .insert([{
        ...inquiry,
        source: 'Second Lease Website Form',
        status: 'PAS_ENCORE',
        inquiry_type: 'GENERAL',
        created_at: new Date().toISOString()
      }]);
    
    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    return false;
  }
}

// Get landing page content
export async function getLandingPageContent() {
  try {
    const { data, error } = await supabase
      .from('page_content')
      .select('content')
      .eq('page_key', 'landing_page')
      .single();
    
    if (error) throw error;
    return data?.content || null;
  } catch (error) {
    console.error('Error fetching landing page content:', error);
    return null;
  }
}
