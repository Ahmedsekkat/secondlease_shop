import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getPageContent } from '@/lib/api/pageContent';

interface TrucksHeroContent {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  resultsText: string;
}

interface TrucksFiltersContent {
  filtersTitle: string;
  sortTitle: string;
  filterButton: string;
  sortButton: string;
  clearAll: string;
  showMore: string;
  showLess: string;
  brand: string;
  model: string;
  cabinVersion: string;
  enginePower: string;
  fuelTank: string;
  sortOptions: {
    recent: string;
    priceAsc: string;
    priceDesc: string;
    yearDesc: string;
    yearAsc: string;
    kmAsc: string;
    kmDesc: string;
  };
}

interface TrucksResultsContent {
  noResults: string;
  noResultsDesc: string;
  loading: string;
  page: string;
  of: string;
  previous: string;
  next: string;
}

interface TruckCardContent {
  inStock: string;
  reserved: string;
  sold: string;
  maintenance: string;
  mileage: string;
  standard: string;
  configuration: string;
  power: string;
  viewDetails: string;
  reference: string;
  defaultDescription: string;
}

export interface TrucksPageContent {
  hero: TrucksHeroContent;
  filters: TrucksFiltersContent;
  results: TrucksResultsContent;
  card: TruckCardContent;
}

// Default French content
const defaultContent: TrucksPageContent = {
  hero: {
    title: 'Trouvez votre camion Second Lease',
    subtitle: 'Découvrez notre sélection de camions d\'occasion premium',
    searchPlaceholder: 'Rechercher par référence, marque, modèle...',
    resultsText: 'véhicules disponibles'
  },
  filters: {
    filtersTitle: 'Filters',
    sortTitle: 'Sort',
    filterButton: 'Filter',
    sortButton: 'Sort',
    clearAll: 'Effacer tout',
    showMore: 'Voir plus',
    showLess: 'Voir moins',
    brand: 'Marque',
    model: 'Modèle',
    cabinVersion: 'Version de la cabine',
    enginePower: 'Puissance de moteur',
    fuelTank: 'Réservoir carburant',
    sortOptions: {
      recent: 'Plus Récents',
      priceAsc: 'Prix Croissant',
      priceDesc: 'Prix Décroissant',
      yearDesc: 'Année Récente',
      yearAsc: 'Année Ancienne',
      kmAsc: 'Kilométrage Croissant',
      kmDesc: 'Kilométrage Décroissant'
    }
  },
  results: {
    noResults: 'Aucun camion trouvé',
    noResultsDesc: 'Essayez d\'ajuster vos filtres',
    loading: 'Chargement des camions...',
    page: 'Page',
    of: 'sur',
    previous: 'Précédent',
    next: 'Suivant'
  },
  card: {
    inStock: 'En Stock',
    reserved: 'Réservé',
    sold: 'Vendu',
    maintenance: 'Maintenance',
    mileage: 'Kilométrage',
    standard: 'Norme',
    configuration: 'Configuration',
    power: 'Puissance',
    viewDetails: 'Voir détails',
    reference: 'Ref',
    defaultDescription: 'Véhicule professionnel de qualité'
  }
};

export function useTrucksPageContent(): TrucksPageContent {
  const [content, setContent] = useState<TrucksPageContent>(defaultContent);
  const params = useParams();
  const locale = (params.locale as string) || 'fr';

  useEffect(() => {
    loadContent();
  }, [locale]);

  const loadContent = async () => {
    try {
      console.log('📄 Loading trucks page content for locale:', locale);
      const data = await getPageContent('trucks', locale);
      
      if (data && data.length > 0) {
        const newContent: Partial<TrucksPageContent> = {};
        
        // Find and map each section
        const heroSection = data.find((s: any) => s.section_name === 'trucks_hero');
        if (heroSection?.content) {
          newContent.hero = heroSection.content;
          console.log('✅ Loaded hero content:', heroSection.content);
        }
        
        const filtersSection = data.find((s: any) => s.section_name === 'trucks_filters');
        if (filtersSection?.content) {
          newContent.filters = filtersSection.content;
          console.log('✅ Loaded filters content:', filtersSection.content);
        }
        
        const resultsSection = data.find((s: any) => s.section_name === 'trucks_results');
        if (resultsSection?.content) {
          newContent.results = resultsSection.content;
          console.log('✅ Loaded results content:', resultsSection.content);
        }
        
        const cardSection = data.find((s: any) => s.section_name === 'truck_card');
        if (cardSection?.content) {
          newContent.card = cardSection.content;
          console.log('✅ Loaded card content:', cardSection.content);
        }
        
        // Merge with defaults
        setContent({
          ...defaultContent,
          ...newContent
        });
      } else {
        console.warn('⚠️ No trucks page content found, using defaults');
      }
    } catch (error) {
      console.error('❌ Error loading trucks page content:', error);
    }
  };

  return content;
}
