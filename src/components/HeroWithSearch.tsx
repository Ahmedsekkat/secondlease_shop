'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Search, ChevronDown, SlidersHorizontal, X, TrendingUp } from 'lucide-react';

interface HeroWithSearchProps {
  title?: string;
  subtitle?: string;
  description?: string;
  backgroundImage?: string;
  searchPlaceholder?: string;
}

export default function HeroWithSearch({
  title,
  subtitle,
  description,
  backgroundImage,
  searchPlaceholder
}: HeroWithSearchProps = {}) {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const [searchQuery, setSearchQuery] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [mileage, setMileage] = useState('');
  const [cabin, setCabin] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [resultsCount, setResultsCount] = useState(0); // Will be set from API
  const [trucks, setTrucks] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<any[]>([]);

  const translations = {
    fr: {
      title: "Prenez une longueur d'avance",
      subtitle: 'avec Second Lease',
      description: 'Trouvez le véhicule idéal pour votre entreprise',
      searchPlaceholder: 'Rechercher par marque, modèle ou numéro de châssis...',
      showResults: 'Afficher',
      results: 'résultats',
      advancedFilters: 'Filtres avancés',
      basicTab: 'Recherche simple',
      advancedTab: 'Recherche avancée',
      vehicleType: 'Type de véhicule',
      brand: 'Marque',
      model: 'Modèle',
      priceRange: 'Fourchette de prix',
      priceMin: 'Prix min',
      priceMax: 'Prix max',
      year: 'Année',
      mileage: 'Kilométrage',
      cabin: 'Type de cabine',
      clearFilters: 'Effacer les filtres'
    },
    en: {
      title: "Get ahead of the curve",
      subtitle: 'with Second Lease',
      description: 'Find the ideal vehicle for your business',
      searchPlaceholder: 'Search by brand, model or chassis number...',
      showResults: 'Show',
      results: 'results',
      advancedFilters: 'Advanced filters',
      basicTab: 'Basic search',
      advancedTab: 'Advanced search',
      vehicleType: 'Vehicle type',
      brand: 'Brand',
      model: 'Model',
      priceRange: 'Price range',
      priceMin: 'Min price',
      priceMax: 'Max price',
      year: 'Year',
      mileage: 'Mileage',
      cabin: 'Cabin type',
      clearFilters: 'Clear filters'
    },
    es: {
      title: "Adelántese a la competencia",
      subtitle: 'con Second Lease',
      description: 'Encuentre el vehículo ideal para su empresa',
      searchPlaceholder: 'Buscar por marca, modelo o número de chasis...',
      showResults: 'Mostrar',
      results: 'resultados',
      advancedFilters: 'Filtros avanzados',
      basicTab: 'Búsqueda simple',
      advancedTab: 'Búsqueda avanzada',
      vehicleType: 'Tipo de vehículo',
      brand: 'Marca',
      model: 'Modelo',
      priceRange: 'Rango de precio',
      priceMin: 'Precio mín',
      priceMax: 'Precio máx',
      year: 'Año',
      mileage: 'Kilometraje',
      cabin: 'Tipo de cabina',
      clearFilters: 'Limpiar filtros'
    }
  };

  const t = translations[locale as keyof typeof translations] || translations.fr;

  // Load trucks for autocomplete and filters - LAZY LOAD (only when user starts typing)
  useEffect(() => {
    const loadTrucks = async () => {
      // Only load if user is searching and trucks not loaded yet
      if (searchQuery.length >= 2 && trucks.length === 0) {
        try {
          const response = await fetch('/api/trucks');
          const data = await response.json();
          console.log('Loaded trucks:', data);
          setTrucks(data);
          setResultsCount(data.length);
        } catch (error) {
          console.error('Error loading trucks:', error);
        }
      }
    };
    loadTrucks();
  }, [searchQuery]); // Only load when user types

  // Get unique values from trucks
  const uniqueBrands = [...new Set(trucks.map(t => t.marque).filter(Boolean))].sort();
  const uniqueCabins = [...new Set(trucks.map(t => t.cabine_version).filter(Boolean))].sort();
  const uniqueYears = [...new Set(trucks.map(t => t.annee).filter(Boolean))].sort((a, b) => b - a);

  // Filter suggestions based on search query
  useEffect(() => {
    if (searchQuery.length >= 2) {
      const search = searchQuery.toLowerCase();
      const filtered = trucks.filter(truck => {
        const matchesReference = truck.sl_reference?.toLowerCase().includes(search);
        const matchesMarque = truck.marque?.toLowerCase().includes(search);
        const matchesModele = truck.modele?.toLowerCase().includes(search);
        const matchesTitle = truck.titre?.toLowerCase().includes(search);
        return matchesReference || matchesMarque || matchesModele || matchesTitle;
      }).slice(0, 5); // Show max 5 suggestions
      console.log('Filtered suggestions:', filtered);
      setFilteredSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
      setFilteredSuggestions([]);
    }
  }, [searchQuery, trucks]);

  const handleSearch = () => {
    setShowSuggestions(false);
    // Navigate to trucks page with search query
    // The trucks page will handle the filtering
    router.push(`/${locale}/trucks${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ''}`);
  };

  const selectSuggestion = (truck: any) => {
    setSearchQuery(truck.sl_reference);
    setShowSuggestions(false);
    router.push(`/${locale}/trucks/${truck.sl_reference}`);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setVehicleType('');
    setBrand('');
    setModel('');
    setYear('');
    setMileage('');
    setCabin('');
  };

  const activeFiltersCount = [vehicleType, brand, model, year, mileage, cabin].filter(Boolean).length;

  return (
    <section className="relative min-h-[100vh] lg:min-h-[110vh] flex items-center overflow-visible pb-32 lg:pb-40">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage || 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop&q=80'})`,
          willChange: 'transform', // GPU acceleration
          transform: 'translateZ(0)', // Force GPU rendering
        }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      
      {/* Content */}
      <div className="w-full px-4 sm:px-8 lg:px-16 relative z-10 py-16 sm:py-20 lg:py-32">
        <div className="max-w-5xl mx-auto">
          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 text-center leading-tight">
            {title || t.title}
            <br />
            <span className="text-[#AE0508]">{subtitle || t.subtitle}</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-8 sm:mb-12 text-center max-w-3xl mx-auto">
            {description || t.description}
          </p>

          {/* Search Bar - Glass Morphism with Tabs */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-visible">
            {/* Tabs Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/20">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('basic')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'basic'
                      ? 'bg-white/20 text-white'
                      : 'text-white/60 hover:text-white/80'
                  }`}
                >
                  {t.basicTab}
                </button>
                <button
                  onClick={() => setActiveTab('advanced')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                    activeTab === 'advanced'
                      ? 'bg-white/20 text-white'
                      : 'text-white/60 hover:text-white/80'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  {t.advancedTab}
                  {activeFiltersCount > 0 && (
                    <span className="bg-[#AE0508] text-white text-xs px-2 py-0.5 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
              </div>
              
              {/* Results Count */}
              <div className="flex items-center gap-2 text-white/80">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">
                  {resultsCount} {t.results}
                </span>
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6 overflow-visible">
              {activeTab === 'basic' ? (
                /* Basic Search */
                <div className="space-y-4 overflow-visible">
                  <div className="flex gap-4 overflow-visible">
                    <div className="flex-1 relative overflow-visible">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70 z-10" />
                      <input
                        type="text"
                        placeholder={searchPlaceholder || t.searchPlaceholder}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => searchQuery.length >= 2 && setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        className="w-full pl-12 pr-4 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl focus:border-white/50 focus:bg-white/30 focus:outline-none text-white placeholder-white/60 transition-all"
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      
                      {/* Autocomplete Suggestions - Glassmorphism */}
                      {showSuggestions && filteredSuggestions.length > 0 && (
                        <div 
                          className="absolute left-0 right-0 mt-3 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/40 max-h-96 overflow-y-auto"
                          style={{ 
                            top: '100%',
                            zIndex: 99999,
                            position: 'absolute',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)'
                          }}
                        >
                          {filteredSuggestions.map((truck, index) => (
                            <button
                              key={truck.id || index}
                              onClick={() => selectSuggestion(truck)}
                              onMouseDown={(e) => e.preventDefault()}
                              className="w-full flex items-center gap-4 p-4 hover:bg-white/60 transition-all duration-300 text-left border-b border-white/30 last:border-b-0 group"
                            >
                              {/* Truck Image */}
                              <div className="w-24 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                                {truck.images?.[0] ? (
                                  <img
                                    src={truck.images[0]}
                                    alt={truck.titre || 'Truck'}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200"><svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></div>';
                                    }}
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
                                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                  </div>
                                )}
                              </div>
                              
                              {/* Truck Info */}
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-gray-900 text-base mb-1 truncate group-hover:text-[#AE0508] transition-colors duration-300">
                                  {truck.titre || `${truck.marque || ''} ${truck.modele || ''}`.trim() || 'Camion'}
                                </div>
                                <div className="text-sm text-gray-600 font-medium flex items-center gap-2">
                                  <span className="text-gray-400">Réf:</span>
                                  <span className="font-semibold">{truck.sl_reference || 'N/A'}</span>
                                </div>
                              </div>
                              
                              {/* Arrow Icon */}
                              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <svg className="w-5 h-5 text-[#AE0508]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={handleSearch}
                      className="px-8 py-4 bg-[#AE0508] hover:bg-[#8B0000] text-white font-semibold rounded-xl transition-colors shadow-lg hover:shadow-xl hover:scale-105 transform duration-200"
                    >
                      {t.showResults}
                    </button>
                  </div>
                </div>
              ) : (
                /* Advanced Search */
                <div className="space-y-4">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70" />
                    <input
                      type="text"
                      placeholder={searchPlaceholder || t.searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl focus:border-white/50 focus:bg-white/30 focus:outline-none text-white placeholder-white/60 transition-all"
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>

                  {/* Filters Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Vehicle Type */}
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        {t.vehicleType}
                      </label>
                      <select
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl focus:border-white/50 focus:bg-white/30 focus:outline-none text-white transition-all"
                      >
                        <option value="" className="bg-gray-900">Tous</option>
                        <option value="truck" className="bg-gray-900">Camion</option>
                        <option value="van" className="bg-gray-900">Fourgon</option>
                        <option value="trailer" className="bg-gray-900">Remorque</option>
                      </select>
                    </div>

                    {/* Brand */}
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        {t.brand}
                      </label>
                      <select
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl focus:border-white/50 focus:bg-white/30 focus:outline-none text-white transition-all"
                      >
                        <option value="" className="bg-gray-900">Toutes</option>
                        {uniqueBrands.map(brandName => (
                          <option key={brandName} value={brandName} className="bg-gray-900">
                            {brandName}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Cabin Type */}
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        {t.cabin}
                      </label>
                      <select
                        value={cabin}
                        onChange={(e) => setCabin(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl focus:border-white/50 focus:bg-white/30 focus:outline-none text-white transition-all"
                      >
                        <option value="" className="bg-gray-900">Tous</option>
                        {uniqueCabins.map(cabinType => (
                          <option key={cabinType} value={cabinType} className="bg-gray-900">
                            {cabinType}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Year */}
                    <div>
                      <label className="block text-sm font-medium text-white/90 mb-2">
                        {t.year}
                      </label>
                      <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full px-4 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-xl focus:border-white/50 focus:bg-white/30 focus:outline-none text-white transition-all"
                      >
                        <option value="" className="bg-gray-900">Toutes</option>
                        {uniqueYears.map(yearValue => (
                          <option key={yearValue} value={yearValue} className="bg-gray-900">
                            {yearValue}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={handleSearch}
                      className="flex-1 px-6 py-3 bg-[#AE0508] hover:bg-[#8B0000] text-white font-semibold rounded-xl transition-colors shadow-lg hover:shadow-xl hover:scale-105 transform duration-200"
                    >
                      {t.showResults} {resultsCount} {t.results}
                    </button>
                    {activeFiltersCount > 0 && (
                      <button
                        onClick={clearFilters}
                        className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white font-medium rounded-xl transition-colors flex items-center gap-2"
                      >
                        <X className="h-4 w-4" />
                        {t.clearFilters}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
