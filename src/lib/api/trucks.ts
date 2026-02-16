import { supabase } from '@/lib/supabase';

export interface Truck {
  id: number;
  sl_reference?: string;
  titre?: string;
  title?: string;
  'Titre du Camion'?: string;
  marque?: string;
  modele?: string;
  images?: string[];
  kilometrage?: number;
  norme?: string;
  configuration?: string;
  puissance?: number;
  status?: string;
  created_at?: string;
}

// Transform truck data to ensure title field is properly set and extract image URLs
function transformTruckData(truck: any): Truck {
  // Extract image URLs from JSONB format [{url, order}] to string array
  let images: string[] = [];
  if (truck.images && Array.isArray(truck.images)) {
    images = truck.images
      .map((img: any) => {
        // Handle both formats: string or {url, order}
        if (typeof img === 'string') return img;
        if (img && typeof img === 'object' && img.url) return img.url;
        return null;
      })
      .filter((url: string | null) => url !== null) as string[];
  }

  return {
    ...truck,
    images,
    titre: truck.title || truck.titre || truck['Titre du Camion'] || `${truck.marque || ''} ${truck.modele || ''}`.trim(),
    'Titre du Camion': truck.title || truck['Titre du Camion'] || truck.titre || `${truck.marque || ''} ${truck.modele || ''}`.trim()
  };
}

export async function getLatestTrucks(limit: number = 12): Promise<Truck[]> {
  
  const { data, error } = await supabase
    .from('trucks')
    .select('*')
    .eq('status', 'IN_STOCK') // Only show in-stock trucks
    .not('published_at', 'is', null) // Only show published trucks (published_at is not null)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching latest trucks:', error);
    return [];
  }

  return (data || []).map(transformTruckData);
}

export async function getSoldTrucks(limit: number = 12): Promise<Truck[]> {
  
  const { data, error } = await supabase
    .from('trucks')
    .select('*')
    .eq('status', 'SOLD')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching sold trucks:', error);
    return [];
  }

  return (data || []).map(transformTruckData);
}

export async function getSpaceCabTrucks(limit: number = 6): Promise<Truck[]> {
  
  const { data, error } = await supabase
    .from('trucks')
    .select('*')
    .eq('status', 'IN_STOCK') // Only show in-stock trucks
    .not('published_at', 'is', null) // Only show published trucks (published_at is not null)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching Space Cab trucks:', error);
    return [];
  }

  // Filter for Space Cab trucks (case-insensitive, multiple possible fields)
  const spaceCabTrucks = (data || []).filter(truck => {
    const cabinValue = truck.cabin || truck.version_cabine || truck.type_cabine || truck.cabine_version || '';
    const cabinLower = cabinValue.toLowerCase();
    // Match "space cab" but NOT "super space cab"
    return cabinLower.includes('space cab') && !cabinLower.includes('super');
  });

  console.log('🚛 Space Cab Trucks Found:', spaceCabTrucks.length);
  console.log('🔍 Sample cabin values:', spaceCabTrucks.slice(0, 3).map(t => ({
    ref: t.sl_reference,
    cabin: t.cabin,
    version_cabine: t.version_cabine,
    type_cabine: t.type_cabine
  })));

  return spaceCabTrucks.slice(0, limit).map(transformTruckData);
}
