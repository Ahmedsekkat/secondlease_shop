'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TruckCard from '@/components/TruckCard';
import { getPublishedTrucks } from '@/lib/api';
import { useTruckDetailContent } from '@/hooks/useTruckDetailContent';
import { sharePDF, canShareFiles } from '@/lib/shareUtils';
import { downloadFicheTechnique as downloadPdf, hasFicheTechniquePdf } from '@/lib/utils/pdfMapping';
import { trackViewContent, trackLead, trackContact } from '@/lib/metaPixel';
import {
  ChevronLeft, ChevronRight, Download, Phone, Mail, MessageCircle,
  FileText, Settings, Calendar, Gauge, Star,
  CheckCircle, Heart, Share2, MapPin, Truck as TruckIcon, Send,
  DollarSign, Headphones, Shield, CreditCard
} from 'lucide-react';

export default function TruckDetailPage() {
  const params = useParams();
  const reference = params.reference as string;
  const t = useTruckDetailContent();
  
  const [truck, setTruck] = useState<any>(null);
  const [similarTrucks, setSimilarTrucks] = useState<any[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentSimilarIndex, setCurrentSimilarIndex] = useState(0);
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const [openSections, setOpenSections] = useState<{[key: string]: boolean}>({
    'Données d\'identification du véhicule': true,
    'Données générales du véhicule': true
  });
  const [showForm, setShowForm] = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [showStickyButton, setShowStickyButton] = useState(false);
  const [showMobileStickyButton, setShowMobileStickyButton] = useState(true);
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [offerFormData, setOfferFormData] = useState({
    nom_prenom: '',
    societe: '',
    ville: '',
    telephone: '',
    truck_reference: reference,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  useEffect(() => {
    loadTruckData();

    const handleScroll = () => {
      const shouldShowHeader = window.scrollY > 300;
      setShowStickyHeader(shouldShowHeader);
      
      const contactCard = document.getElementById('contact-card');
      if (contactCard) {
        const contactCardTop = contactCard.getBoundingClientRect().top;
        const shouldShowButton = window.scrollY > 600 && contactCardTop > 100;
        setShowStickyButton(shouldShowButton);
      } else {
        setShowStickyButton(window.scrollY > 600);
      }

      // Mobile sticky button logic - show after scrolling, hide when form is visible
      const formElement = document.getElementById('demande-offre-form');
      
      let showButton = false;
      
      if (formElement) {
        const formRect = formElement.getBoundingClientRect();
        
        // Hide button when form section is visible or user has scrolled to it
        // Form is considered "reached" when its top is within viewport or above
        const isFormReached = formRect.top <= window.innerHeight * 0.5;
        
        // Show button only after scrolling past initial content (500px) and before reaching form
        showButton = window.scrollY > 500 && !isFormReached;
      }
      
      setShowMobileStickyButton(showButton);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reference]);

  const loadTruckData = async () => {
    try {
      const response = await fetch(`/api/trucks/${reference}`);
      
      if (!response.ok) {
        console.error('Truck not found:', response.status);
        setTruck(getMockTruck());
        return;
      }
      
      const data = await response.json();
      const formattedTruck = formatTruckData(data);
      setTruck(formattedTruck);
      
      // Track ViewContent event for Meta Pixel
      trackViewContent(
        `${formattedTruck.marque} ${formattedTruck.modele} - ${reference}`,
        'Truck Detail',
        formattedTruck.price
      );
      
      // Load similar trucks (same brand, exclude current truck)
      const allTrucks = await getPublishedTrucks();
      const similar = allTrucks
        .filter(t => t.marque === formattedTruck.marque && t.sl_reference !== reference)
        .slice(0, 4);
      setSimilarTrucks(similar);
    } catch (error) {
      console.error('Error loading truck:', error);
      setTruck(getMockTruck());
    }
  };

  const getMockTruck = () => ({
    reference: reference,
    marque: 'SCANIA',
    modele: 'R490 4X2',
    titre: 'Tracteur routier',
    description: 'Full-Air Manual Retarder 2xTanks Standklima Xenon Navi Euro 6',
    price: 19400,
    annee: 2016,
    kilometrage: 930994,
    puissance: 490,
    configuration: '4X2',
    transmission: 'Manual',
    euro: 'Euro 6',
    type_cabine: 'Topline CR19',
    couleur: 'Blanc',
    status: 'IN_STOCK',
    images: ['https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200'],
    caracteristiques: {
      'Informations générales': {
        'Marque': 'SCANIA',
        'Modèle': 'R490',
        'Année': '2016',
        'Kilométrage': '930,994 km',
        'Configuration': '4X2'
      }
    }
  });

  const formatTruckData = (data: any) => ({
    reference: data.sl_reference || reference,
    marque: data.marque,
    modele: data.modele,
    titre: data.title || 'Tracteur routier',
    description: data.description || '',
    price: data.price,
    annee: data.annee,
    kilometrage: data.kilometrage,
    puissance: data.puissance,
    configuration: data.configuration_daxe || data.configuration_axe || data.configuration,
    transmission: data.transmission,
    euro: data.euro || 'Euro 6',
    type_cabine: data.type_cabine || data.cabine,
    couleur: data.couleur || data.color,
    status: data.status || 'IN_STOCK',
    mec: data.mec,
    configuration_axe: data.configuration_daxe || data.configuration_axe,
    version_cabine: data.version_cabine,
    images: data.images || ['https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200'],
    caracteristiques: data.caracteristiques || {
      'Données d\'identification du véhicule': {
        ...(data.reference_siteweb && { 'Référence': data.reference_siteweb }),
        ...(data.serie && { 'Série': data.serie }),
        ...(data.type_moteur && { 'Type de moteur': data.type_moteur }),
        ...(data.emissions_gaz_echapp && { 'Émissions gaz échapp.': data.emissions_gaz_echapp }),
        ...(data.kilometrage && { 'Kilométrage': `${data.kilometrage?.toLocaleString()} km` }),
        ...(data.configuration_axe && { 'Configuration d\'axe': data.configuration_axe }),
        ...(data.version_cabine && { 'Version de la cabine': data.version_cabine }),
        ...(data.mec && { 'MEC': data.mec })
      },
      'Données générales du véhicule': {
        'Marque': data.marque,
        'Modèle': data.modele,
        ...(data.puissance && { 'Puissance de moteur': data.puissance }),
        ...(data.version_moteur_base && { 'Version moteur de base': data.version_moteur_base }),
        ...(data.type_vehicule && { 'Type': data.type_vehicule }),
        ...(data.cabine_version && { 'La cabine version': data.cabine_version }),
        ...(data.vehicle_type && { 'Vehicle type': data.vehicle_type }),
        ...(data.base_roue && { 'Base de roue': data.base_roue }),
        ...(data.mode_eco && { 'Mode Eco': data.mode_eco ? 'Oui' : 'Non' })
      },
      'Suite des caractéristiques': {
        ...(data.niveau_bruit_externe && { 'Niveau de bruit externe': data.niveau_bruit_externe }),
        ...(data.exigences_obd && { 'Exigences OBD': data.exigences_obd }),
        ...(data.ralentisseur_moteur && { 'Ralentisseur moteur': data.ralentisseur_moteur }),
        ...(data.taille_pneu_essieu_avant_1 && { 'Taille pneu essieu avant 1': data.taille_pneu_essieu_avant_1 }),
        ...(data.taille_pneu_arriere_1 && { 'Taille de pneu arrière 1': data.taille_pneu_arriere_1 }),
        ...(data.version && { 'Version': data.version }),
        ...(data.gearbox_control && { 'Gearbox control': data.gearbox_control }),
        ...(data.aebs_installation_height && { 'AEBS Installation Height': data.aebs_installation_height }),
        ...(data.number_of_axes && { 'Number of axes': data.number_of_axes })
      },
      'Châssis': {
        ...(data.reservoire_capacite && { 'Réservoir carburant': data.reservoire_capacite }),
        ...(data.code_couleur_chassis && { 'Code Couleur châssis': data.code_couleur_chassis }),
        ...(data.position_dpf_scr && { 'Position DPF/SCR': data.position_dpf_scr }),
        ...(data.member_height && { 'Member height': data.member_height })
      },
      'Essieu avant': {
        ...(data.type_essieu_avant_1 && { 'Type de essieu Avant 1': data.type_essieu_avant_1 }),
        ...(data.type_ressort_avant && { 'Type de ressort avant': data.type_ressort_avant })
      },
      'Essieu arrière': {
        ...(data.numero_essieu_arriere_1 && { 'Numéro Essieu Arrière 1': data.numero_essieu_arriere_1 }),
        ...(data.type_essieu_arriere && { 'Type de essieu Arrière': data.type_essieu_arriere }),
        ...(data.rapport_essieu_arriere && { 'Rapport essieu arrière': data.rapport_essieu_arriere }),
        ...(data.type_ressort_arriere && { 'Type de ressort arrière': data.type_ressort_arriere })
      },
      'Transmission': {
        ...(data.type_boite_vitesses && { 'Type boite de vitesses': data.type_boite_vitesses }),
        ...(data.fournisseur_boite_vitesses && { 'Fournisseur boîte de vitesses': data.fournisseur_boite_vitesses }),
        ...(data.type_boite_vitesses_pdf && { 'Type boite de vitesses PDF': data.type_boite_vitesses_pdf }),
        ...(data.type_retardeur && { 'Type de Retardeur': data.type_retardeur }),
        ...(data.rapport_bdv && { 'Rapport de BDV': data.rapport_bdv })
      },
      'Boîtier de direction': {
        ...(data.numero_volant_serrure && { 'N° volant serrure': data.numero_volant_serrure }),
        ...(data.circuit_direction && { 'Circuit de direction': data.circuit_direction })
      },
      'Cabine': {
        ...(data.code_couleur_cabine && { 'Code Couleur cabine': data.code_couleur_cabine }),
        ...(data.type_cabine && { 'Type de cabine': data.type_cabine }),
        ...(data.type_couchette_superieure && { 'Type couchette supérieure': data.type_couchette_superieure }),
        ...(data.conditionneur && { 'Conditionneur': data.conditionneur }),
        ...(data.couchette && { 'Couchette': data.couchette ? 'Oui' : 'Non' })
      },
      'Circuit électrique': {
        ...(data.conector_corserie && { 'Conector corserie': data.conector_corserie }),
        ...(data.body_sign_warnings && { 'Body sign & warnings': data.body_sign_warnings }),
        ...(data.esc_con_version && { 'ESC con version': data.esc_con_version })
      }
    }
  });

  const downloadFicheTechnique = () => {
    if (!truck?.version_cabine) {
      alert('Fiche technique non disponible pour ce camion');
      return;
    }

    if (!hasFicheTechniquePdf(truck.version_cabine)) {
      alert(`Fiche technique non disponible pour ${truck.version_cabine}`);
      return;
    }

    downloadPdf(truck.version_cabine, truck.reference);
  };

  const shareFicheTechnique = async () => {
    // For now, just download the PDF
    // Sharing pre-made PDFs requires fetching them first
    downloadFicheTechnique();
  };

  const scrollToForm = () => {
    const formElement = document.getElementById('demande-offre-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Focus on first input after scroll
      setTimeout(() => {
        const firstInput = formElement.querySelector('input');
        firstInput?.focus();
      }, 500);
    }
  };

  const handleOfferFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setOfferFormData({
      ...offerFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleOfferFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...offerFormData,
          source: 'form',
          status: 'PAS_ENCORE',
          created_at: new Date().toISOString()
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        
        // Track Lead event for Meta Pixel
        trackLead(`Demande d'offre - ${truck?.marque} ${truck?.modele} - ${reference}`, truck?.price);
        
        setOfferFormData({
          nom_prenom: '',
          societe: '',
          ville: '',
          telephone: '',
          truck_reference: reference,
          message: ''
        });
        // Scroll to success message
        window.scrollTo({ top: document.getElementById('demande-offre-form')?.offsetTop || 0, behavior: 'smooth' });
      } else {
        setError(result.details || result.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Demande envoyée!');
  };

  if (!truck) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#AE0508] mx-auto"></div>
            <p className="mt-4 text-gray-600">Chargement...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section with Image Gallery */}
      <div className="w-full bg-white pt-16 md:pt-20">
        <div className="w-full max-w-[1600px] mx-auto px-4 md:px-10 py-4 md:py-6">
          
          {/* Breadcrumb */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Link href="/" className="hover:text-[#AE0508]">Accueil</Link>
              <ChevronRight className="h-4 w-4" />
              <Link href="/trucks" className="hover:text-[#AE0508]">Camions</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-[#AE0508] font-medium">{truck.reference}</span>
            </div>
          </div>

          {/* Sold Banner */}
          {truck.status === 'SOLD' && (
            <div className="mb-6 bg-white border border-gray-200 rounded-lg p-4 md:p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full border-2 border-[#B20C0F] flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-[#B20C0F]" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg md:text-xl font-bold text-gray-900">
                      Ce camion a été vendu
                    </h2>
                    <p className="text-sm text-gray-600">
                      Ce véhicule n'est plus disponible. Découvrez nos camions similaires ci-dessous.
                    </p>
                  </div>
                </div>
                <a 
                  href="#similar-trucks"
                  className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-[#B20C0F] text-white text-sm font-medium hover:bg-[#8B0000] transition-colors rounded-lg whitespace-nowrap"
                >
                  <TruckIcon className="h-4 w-4" />
                  Voir les camions similaires
                </a>
              </div>
            </div>
          )}

          {/* 2-Column Layout: Left (Info) + Right (Images) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            
            {/* Left Column - Truck Info - Order 2 on mobile, Order 1 on desktop */}
            <div className="space-y-4 sm:space-y-6 lg:sticky lg:top-24 lg:self-start order-2 lg:order-1">
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-medium text-[#8B0000] mb-2 sm:mb-3 leading-tight">
                  {truck.titre || `${truck.marque} ${truck.modele}`}
                </h1>
                {truck.description && (
                  <p className="text-gray-700 text-sm font-normal leading-relaxed">{truck.description}</p>
                )}
              </div>

              {/* Key Specs Grid */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                <div className="border border-[#B20C0F] rounded-lg p-3 sm:p-4 bg-white">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <Gauge className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#B20C0F]" />
                    <span className="text-[10px] sm:text-xs text-[#B20C0F] font-normal">Kilométrage</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-gray-900">{truck.kilometrage?.toLocaleString()}km</p>
                </div>

                <div className="border border-[#B20C0F] rounded-lg p-3 sm:p-4 bg-white">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#B20C0F]" />
                    <span className="text-[10px] sm:text-xs text-[#B20C0F] font-normal">Date d'immatriculation</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-gray-900">{truck.mec || truck.annee}</p>
                </div>

                <div className="border border-[#B20C0F] rounded-lg p-3 sm:p-4 bg-white">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <Settings className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#B20C0F]" />
                    <span className="text-[10px] sm:text-xs text-[#B20C0F] font-normal">Puissance</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-gray-900">{truck.puissance} HP</p>
                </div>

                <div className="border border-[#B20C0F] rounded-lg p-3 sm:p-4 bg-white">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                    <TruckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#B20C0F]" />
                    <span className="text-[10px] sm:text-xs text-[#B20C0F] font-normal">Configuration</span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-gray-900">{truck.configuration}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  onClick={scrollToForm}
                  className="w-full sm:flex-1 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-green-500 to-green-600 text-white text-sm sm:text-base font-bold text-center hover:from-green-600 hover:to-green-700 transition-all duration-300 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 animate-pulse"
                >
                  Contactez-nous
                </button>
                {/* Show download button only if PDF is available for this cabin version */}
                {hasFicheTechniquePdf(truck.version_cabine) && (
                  <button
                    onClick={downloadFicheTechnique}
                    className="flex flex-1 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-[#B20C0F] border border-[#B20C0F] text-white text-sm sm:text-base font-medium hover:bg-[#8B0000] transition-colors rounded-lg items-center justify-center gap-2"
                  >
                    Telecharger fiche technique
                  </button>
                )}
              </div>
            </div>

            {/* Right Column - Image Gallery - Order 1 on mobile, Order 2 on desktop */}
            <div className="space-y-3 sm:space-y-4 order-1 lg:order-2">
              {/* Main Image */}
              <div className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={truck.images[currentImageIndex]}
                  alt={`${truck.marque} ${truck.modele}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation Arrows */}
                {truck.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? truck.images.length - 1 : prev - 1))}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-black/40 backdrop-blur-sm hover:bg-black/60 rounded transition-all"
                    >
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </button>
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === truck.images.length - 1 ? 0 : prev + 1))}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-black/40 backdrop-blur-sm hover:bg-black/60 rounded transition-all"
                    >
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 px-2 sm:px-3 py-0.5 sm:py-1 bg-black/70 text-white text-xs sm:text-sm rounded-full">
                  {currentImageIndex + 1} / {truck.images.length}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {truck.images.length > 1 && (
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {truck.images.slice(0, 4).map((image: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                        currentImageIndex === index ? 'border-[#8B0000]' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {index === 3 && truck.images.length > 4 && (
                        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                          <span className="text-white text-2xl font-bold">+{truck.images.length - 4}</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      {truck && (
        <div className="w-full px-4 md:px-10 py-8 md:py-12">

          {/* Characteristics Section - 2 Column Layout */}
          <div className="max-w-[1600px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 lg:divide-x lg:divide-gray-200">
              
              {/* Left Column - Characteristics (2/3) */}
              <div className="lg:col-span-2 space-y-4 lg:pr-8 lg:sticky lg:top-24 lg:self-start">
                <h2 className="text-xl font-medium text-gray-900 flex items-center gap-2">
                  <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                  Caractéristiques Generel
                </h2>
                
                {Object.entries(truck.caracteristiques)
                  .slice(0, showAllFeatures ? undefined : 6)
                  .map(([category, specs]: [string, any]) => {
                  const isOpen = openSections[category] || false;
                  
                  return (
                    <div key={category} className="bg-gray-50 rounded-lg">
                      <button
                        onClick={() => setOpenSections(prev => ({ ...prev, [category]: !prev[category] }))}
                        className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
                      >
                        <h3 className="text-base font-normal text-gray-900">{category}</h3>
                        <ChevronRight className={`h-5 w-5 text-gray-600 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-5 pb-5">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-3 border-t border-gray-200">
                            {Object.entries(specs).map(([key, value]) => (
                              <div key={key} className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">{key}</span>
                                <span className="text-sm font-medium text-gray-900">{value as string}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right Column - Sidebar (1/3) */}
              <div className="lg:col-span-1 space-y-6 lg:pl-8">
                
                {/* À Propos de Second Lease */}
                <div className="bg-white rounded-lg p-6">
                  <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                    À Propos de Second Lease
                  </h2>
                  <div className="text-sm text-gray-700 leading-relaxed mb-3 space-y-3">
                    <p>
                      Chez Second Lease, nous proposons une sélection professionnelle de tracteurs routiers Euro 6, configurés en 4x2, parfaitement adaptés au transport national, au transport international (TIR) et aux longues distances vers l'Afrique.
                    </p>
                    
                    {showFullAbout && (
                      <>
                        <p>
                          Chaque camion est soigneusement préparé dans nos ateliers multimarques TRP, avec un contrôle complet, un diagnostic avancé et une garantie assurant une fiabilité maximale pour votre activité.
                        </p>
                        <p>
                          Pensé pour les transporteurs marocains, les entrepreneurs qui démarrent, et les gestionnaires de flotte, Second Lease met à votre disposition des camions fiables, puissants et optimisés pour le rendement.
                        </p>
                        <p>
                          Le tracteur Euro 6 4x2 est reconnu pour sa faible consommation, son moteur MX-13, sa tenue de route exceptionnelle et sa capacité à assurer des trajets exigeants : autoroutes nationales, corridors logistiques, routes africaines, zones portuaires (Tanger Med, Nador West Med, Agadir) et liaisons Maroc–Europe.
                        </p>
                        <p>
                          Nous proposons des solutions de crédit camion, leasing camion, financement flexible, ainsi que des options de paiement adaptées aux besoins du B2B. Avec Second Lease, vous pouvez renforcer ou renouveler votre flotte poids lourd, optimiser vos opérations logistiques et bénéficier d'un accompagnement complet : conseil dans le choix du camion, comparaison technique, gestion de flotte, suivi atelier, entretien multimarque.
                        </p>
                        <p>
                          Chaque camion disponible chez Second Lease bénéficie d'un diagnostic complet, d'une préparation mécanique minutieuse, d'un service après-vente multimarque, et de l'accès à plus de 80 000 références TRP Parts. Nos équipes vous accompagnent pour choisir le modèle adapté à votre activité : transport frigorifique, TIR, Africa logistics, transport national, livraison longue distance ou renforcement de flotte.
                        </p>
                        <p>
                          Grâce à notre présence à Tanger, Kénitra, Casablanca, Nador, Agadir et bientôt Dakhla, nous couvrons les principaux axes du transport routier au Maroc. Second Lease se positionne comme un partenaire de confiance, offrant des tracteurs routiers prêts à travailler, avec garantie, fiabilité, options de financement, et un support continu pour aider les transporteurs à réussir et à développer leurs projets.
                        </p>
                        <p>
                          Découvrez nos tracteurs Euro 6 – 4x2 disponibles dès maintenant et choisissez un camion performant, robuste et parfaitement préparé pour le national, l'international, et les routes africaines. Avec Second Lease, vous bénéficiez d'un camion fiable, d'un service professionnel, et d'un accompagnement complet pour faire avancer votre entreprise.
                        </p>
                      </>
                    )}
                  </div>
                  <button 
                    onClick={() => setShowFullAbout(!showFullAbout)}
                    className="text-sm text-[#B20C0F] font-normal hover:underline"
                  >
                    {showFullAbout ? 'Lire moins' : 'Lire plus'}
                  </button>
                </div>

                {/* Nos Aventage */}
                <div className="bg-white rounded-lg p-6">
                  <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                    <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                    Nos Avantages
                  </h2>
                  <div className="space-y-3">
                    <div className="bg-[#B20C0F] text-white px-4 py-3 rounded-lg text-sm font-normal flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Réduction du coût d'acquisition</span>
                    </div>
                    <div className="bg-[#B20C0F] text-white px-4 py-3 rounded-lg text-sm font-normal flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      <span>Garantie sur la chaîne cinématique</span>
                    </div>
                    <div className="bg-[#B20C0F] text-white px-4 py-3 rounded-lg text-sm font-normal flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      <span>Solutions de financement</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      )}

      {/* Similar Vehicles - Véhicules similaires */}
      {similarTrucks.length > 0 && (
        <div className="w-full px-4 md:px-10 py-8 md:py-12 bg-white">
          <div className="max-w-[1600px] mx-auto">
            <h2 className="text-xl sm:text-2xl font-medium text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#B20C0F]" />
              Véhicules similaires
            </h2>

            {/* Mobile: Slider, Desktop: Grid */}
            {/* Mobile Slider */}
            <div className="md:hidden overflow-hidden">
              <div className="relative">
                <TruckCard truck={similarTrucks[currentSimilarIndex]} />
              </div>
            </div>

            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
              {similarTrucks.map((similarTruck) => (
                <TruckCard key={similarTruck.id} truck={similarTruck} />
              ))}
            </div>

            {/* Progress Indicators and Navigation Arrows - Mobile Only */}
            <div className="flex md:hidden items-center justify-between mt-6">
              {/* Progress Indicators - Left */}
              <div className="flex gap-2">
                {similarTrucks.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSimilarIndex(index)}
                    className={`h-1 rounded-full transition-all ${
                      index === currentSimilarIndex 
                        ? 'w-8 bg-[#B20C0F]' 
                        : 'w-4 bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows - Right */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentSimilarIndex(Math.max(0, currentSimilarIndex - 1))}
                  disabled={currentSimilarIndex === 0}
                  className="p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-[#B20C0F] hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-900" />
                </button>
                <button
                  onClick={() => setCurrentSimilarIndex(Math.min(similarTrucks.length - 1, currentSimilarIndex + 1))}
                  disabled={currentSimilarIndex >= similarTrucks.length - 1}
                  className="p-2 sm:p-3 rounded-xl sm:rounded-2xl border-2 border-[#B20C0F] hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-gray-900" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact CTA Banner */}
      <div className="w-full px-3 sm:px-4 md:px-10 py-6 sm:py-8 md:py-12">
        <div className="max-w-[1600px] mx-auto">
          <div 
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-cover bg-center h-24 sm:h-32 md:h-40"
            style={{
              backgroundImage: "linear-gradient(rgba(178, 12, 15, 0.85), rgba(178, 12, 15, 0.85)), url('/hero-truck-bg.jpg')"
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
              <div className="text-center">
                <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-medium text-white leading-tight">
                  Remplissez le formulaire et notre équipe vous contactera avant 24h
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demande d'offre Form Section */}
      <div id="demande-offre-form" className="w-full px-3 sm:px-4 md:px-10 py-8 sm:py-12 md:py-16 bg-white">
        <div className="max-w-[1600px] mx-auto">
          
          {/* Success Message */}
          {isSuccess && (
            <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-green-900 text-lg mb-2">
                    Demande envoyée avec succès !
                  </h3>
                  <p className="text-green-800 text-sm">
                    Merci pour votre demande. Notre équipe commerciale vous contactera dans les 24 heures pour discuter de votre projet et vous proposer une offre personnalisée.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Véhicule Sélectionné Card - Before Form - Mobile Only (Picture 1) */}
          <div className="md:hidden mb-6 sm:mb-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6">
              <div className="flex items-center gap-4">
                {/* Truck Image */}
                <div className="w-24 h-20 sm:w-32 sm:h-24 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                  {truck.images && truck.images.length > 0 ? (
                    <img 
                      src={truck.images[0]} 
                      alt={`${truck.marque} ${truck.modele}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <TruckIcon className="h-10 w-10 text-gray-300" />
                    </div>
                  )}
                </div>

                {/* Truck Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-[#B20C0F] mb-1 truncate">
                    {truck.marque} {truck.annee || '2020'} {truck.modele} - {truck.titre}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3">
                    Référence: {truck.reference}
                  </p>
                  
                  {/* Stats Grid - 2x2 with Icons */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Gauge className="h-4 w-4 text-[#B20C0F]" />
                      <span className="text-[#B20C0F] text-xs">Kilométrage</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Calendar className="h-4 w-4 text-[#B20C0F]" />
                      <span className="text-[#B20C0F] text-xs">Date d'immatriculation</span>
                    </div>
                    <div className="font-semibold text-gray-900">{truck.kilometrage?.toLocaleString()}km</div>
                    <div className="font-semibold text-gray-900">{truck.mec || truck.annee || '15/05/2020'}</div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Settings className="h-4 w-4 text-[#B20C0F]" />
                      <span className="text-[#B20C0F] text-xs">Puissance</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <TruckIcon className="h-4 w-4 text-[#B20C0F]" />
                      <span className="text-[#B20C0F] text-xs">Configuration</span>
                    </div>
                    <div className="font-semibold text-gray-900">{truck.puissance} HP</div>
                    <div className="font-semibold text-gray-900">{truck.configuration}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Split Layout: Form (70%) + Truck Card (30%) */}
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:divide-x lg:divide-gray-200">
            
            {/* Left Side - Form (70%) */}
            <div className="w-full lg:w-[70%] lg:pr-8">
              
              {/* Picture 2 - Removed completely */}

              <div className="bg-white p-4 sm:p-6 lg:p-8">
                <h2 className="text-xl sm:text-2xl font-medium text-gray-900 mb-4 sm:mb-6 flex items-center gap-2">
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#B20C0F]" />
                  Demande d'offre
                </h2>

                <form onSubmit={handleOfferFormSubmit} className="space-y-6">
                  {/* Nom et Prénom */}
                  <div>
                    <label htmlFor="nom_prenom" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom et Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="nom_prenom"
                      name="nom_prenom"
                      value={offerFormData.nom_prenom}
                      onChange={handleOfferFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="Votre nom complet"
                    />
                  </div>

                  {/* Nom de la Société */}
                  <div>
                    <label htmlFor="societe" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom de la Société <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="societe"
                      name="societe"
                      value={offerFormData.societe}
                      onChange={handleOfferFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>

                  {/* Ville */}
                  <div>
                    <label htmlFor="ville" className="block text-sm font-semibold text-gray-700 mb-2">
                      Ville <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="ville"
                      name="ville"
                      value={offerFormData.ville}
                      onChange={handleOfferFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="Votre ville"
                    />
                  </div>

                  {/* Téléphone */}
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Numéro de Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={offerFormData.telephone}
                      onChange={handleOfferFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </div>

                  {/* Message (Optional) */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message ou Besoins Spécifiques (Optionnel)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={offerFormData.message}
                      onChange={handleOfferFormChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all resize-none text-sm"
                      placeholder="Décrivez vos besoins spécifiques ou posez vos questions..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-[#AE0508] text-white font-bold hover:bg-[#8B0000] transition-all duration-300 shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Envoyer ma Demande
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe commerciale.
                  </p>
                </form>
              </div>
            </div>

            {/* Right Side - Truck Card (30%) - Hidden on Mobile */}
            <div className="hidden lg:block w-full lg:w-[30%] lg:pl-8">
              <div className="bg-white overflow-hidden sticky top-24">
                <h3 className="text-lg font-medium text-gray-900 mb-6 flex items-center gap-2">
                  <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                  Véhicule Sélectionné
                </h3>
                
                {/* Truck Image */}
                <div className="relative h-64 bg-gray-100 rounded-2xl overflow-hidden mb-6">
                  {truck.images?.[0] ? (
                    <img
                      src={truck.images[0]}
                      alt={truck.titre || truck.marque}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <TruckIcon className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  {truck.status === 'IN_STOCK' && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                      EN STOCK
                    </div>
                  )}
                </div>

                {/* Truck Details */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-2">
                      {truck.titre || `${truck.marque} ${truck.modele}`}
                    </h4>
                    <p className="text-sm text-[#B20C0F] mb-4">
                      Référence: {truck.reference}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {truck.description || "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."}
                    </p>
                  </div>

                  {/* Key Specs - Bordered Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                    <div className="border border-red-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Gauge className="h-5 w-5 text-[#B20C0F]" />
                        <span className="text-sm text-[#B20C0F] font-medium">Kilométrage</span>
                      </div>
                      <p className="text-xl font-normal text-gray-900">{truck.kilometrage?.toLocaleString() || '0'}km</p>
                    </div>
                    
                    <div className="border border-red-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="h-5 w-5 text-[#B20C0F]" />
                        <span className="text-sm text-[#B20C0F] font-medium">Date d'immatriculation</span>
                      </div>
                      <p className="text-xl font-normal text-gray-900">{truck.mec || truck.annee || 'N/A'}</p>
                    </div>
                    
                    <div className="border border-red-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Settings className="h-5 w-5 text-[#B20C0F]" />
                        <span className="text-sm text-[#B20C0F] font-medium">Puissance</span>
                      </div>
                      <p className="text-xl font-normal text-gray-900">{truck.puissance || 'N/A'}</p>
                    </div>
                    
                    <div className="border border-red-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <TruckIcon className="h-5 w-5 text-[#B20C0F]" />
                        <span className="text-sm text-[#B20C0F] font-medium">Configuration</span>
                      </div>
                      <p className="text-xl font-normal text-gray-900">{truck.configuration || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Mobile Sticky Contact Button - Only visible on mobile when not at form */}
      {showMobileStickyButton && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden animate-slide-up">
          <div className="bg-gradient-to-t from-white via-white to-transparent pt-4 pb-safe">
            <div className="px-4 pb-4">
              <button
                onClick={scrollToForm}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white text-lg font-bold text-center hover:from-green-600 hover:to-green-700 transition-all duration-300 rounded-xl shadow-2xl flex items-center justify-center gap-3 active:scale-95"
              >
                <MessageCircle className="h-6 w-6" />
                Contactez-nous
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
