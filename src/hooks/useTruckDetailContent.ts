import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getPageContent } from '@/lib/api/pageContent';

export interface TruckDetailContent {
  // Hero section
  requestQuote: string;
  contactUs: string;
  
  // Specs section
  characteristics: string;
  showAll: string;
  showLess: string;
  
  // Contact card
  interestedTitle: string;
  interestedDesc: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  messagePlaceholder: string;
  sendRequest: string;
  
  // Similar vehicles
  similarVehicles: string;
  similarAvailable: string;
  soldMessage: string;
  
  // Actions
  downloadPDF: string;
  shareVehicle: string;
  addToFavorites: string;
  
  // Status
  available: string;
  sold: string;
  reserved: string;
  
  // Specs labels
  year: string;
  mileage: string;
  power: string;
  configuration: string;
  fuelType: string;
  transmission: string;
  color: string;
  location: string;
}

const defaultContent: TruckDetailContent = {
  requestQuote: 'Demander un devis',
  contactUs: 'Contactez-nous',
  characteristics: 'Caractéristiques',
  showAll: 'Voir toutes les caractéristiques',
  showLess: 'Voir moins',
  interestedTitle: 'Intéressé par ce véhicule?',
  interestedDesc: 'Remplissez le formulaire ci-dessous et nous vous contacterons rapidement',
  fullName: 'Nom complet',
  email: 'Email',
  phone: 'Téléphone',
  company: 'Entreprise',
  message: 'Message',
  messagePlaceholder: 'Parlez-nous de vos besoins...',
  sendRequest: 'Envoyer la demande',
  similarVehicles: 'Véhicules similaires',
  similarAvailable: 'Camions Similaires Disponibles',
  soldMessage: 'Ce véhicule a été vendu. Découvrez nos autres camions disponibles.',
  downloadPDF: 'Télécharger PDF',
  shareVehicle: 'Partager',
  addToFavorites: 'Ajouter aux favoris',
  available: 'Disponible',
  sold: 'Vendu',
  reserved: 'Réservé',
  year: 'Année',
  mileage: 'Kilométrage',
  power: 'Puissance',
  configuration: 'Configuration',
  fuelType: 'Carburant',
  transmission: 'Transmission',
  color: 'Couleur',
  location: 'Localisation'
};

export function useTruckDetailContent(): TruckDetailContent {
  const [content, setContent] = useState<TruckDetailContent>(defaultContent);
  const params = useParams();
  const locale = (params.locale as string) || 'fr';

  useEffect(() => {
    loadContent();
  }, [locale]);

  const loadContent = async () => {
    try {
      console.log('📄 Loading truck detail content for locale:', locale);
      const data = await getPageContent('truck_detail', locale);
      
      if (data && data.length > 0) {
        const section = data.find((s: any) => s.section_name === 'truck_detail_labels');
        if (section?.content) {
          console.log('✅ Loaded truck detail content:', section.content);
          setContent({
            ...defaultContent,
            ...section.content
          });
        }
      } else {
        console.warn('⚠️ No truck detail content found, using defaults');
      }
    } catch (error) {
      console.error('❌ Error loading truck detail content:', error);
    }
  };

  return content;
}
