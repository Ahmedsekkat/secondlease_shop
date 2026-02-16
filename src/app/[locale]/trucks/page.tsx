'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TruckCard from '@/components/TruckCard';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { getPublishedTrucks } from '@/lib/api';

function TrucksPageContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const locale = params.locale as string;
  const t = useTranslations('trucks');
  
  // Get search query from URL
  const searchQuery = searchParams.get('search') || '';
  
  const [trucks, setTrucks] = useState<any[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedModels, setSelectedModels] = useState<string[]>([]);
  const [selectedCabins, setSelectedCabins] = useState<string[]>([]);
  const [selectedPowers, setSelectedPowers] = useState<number[]>([]);
  const [selectedKilometrageRange, setSelectedKilometrageRange] = useState<string>('');
  const [selectedYears, setSelectedYears] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'trucks' | 'about'>('trucks');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const trucksPerPage = 12;

  // Initialize filters and page from URL parameters
  useEffect(() => {
    const brands = searchParams.get('brands')?.split(',').filter(Boolean) || [];
    const models = searchParams.get('models')?.split(',').filter(Boolean) || [];
    const cabins = searchParams.get('cabins')?.split(',').filter(Boolean) || [];
    const powers = searchParams.get('powers')?.split(',').map(Number).filter(Boolean) || [];
    const kilometrage = searchParams.get('kilometrage') || '';
    const years = searchParams.get('years')?.split(',').map(Number).filter(Boolean) || [];
    const page = parseInt(searchParams.get('page') || '1');
    
    setSelectedBrands(brands);
    setSelectedModels(models);
    setSelectedCabins(cabins);
    setSelectedPowers(powers);
    setSelectedKilometrageRange(kilometrage);
    setSelectedYears(years);
    setCurrentPage(page);
  }, [searchParams]);

  // Load trucks
  useEffect(() => {
    const loadTrucks = async () => {
      try {
        const data = await getPublishedTrucks();
        setTrucks(data);
      } catch (error) {
        console.error('Error loading trucks:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadTrucks();
  }, []);

  // Get unique filter values from trucks
  const brands = useMemo(() => [...new Set(trucks.map(t => t.marque).filter(Boolean))].sort(), [trucks]);
  const models = useMemo(() => [...new Set(trucks.map(t => t.modele).filter(Boolean))].sort(), [trucks]);
  const cabins = useMemo(() => [...new Set(trucks.map(t => t.version_cabine).filter(Boolean))].sort(), [trucks]);
  const powers = useMemo(() => [...new Set(trucks.map(t => t.puissance).filter(Boolean))].sort((a, b) => a - b), [trucks]);
  const years = useMemo(() => {
    const yearValues = trucks.map(t => {
      const value = t.annee || t.mec;
      if (!value) return null;
      
      // If it's a date string, extract the year
      if (typeof value === 'string') {
        // Handle format: YYYY-MM-DD
        if (value.includes('-')) {
          return parseInt(value.split('-')[0]);
        }
        // Handle format: M/D/YYYY or MM/DD/YYYY
        if (value.includes('/')) {
          const parts = value.split('/');
          return parseInt(parts[2]); // Year is the last part
        }
      }
      
      // If it's already a number, use it
      return typeof value === 'number' ? value : parseInt(value);
    }).filter((year): year is number => year !== null && !isNaN(year));
    
    return [...new Set(yearValues)].sort((a, b) => b - a);
  }, [trucks]);
  
  // Kilometrage ranges
  const kilometrageRanges = [
    { label: '0 - 100,000 km', value: '0-100000' },
    { label: '100,000 - 300,000 km', value: '100000-300000' },
    { label: '300,000 - 500,000 km', value: '300000-500000' },
    { label: '500,000+ km', value: '500000-999999999' }
  ];

  // Filter trucks
  const filteredTrucks = useMemo(() => {
    return trucks.filter(truck => {
      // Search filter (from URL parameter)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const title = (truck.title || '').toLowerCase();
        const reference = (truck.sl_reference || '').toLowerCase();
        const marque = (truck.marque || '').toLowerCase();
        const modele = (truck.modele || '').toLowerCase();
        
        const matchesSearch = 
          title.includes(query) ||
          reference.includes(query) ||
          marque.includes(query) ||
          modele.includes(query);
        
        if (!matchesSearch) return false;
      }
      
      // Sidebar filters
      if (selectedBrands.length > 0 && !selectedBrands.includes(truck.marque)) return false;
      if (selectedModels.length > 0 && !selectedModels.includes(truck.modele)) return false;
      if (selectedCabins.length > 0 && !selectedCabins.includes(truck.version_cabine)) return false;
      if (selectedPowers.length > 0 && !selectedPowers.includes(truck.puissance)) return false;
      
      // Kilometrage filter
      if (selectedKilometrageRange) {
        const [min, max] = selectedKilometrageRange.split('-').map(Number);
        const km = truck.kilometrage || 0;
        if (km < min || km > max) return false;
      }
      
      // Year filter - extract year from date if needed
      if (selectedYears.length > 0) {
        const value = truck.annee || truck.mec;
        if (!value) return false;
        
        // Extract year from date string or use number directly
        let truckYear: number;
        if (typeof value === 'string') {
          // Handle format: YYYY-MM-DD
          if (value.includes('-')) {
            truckYear = parseInt(value.split('-')[0]);
          }
          // Handle format: M/D/YYYY or MM/DD/YYYY
          else if (value.includes('/')) {
            const parts = value.split('/');
            truckYear = parseInt(parts[2]); // Year is the last part
          } else {
            truckYear = parseInt(value);
          }
        } else {
          truckYear = typeof value === 'number' ? value : parseInt(value);
        }
        
        if (!selectedYears.includes(truckYear)) return false;
      }
      
      return true;
    });
  }, [trucks, selectedBrands, selectedModels, selectedCabins, selectedPowers, selectedKilometrageRange, selectedYears, searchQuery]);

  // Update URL with current filters and page
  const updateURL = (brands: string[], models: string[], cabins: string[], powers: number[], kilometrage: string, years: number[], page: number = 1) => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.set('search', searchQuery);
    if (brands.length > 0) params.set('brands', brands.join(','));
    if (models.length > 0) params.set('models', models.join(','));
    if (cabins.length > 0) params.set('cabins', cabins.join(','));
    if (powers.length > 0) params.set('powers', powers.join(','));
    if (kilometrage) params.set('kilometrage', kilometrage);
    if (years.length > 0) params.set('years', years.join(','));
    if (page > 1) params.set('page', page.toString());
    
    router.push(`/${locale}/trucks?${params.toString()}`);
  };

  // Toggle filters
  const toggleBrand = (brand: string) => {
    const newBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter(b => b !== brand)
      : [...selectedBrands, brand];
    setSelectedBrands(newBrands);
    updateURL(newBrands, selectedModels, selectedCabins, selectedPowers, selectedKilometrageRange, selectedYears, 1);
  };
  
  const toggleModel = (model: string) => {
    const newModels = selectedModels.includes(model)
      ? selectedModels.filter(m => m !== model)
      : [...selectedModels, model];
    setSelectedModels(newModels);
    updateURL(selectedBrands, newModels, selectedCabins, selectedPowers, selectedKilometrageRange, selectedYears, 1);
  };
  
  const toggleCabin = (cabin: string) => {
    const newCabins = selectedCabins.includes(cabin)
      ? selectedCabins.filter(c => c !== cabin)
      : [...selectedCabins, cabin];
    setSelectedCabins(newCabins);
    updateURL(selectedBrands, selectedModels, newCabins, selectedPowers, selectedKilometrageRange, selectedYears, 1);
  };
  
  const togglePower = (power: number) => {
    const newPowers = selectedPowers.includes(power)
      ? selectedPowers.filter(p => p !== power)
      : [...selectedPowers, power];
    setSelectedPowers(newPowers);
    updateURL(selectedBrands, selectedModels, selectedCabins, newPowers, selectedKilometrageRange, selectedYears, 1);
  };
  
  const toggleKilometrageRange = (range: string) => {
    const newRange = selectedKilometrageRange === range ? '' : range;
    setSelectedKilometrageRange(newRange);
    updateURL(selectedBrands, selectedModels, selectedCabins, selectedPowers, newRange, selectedYears, 1);
  };
  
  const toggleYear = (year: number) => {
    const newYears = selectedYears.includes(year)
      ? selectedYears.filter(y => y !== year)
      : [...selectedYears, year];
    setSelectedYears(newYears);
    updateURL(selectedBrands, selectedModels, selectedCabins, selectedPowers, selectedKilometrageRange, newYears, 1);
  };

  // Function to change page with URL update
  const changePage = (newPage: number) => {
    setCurrentPage(newPage);
    updateURL(selectedBrands, selectedModels, selectedCabins, selectedPowers, selectedKilometrageRange, selectedYears, newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredTrucks.length / trucksPerPage);
  const startIndex = (currentPage - 1) * trucksPerPage;
  const endIndex = startIndex + trucksPerPage;
  const paginatedTrucks = filteredTrucks.slice(startIndex, endIndex);

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
      // Always show last page
      pages.push(totalPages);
    }
    
    return pages;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar - Filters (Desktop) */}
          <div className="hidden lg:block w-80 flex-shrink-0 border-r border-gray-200">
            <div className="sticky top-8 bg-white p-6 max-h-[calc(100vh-100px)] overflow-y-auto">
              {/* Brand Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                  {t('brand')}
                </h3>
                <div className="space-y-3">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                      />
                      <span className="text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Model Filter */}
              {models.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                    {t('model')}
                  </h3>
                  <div className="space-y-3">
                    {models.map(model => (
                      <label key={model} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedModels.includes(model)}
                          onChange={() => toggleModel(model)}
                          className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                        />
                        <span className="text-gray-700">{model}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Cabin Version Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                  Version de la cabine
                </h3>
                {cabins.length > 0 ? (
                  <div className="space-y-3">
                    {cabins.map(cabin => (
                      <label key={cabin} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCabins.includes(cabin)}
                          onChange={() => toggleCabin(cabin)}
                          className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                        />
                        <span className="text-gray-700">{cabin}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Aucune version de cabine disponible</p>
                )}</div>

              {/* Power Filter */}
              {powers.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                    {t('power')}
                  </h3>
                  <div className="space-y-3">
                    {powers.map(power => (
                      <label key={power} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedPowers.includes(power)}
                          onChange={() => togglePower(power)}
                          className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                        />
                        <span className="text-gray-700">{power} HP</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Kilometrage Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                  Kilométrage
                </h3>
                <div className="space-y-3">
                  {kilometrageRanges.map(range => (
                    <label key={range.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        checked={selectedKilometrageRange === range.value}
                        onChange={() => toggleKilometrageRange(range.value)}
                        className="w-4 h-4 text-[#B20C0F] border-gray-300 focus:ring-[#B20C0F]"
                      />
                      <span className="text-gray-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Year (MEC) Filter */}
              {years.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                    Année
                  </h3>
                  <div className="space-y-3">
                    {years.map(year => (
                      <label key={year} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedYears.includes(year)}
                          onChange={() => toggleYear(year)}
                          className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                        />
                        <span className="text-gray-700">{year}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden mb-4 flex items-center gap-2 px-4 py-2 bg-[#B20C0F] text-white rounded-lg hover:bg-[#8A0A0C] transition-colors"
            >
              <SlidersHorizontal className="h-5 w-5" />
              Filtres
            </button>

            {/* Mobile Filter Sidebar */}
            {showMobileFilters && (
              <div className="lg:hidden fixed inset-0 bg-black/50 z-50" onClick={() => setShowMobileFilters(false)}>
                <div 
                  className="absolute left-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Filtres</h2>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Filter Content */}
                  <div className="p-6">
                    {/* Brand Filter */}
                    <div className="mb-6">
                      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                        {t('brand')}
                      </h3>
                      <div className="space-y-3">
                        {brands.map(brand => (
                          <label key={brand} className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={selectedBrands.includes(brand)}
                              onChange={() => toggleBrand(brand)}
                              className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                            />
                            <span className="text-gray-700">{brand}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Model Filter */}
                    {models.length > 0 && (
                      <div className="mb-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                          <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                          {t('model')}
                        </h3>
                        <div className="space-y-3">
                          {models.map(model => (
                            <label key={model} className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedModels.includes(model)}
                                onChange={() => toggleModel(model)}
                                className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                              />
                              <span className="text-gray-700">{model}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Cabin Version Filter */}
                    <div className="mb-6">
                      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                        Version de la cabine
                      </h3>
                      {cabins.length > 0 ? (
                        <div className="space-y-3">
                          {cabins.map(cabin => (
                            <label key={cabin} className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedCabins.includes(cabin)}
                                onChange={() => toggleCabin(cabin)}
                                className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                              />
                              <span className="text-gray-700">{cabin}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-500">Aucune version de cabine disponible</p>
                      )}
                    </div>

                    {/* Power Filter */}
                    {powers.length > 0 && (
                      <div className="mb-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                          <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                          {t('power')}
                        </h3>
                        <div className="space-y-3">
                          {powers.map(power => (
                            <label key={power} className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedPowers.includes(power)}
                                onChange={() => togglePower(power)}
                                className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                              />
                              <span className="text-gray-700">{power} HP</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Kilometrage Filter */}
                    <div className="mb-6">
                      <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                        Kilométrage
                      </h3>
                      <div className="space-y-3">
                        {kilometrageRanges.map(range => (
                          <label key={range.value} className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="radio"
                              checked={selectedKilometrageRange === range.value}
                              onChange={() => toggleKilometrageRange(range.value)}
                              className="w-4 h-4 text-[#B20C0F] border-gray-300 focus:ring-[#B20C0F]"
                            />
                            <span className="text-gray-700">{range.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Year (MEC) Filter */}
                    {years.length > 0 && (
                      <div className="mb-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                          <ChevronRight className="h-5 w-5 text-[#B20C0F]" />
                          Année
                        </h3>
                        <div className="space-y-3">
                          {years.map(year => (
                            <label key={year} className="flex items-center gap-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedYears.includes(year)}
                                onChange={() => toggleYear(year)}
                                className="w-4 h-4 text-[#B20C0F] border-gray-300 rounded focus:ring-[#B20C0F]"
                              />
                              <span className="text-gray-700">{year}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Banner with Truck Background */}
            <div className="relative mb-8 rounded-3xl overflow-hidden">
              <div 
                className="relative h-40 bg-cover bg-center"
                style={{
                  backgroundImage: `url('/hero-truck-bg.jpg')`,
                }}
              >
                {/* Red Overlay */}
                <div className="absolute inset-0 bg-[#B20C0F]/80" />
                
                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-center px-8 text-white">
                  <h1 className="text-2xl font-bold mb-2">Découvrez Second Lease</h1>
                  <p className="text-base">Plus de 213 véhicules et 60 clients satisfaits</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-6 border-b border-gray-200">
              <div className="flex gap-8">
                <button
                  onClick={() => setActiveTab('trucks')}
                  className={`pb-4 font-normal text-lg transition-colors relative ${
                    activeTab === 'trucks'
                      ? 'text-gray-900 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-1 after:bg-[#B20C0F]'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {t('trucksTab')}
                </button>
                <button
                  onClick={() => setActiveTab('about')}
                  className={`pb-4 font-normal text-lg transition-colors ${
                    activeTab === 'about'
                      ? 'text-gray-900'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {t('aboutTab')}
                </button>
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'trucks' ? (
              // Trucks Grid
              isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B20C0F] mx-auto mb-4"></div>
                    <p className="text-gray-600">{t('loading')}</p>
                  </div>
                </div>
              ) : filteredTrucks.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-gray-600 text-lg">{t('noResults')}</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    {paginatedTrucks.map(truck => (
                      <TruckCard key={truck.id} truck={truck} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-8">
                      {/* Previous Button */}
                      <button
                        onClick={() => changePage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg border transition-all ${
                          currentPage === 1
                            ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                            : 'border-gray-200 text-gray-400 hover:border-[#B20C0F] hover:text-[#B20C0F]'
                        }`}
                        aria-label="Previous page"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>

                      {/* Page Numbers */}
                      {getPageNumbers().map((page, index) => (
                        page === '...' ? (
                          <span key={`ellipsis-${index}`} className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-gray-400">
                            ...
                          </span>
                        ) : (
                          <button
                            key={page}
                            onClick={() => changePage(page as number)}
                            className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg border font-semibold transition-all ${
                              currentPage === page
                                ? 'bg-[#B20C0F] border-[#B20C0F] text-white'
                                : 'border-gray-200 text-[#B20C0F] hover:bg-[#B20C0F] hover:border-[#B20C0F] hover:text-white'
                            }`}
                          >
                            {page}
                          </button>
                        )
                      ))}

                      {/* Next Button */}
                      <button
                        onClick={() => changePage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg border transition-all ${
                          currentPage === totalPages
                            ? 'border-gray-200 text-gray-300 cursor-not-allowed'
                            : 'border-gray-200 text-gray-400 hover:border-[#B20C0F] hover:text-[#B20C0F]'
                        }`}
                        aria-label="Next page"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  )}
                </>
              )
            ) : (
              // About Second Lease Content
              <div className="prose max-w-none">
                <div className="bg-white rounded-lg p-8">
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>
                      Chez Second Lease, nous proposons une sélection professionnelle de tracteurs routiers Euro 6, configurés en 4x2, parfaitement adaptés au transport national, au transport international (TIR) et aux longues distances vers l'Afrique.
                    </p>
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
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function TrucksPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B20C0F]"></div>
        </div>
        <Footer />
      </div>
    }>
      <TrucksPageContent />
    </Suspense>
  );
}
