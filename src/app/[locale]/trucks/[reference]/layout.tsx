import { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

interface Props {
  params: Promise<{ reference: string; locale: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { reference } = await params;

  try {
    // Fetch truck data from Supabase - check both sl_reference and reference fields
    let truck = null;
    
    // Try sl_reference first
    const { data: truckBySL } = await supabase
      .from('trucks')
      .select('*')
      .eq('sl_reference', reference)
      .eq('status', 'published')
      .single();
    
    if (truckBySL) {
      truck = truckBySL;
    } else {
      // Fallback to reference field
      const { data: truckByRef } = await supabase
        .from('trucks')
        .select('*')
        .eq('reference', reference)
        .eq('status', 'published')
        .single();
      
      truck = truckByRef;
    }

    if (!truck) {
      return {
        title: 'Camion Non Trouvé | Second Lease',
        description: 'Le camion que vous recherchez n\'est pas disponible.',
      };
    }

    // Generate dynamic meta description using the template
    const brand = truck.marque || truck.brand || 'DAF';
    const model = truck.modele || truck.model || '';
    const year = truck.annee || truck.year || '';

    const title = `${brand} ${model} ${year} - ${reference} | Second Lease`;
    const description = `Découvrez le camion ${brand} ${model} ${year ? year : ''} au Maroc avec Second Lease, un camion ${brand} performant et fiable pour les professionnels du transport longue distance.`.trim().replace(/\s+/g, ' ');

    // Generate keywords based on meta description (NO "occasion" or "used" keywords)
    const keywords = [
      // Brand and model specific
      `${brand} ${model}`,
      `${brand} ${model} ${year}`,
      `camion ${brand} ${model}`,
      `${brand} maroc`,
      `${brand} premium maroc`,
      
      // Performance and reliability (from meta description)
      `camion ${brand} performant`,
      `camion ${brand} fiable`,
      `${brand} performant maroc`,
      `${brand} fiable maroc`,
      
      // Professional and long-distance transport (from meta description)
      'transport longue distance maroc',
      'camion professionnel maroc',
      'camion transport professionnel',
      'poids lourd longue distance',
      'camion longue distance',
      'camion premium maroc',
      
      // General truck keywords (premium positioning)
      'camion maroc',
      'poids lourd maroc',
      'truck maroc',
      'véhicule utilitaire maroc',
      'camion premium',
      'poids lourd premium',
      
      // Second Lease brand
      'second lease maroc',
      'second lease camion',
      'second lease truck',
      
      // Location-based (premium positioning)
      'camion tanger',
      'camion casablanca',
      'camion rabat',
      'poids lourd tanger',
      'poids lourd casablanca',
    ].filter(Boolean);

    return {
      title,
      description,
      keywords,
      openGraph: {
        title,
        description,
        type: 'website',
        url: `https://secondlease.ma/trucks/${reference}`,
        images: truck.images && truck.images.length > 0
          ? [
              {
                url: truck.images[0],
                width: 1200,
                height: 630,
                alt: `${brand} ${model} ${year} - ${reference}`,
              },
            ]
          : [],
        siteName: 'Second Lease',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: truck.images && truck.images.length > 0 ? [truck.images[0]] : [],
      },
      alternates: {
        canonical: `https://secondlease.ma/trucks/${reference}`,
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  } catch (error) {
    console.error('Error generating truck metadata:', error);
    return {
      title: 'Camion d\'Occasion | Second Lease',
      description: 'Découvrez nos camions d\'occasion premium au Maroc.',
    };
  }
}

export default function TruckDetailLayout({ children }: Props) {
  return <>{children}</>;
}
