'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Search, Truck, Gauge, Settings, ChevronDown, CheckCircle, Calendar, X } from 'lucide-react';
import { getPublishedTrucks } from '@/lib/api';

interface Truck {
  id: number;
  sl_reference?: string;
  title?: string;
  marque?: string;
  modele?: string;
  images?: string[];
  kilometrage?: number;
  euro?: string;
  transmission?: string;
  puissance?: number;
  status?: string;
  configuration?: string;
  configuration_axe?: string;
  annee?: number;
}

export default function MainHero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [trucks, setTrucks] = useState<Truck[]>([]);
  const [allTrucks, setAllTrucks] = useState<Truck[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  // Filter states
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [selectedKilometrage, setSelectedKilometrage] = useState<string>('');
  const [selectedConfiguration, setSelectedConfiguration] = useState<string>('');
  
  // Dropdown visibility states
  const [showBrandDropdown, setShowBrandDropdown] = useState(false);
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showKilometrageDropdown, setShowKilometrageDropdown] = useState(false);
  const [showConfigurationDropdown, setShowConfigurationDropdown] = useState(false);
  
  // Filter options
  const [brands, setBrands] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [configurations, setConfigurations] = useState<string[]>([]);
  
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  // Kilometrage ranges
  const kilometrageRanges = [
    { label: '0 - 100,000 km', value: '0-100000' },
    { label: '100,000 - 300,000 km', value: '100000-300000' },
    { label: '300,000 - 500,000 km', value: '300000-500000' },
    { label: '500,000+ km', value: '500000-999999999' }
  ];

  // Fetch all trucks on mount to populate filter options
  useEffect(() => {
    const fetchAllTrucks = async () => {
      try {
        const data = await getPublishedTrucks();
        const inStockTrucks = data.filter(truck => truck.status === 'IN_STOCK');
        setAllTrucks(inStockTrucks);
        
        // Extract unique brands
        const uniqueBrands = [...new Set(inStockTrucks.map(t => t.marque).filter(Boolean))] as string[];
        setBrands(uniqueBrands.sort());
        
        // Extract unique configurations from configuration_axe field (4x2, 4x4, 6x2, etc.)
        const uniqueConfigs = [...new Set(inStockTrucks.map(t => t.configuration_axe).filter(Boolean))] as string[];
        setConfigurations(uniqueConfigs.sort());
      } catch (error) {
        console.error('Error fetching trucks for filters:', error);
      }
    };
    
    fetchAllTrucks();
  }, []);

  // Update models when brand changes
  useEffect(() => {
    if (selectedBrand) {
      const brandTrucks = allTrucks.filter(t => t.marque === selectedBrand);
      const uniqueModels = [...new Set(brandTrucks.map(t => t.modele).filter(Boolean))] as string[];
      setModels(uniqueModels.sort());
    } else {
      setModels([]);
      setSelectedModel('');
    }
  }, [selectedBrand, allTrucks]);

  // Live search - fetch trucks as user types
  useEffect(() => {
    console.log('🎯 useEffect triggered - searchQuery:', searchQuery);
    
    const fetchTrucks = async () => {
      if (!searchQuery || searchQuery.trim().length < 2) {
        console.log('❌ Search query too short or empty:', searchQuery);
        setShowResults(false);
        setTrucks([]);
        return;
      }

      console.log('✅ Search query valid, fetching trucks...');
      setIsLoading(true);
      setShowResults(true);

      try {
        const searchTerm = searchQuery.trim().toLowerCase();
        console.log('🔍 Searching for:', searchTerm);
        
        // Fetch all published trucks
        const allTrucks = await getPublishedTrucks();
        console.log('📦 Total published trucks:', allTrucks.length);
        
        // Filter trucks locally based on search term AND status
        const filtered = allTrucks.filter(truck => {
          // Only show IN_STOCK trucks (not sold)
          if (truck.status !== 'IN_STOCK') return false;
          
          const title = (truck.title || '').toLowerCase();
          const reference = (truck.sl_reference || '').toLowerCase();
          const marque = (truck.marque || '').toLowerCase();
          const modele = (truck.modele || '').toLowerCase();
          
          return (
            title.includes(searchTerm) ||
            reference.includes(searchTerm) ||
            marque.includes(searchTerm) ||
            modele.includes(searchTerm)
          );
        }).slice(0, 5); // Limit to 5 results
        
        console.log('✅ Found matching trucks:', filtered.length);
        setTrucks(filtered);
      } catch (error) {
        console.error('Error fetching trucks:', error);
        setTrucks([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchTrucks();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const params = new URLSearchParams();
    
    if (searchQuery.trim()) {
      params.set('search', searchQuery.trim());
    }
    
    if (selectedBrand) {
      params.set('brands', selectedBrand);
    }
    
    if (selectedModel) {
      params.set('models', selectedModel);
    }
    
    if (selectedKilometrage) {
      params.set('kilometrage', selectedKilometrage);
    }
    
    if (selectedConfiguration) {
      params.set('cabins', selectedConfiguration);
    }
    
    const queryString = params.toString();
    router.push(`/${locale}/trucks${queryString ? `?${queryString}` : ''}`);
  };

  const clearFilters = () => {
    setSelectedBrand('');
    setSelectedModel('');
    setSelectedKilometrage('');
    setSelectedConfiguration('');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedBrand || selectedModel || selectedKilometrage || selectedConfiguration || searchQuery;

  return (
    <section className="relative min-h-[500px] md:min-h-[700px] flex items-center justify-center py-8 md:py-12">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/3%20trucks%20in%20a%20way%20second%20lease.webp')`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-3 sm:px-4 w-full">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-1 sm:mb-2 text-white leading-tight text-center">
          Achetez votre véhicule
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 text-[#B20C0F] leading-tight text-center">
          SECOND LEASE
        </h2>

        {/* Search Box with Filters and Results */}
        <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6">
          {/* Filter Dropdowns */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-4">
            {/* Brand Filter */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowBrandDropdown(!showBrandDropdown);
                  setShowModelDropdown(false);
                  setShowKilometrageDropdown(false);
                  setShowConfigurationDropdown(false);
                }}
                className={`w-full flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 border rounded-full hover:bg-gray-50 transition-colors text-sm ${
                  selectedBrand ? 'border-[#B20C0F] bg-red-50' : 'border-[#B20C0F] text-gray-700'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Truck className="h-4 w-4 text-[#B20C0F] flex-shrink-0" />
                  <span className="hidden sm:inline truncate">{selectedBrand || 'Marque'}</span>
                  <span className="sm:hidden truncate">{selectedBrand || 'Marque'}</span>
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </button>
              
              {showBrandDropdown && brands.length > 0 && (
                <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {brands.map(brand => (
                    <button
                      key={brand}
                      onClick={() => {
                        setSelectedBrand(brand);
                        setShowBrandDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700"
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Kilometrage Filter */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowKilometrageDropdown(!showKilometrageDropdown);
                  setShowBrandDropdown(false);
                  setShowModelDropdown(false);
                  setShowConfigurationDropdown(false);
                }}
                className={`w-full flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 border rounded-full hover:bg-gray-50 transition-colors text-sm ${
                  selectedKilometrage ? 'border-[#B20C0F] bg-red-50' : 'border-[#B20C0F] text-gray-700'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Gauge className="h-4 w-4 text-[#B20C0F] flex-shrink-0" />
                  <span className="truncate">
                    {selectedKilometrage ? kilometrageRanges.find(r => r.value === selectedKilometrage)?.label : 'Kilométrage'}
                  </span>
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </button>
              
              {showKilometrageDropdown && (
                <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {kilometrageRanges.map(range => (
                    <button
                      key={range.value}
                      onClick={() => {
                        setSelectedKilometrage(range.value);
                        setShowKilometrageDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Model Filter */}
            <div className="relative">
              <button 
                onClick={() => {
                  if (selectedBrand && models.length > 0) {
                    setShowModelDropdown(!showModelDropdown);
                    setShowBrandDropdown(false);
                    setShowKilometrageDropdown(false);
                    setShowConfigurationDropdown(false);
                  }
                }}
                disabled={!selectedBrand || models.length === 0}
                className={`w-full flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 border rounded-full transition-colors text-sm ${
                  !selectedBrand || models.length === 0
                    ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                    : selectedModel
                    ? 'border-[#B20C0F] bg-red-50 hover:bg-gray-50'
                    : 'border-[#B20C0F] text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Truck className="h-4 w-4 flex-shrink-0" style={{ color: !selectedBrand || models.length === 0 ? '#9CA3AF' : '#B20C0F' }} />
                  <span className="truncate">{selectedModel || 'Modèle'}</span>
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </button>
              
              {showModelDropdown && models.length > 0 && (
                <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {models.map(model => (
                    <button
                      key={model}
                      onClick={() => {
                        setSelectedModel(model);
                        setShowModelDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700"
                    >
                      {model}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Configuration Filter */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowConfigurationDropdown(!showConfigurationDropdown);
                  setShowBrandDropdown(false);
                  setShowModelDropdown(false);
                  setShowKilometrageDropdown(false);
                }}
                className={`w-full flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 border rounded-full hover:bg-gray-50 transition-colors text-sm ${
                  selectedConfiguration ? 'border-[#B20C0F] bg-red-50' : 'border-[#B20C0F] text-gray-700'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Settings className="h-4 w-4 text-[#B20C0F] flex-shrink-0" />
                  <span className="hidden sm:inline truncate">{selectedConfiguration || 'Configuration'}</span>
                  <span className="sm:hidden truncate">{selectedConfiguration || 'Config'}</span>
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </button>
              
              {showConfigurationDropdown && configurations.length > 0 && (
                <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {configurations.map(config => (
                    <button
                      key={config}
                      onClick={() => {
                        setSelectedConfiguration(config);
                        setShowConfigurationDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm text-gray-700"
                    >
                      {config}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <div className="mb-4 flex justify-end">
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2 text-sm text-[#B20C0F] hover:bg-red-50 rounded-lg transition-colors"
              >
                <X className="h-4 w-4" />
                Effacer les filtres
              </button>
            </div>
          )}

          {/* Search Input */}
          <div className="flex items-center gap-2 mb-4 border border-gray-300 rounded-full px-4 py-2.5 bg-gray-50">
            <Search className="h-5 w-5 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="sl-123456"
              className="flex-1 outline-none text-sm bg-transparent text-gray-700 placeholder-gray-400"
            />
            <button 
              onClick={handleSearch}
              className="px-4 sm:px-6 py-1.5 sm:py-2 bg-[#B20C0F] text-white text-sm font-semibold rounded-lg hover:bg-[#8A0A0C] transition-colors"
            >
              Rechercher
            </button>
          </div>

          {/* Results */}
          {trucks.length > 0 && (
            <div className="max-h-[300px] overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B20C0F]"></div>
                </div>
              ) : (
                <div className="space-y-3">
                  {trucks.map((truck) => {
                    const title = truck.title || `${truck.marque} ${truck.modele}`;
                    const reference = truck.sl_reference || `SI-${truck.id}`;
                    const imageUrl = truck.images && truck.images.length > 0 && typeof truck.images[0] === 'string' && truck.images[0].trim() !== '' 
                      ? truck.images[0] 
                      : null;

                    return (
                      <Link
                        key={truck.id}
                        href={`/${locale}/trucks/${reference}`}
                        onClick={() => setShowResults(false)}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-gray-300 rounded-xl hover:border-[#B20C0F] transition-all cursor-pointer"
                      >
                        {/* Truck Image */}
                        <div className="w-20 h-16 sm:w-28 sm:h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                          {imageUrl ? (
                            <img 
                              src={imageUrl} 
                              alt={title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Truck className="h-8 w-8 sm:h-10 sm:w-10 text-gray-300" />
                            </div>
                          )}
                        </div>

                        {/* Truck Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm sm:text-base font-semibold text-[#B20C0F] mb-1 truncate">
                            {title}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-600 mb-2">
                            {reference}
                          </p>
                          
                          {/* Truck Specifications with Icons */}
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-700">
                            {truck.kilometrage && (
                              <div className="flex items-center gap-1.5">
                                <Gauge className="h-3.5 w-3.5 text-[#B20C0F] flex-shrink-0" />
                                <span className="font-medium">{truck.kilometrage.toLocaleString()} km</span>
                              </div>
                            )}
                            {truck.euro && (
                              <div className="flex items-center gap-1.5">
                                <CheckCircle className="h-3.5 w-3.5 text-[#B20C0F] flex-shrink-0" />
                                <span className="font-medium">{truck.euro}</span>
                              </div>
                            )}
                            {truck.configuration && (
                              <div className="flex items-center gap-1.5">
                                <Truck className="h-3.5 w-3.5 text-[#B20C0F] flex-shrink-0" />
                                <span className="font-medium">{truck.configuration}</span>
                              </div>
                            )}
                            {truck.puissance && (
                              <div className="flex items-center gap-1.5">
                                <Truck className="h-3.5 w-3.5 text-[#B20C0F] flex-shrink-0" />
                                <span className="font-medium">{truck.puissance} HP</span>
                              </div>
                            )}
                            {truck.annee && (
                              <div className="flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-[#B20C0F] flex-shrink-0" />
                                <span className="font-medium">{truck.annee}</span>
                              </div>
                            )}
                            {truck.transmission && (
                              <div className="flex items-center gap-1.5">
                                <Settings className="h-3.5 w-3.5 text-[#B20C0F] flex-shrink-0" />
                                <span className="font-medium">{truck.transmission}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Discover Button */}
                        <div className="px-3 sm:px-6 py-1.5 sm:py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap text-xs sm:text-sm">
                          Discover
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
