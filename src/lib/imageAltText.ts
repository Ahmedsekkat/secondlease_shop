/**
 * SEO-Optimized Alt Text Generator for Truck Images
 * Uses keywords: second lease, euro 6, tracteur 4x2, crédit camion, garantie, etc.
 */

interface TruckData {
  brand?: string;
  model?: string;
  year?: number;
  reference?: string;
  type?: string;
  configuration?: string;
  city?: string;
}

/**
 * Generate SEO-friendly alt text for truck main image
 */
export function generateTruckAltText(truck: TruckData, imageType: 'main' | 'gallery' = 'main'): string {
  const parts: string[] = [];

  // Always start with "Tracteur" or truck type
  if (truck.configuration?.includes('4x2') || truck.configuration?.includes('4X2')) {
    parts.push('Tracteur routier 4x2');
  } else {
    parts.push('Camion');
  }

  // Add Euro 6 if applicable
  parts.push('Euro 6');

  // Add brand and model
  if (truck.brand) {
    parts.push(truck.brand);
  }
  if (truck.model) {
    parts.push(truck.model);
  }

  // Add year
  if (truck.year) {
    parts.push(truck.year.toString());
  }

  // Add Second Lease branding
  parts.push('Second Lease Maroc');

  // Add location-specific keywords
  if (truck.city) {
    parts.push(`disponible ${truck.city}`);
  } else {
    parts.push('avec garantie');
  }

  // Add credit/leasing keywords for main images
  if (imageType === 'main') {
    parts.push('crédit et leasing disponibles');
  }

  return parts.join(' - ');
}

/**
 * Generate alt text for specific truck image angles
 */
export function generateTruckImageAlt(
  truck: TruckData,
  angle: 'front' | 'side' | 'rear' | 'interior' | 'engine' | 'cabin' | 'general'
): string {
  const angleTexts: Record<string, string> = {
    front: 'vue avant',
    side: 'vue latérale',
    rear: 'vue arrière',
    interior: 'intérieur cabine',
    engine: 'moteur',
    cabin: 'cabine confort',
    general: 'vue générale',
  };

  const base = generateTruckAltText(truck, 'gallery');
  return `${base} - ${angleTexts[angle]}`;
}

/**
 * Generate alt text for city-specific truck images
 */
export function generateCityTruckAlt(truck: TruckData, city: string): string {
  const cityKeywords: Record<string, string> = {
    tanger: 'Tanger - port Tanger Med - transport international',
    kenitra: 'Kenitra - Atlantic Free Zone - transport national',
    nador: 'Nador - port Nador West Med - export import',
    agadir: 'Agadir - transport Sud-Nord - logistique',
    casablanca: 'Casablanca - plateforme Second Lease - showroom',
    dakhla: 'Dakhla - transport longue distance - Sud Maroc',
  };

  const base = generateTruckAltText({ ...truck, city }, 'main');
  const cityInfo = cityKeywords[city.toLowerCase()] || city;
  
  return `${base} - ${cityInfo}`;
}

/**
 * Generate alt text for transport type images
 */
export function generateTransportTypeAlt(truck: TruckData, transportType: string): string {
  const transportKeywords: Record<string, string> = {
    'national': 'transport national Maroc - Casablanca Tanger Rabat',
    'international': 'transport international Maroc-Europe - TIR Euro 6',
    'afrique': 'transport Afrique - corridor Maroc-Guinée - routes africaines',
    'longue_distance': 'transport longue distance - route nationale - autoroute',
    'plateau': 'camion plateau remorque - 40 tonnes - transport lourd',
  };

  const base = generateTruckAltText(truck, 'main');
  const transportInfo = transportKeywords[transportType] || transportType;
  
  return `${base} - ${transportInfo}`;
}

/**
 * Generate alt text for service/feature images
 */
export function generateServiceAlt(service: 'credit' | 'leasing' | 'garantie' | 'maintenance'): string {
  const serviceTexts: Record<string, string> = {
    credit: 'Crédit camion Maroc - financement poids lourd - simulation crédit - Second Lease',
    leasing: 'Leasing camion Maroc - leasing Euro 6 - paiement mensuel - Second Lease',
    garantie: 'Garantie camion fiable - garantie tracteur routier - service garantie poids lourd - Second Lease Maroc',
    maintenance: 'Service multimarque camion - entretien Euro 6 - TRP Parts Maroc - diagnostic poids lourd',
  };

  return serviceTexts[service];
}

/**
 * Generate alt text for fleet/B2B images
 */
export function generateFleetAlt(fleetSize?: number): string {
  const base = 'Renouvellement flotte camion - optimisation flotte poids lourd - partenaire transport B2B';
  
  if (fleetSize) {
    return `${base} - gestion flotte ${fleetSize} véhicules - Second Lease Maroc`;
  }
  
  return `${base} - plateforme B2B transport Maroc - Second Lease`;
}

/**
 * Generate alt text for comparison images
 */
export function generateComparisonAlt(brand1: string, brand2: string): string {
  return `Comparaison ${brand1} vs ${brand2} - tracteur Euro 6 - Second Lease Maroc - meilleur choix transport`;
}

/**
 * Generate alt text for technical specification images
 */
export function generateTechnicalAlt(truck: TruckData, spec: 'engine' | 'consumption' | 'power' | 'suspension'): string {
  const specTexts: Record<string, string> = {
    engine: 'moteur MX-13 - puissance tracteur - fiche technique Euro 6',
    consumption: 'consommation Euro 6 - économie carburant - performance route',
    power: 'puissance camion - 450-500 CV - transport international',
    suspension: 'suspension poids lourd - freinage camion - sécurité route',
  };

  const brand = truck.brand || 'camion';
  const spec_text = specTexts[spec];
  
  return `${brand} ${spec_text} - Second Lease Maroc`;
}

/**
 * Generate alt text for entrepreneur/driver images
 */
export function generateEntrepreneurAlt(): string {
  return 'Camion pour commencer transport - créer entreprise transport - camion fiable Maroc - jeunes transporteurs - Second Lease';
}

/**
 * Generate alt text for Africa corridor images
 */
export function generateAfricaCorridorAlt(): string {
  return 'Truck Africa corridor - camion Afrique Maroc - transport Sénégal Mali - route chaude Afrique - tracteur Euro 6 performance africaine - Second Lease';
}

/**
 * Generate alt text for port/logistics zone images
 */
export function generatePortAlt(port: 'tanger_med' | 'nador_west_med' | 'atlantic_free_zone'): string {
  const portTexts: Record<string, string> = {
    tanger_med: 'Port Tanger Med - transport international - TIR Maroc-Europe - camion export import',
    nador_west_med: 'Port Nador West Med - zone portuaire - transport maritime - camion logistique',
    atlantic_free_zone: 'Atlantic Free Zone Kenitra - zone logistique - transport national - plateforme distribution',
  };

  return `${portTexts[port]} - tracteur Euro 6 Second Lease Maroc`;
}

/**
 * Helper: Get all relevant keywords for a truck
 */
export function getTruckKeywords(truck: TruckData): string[] {
  const keywords: string[] = [
    'second lease maroc',
    'tracteur euro 6',
    'camion avec garantie',
    'crédit camion maroc',
    'leasing poids lourd',
  ];

  // Add configuration keywords
  if (truck.configuration?.includes('4x2')) {
    keywords.push('tracteur 4x2 maroc', 'camion 4x2 transport');
  }

  // Add brand keywords
  if (truck.brand) {
    keywords.push(`${truck.brand.toLowerCase()} euro 6 maroc`);
  }

  // Add transport type keywords
  keywords.push(
    'transport national maroc',
    'transport international maroc',
    'camion fiable maroc'
  );

  return keywords;
}

/**
 * Generate comprehensive alt text with all SEO elements
 */
export function generateComprehensiveAlt(truck: TruckData, context?: string): string {
  const parts: string[] = [];

  // Configuration
  if (truck.configuration?.includes('4x2')) {
    parts.push('Tracteur routier 4x2 Euro 6');
  } else {
    parts.push('Camion Euro 6');
  }

  // Brand and model
  if (truck.brand && truck.model) {
    parts.push(`${truck.brand} ${truck.model}`);
  } else if (truck.brand) {
    parts.push(truck.brand);
  }

  // Year
  if (truck.year) {
    parts.push(truck.year.toString());
  }

  // Context-specific keywords
  if (context) {
    parts.push(context);
  }

  // Always include Second Lease branding
  parts.push('Second Lease Maroc');

  // Add key selling points
  parts.push('avec garantie - crédit et leasing disponibles');

  return parts.join(' - ');
}
