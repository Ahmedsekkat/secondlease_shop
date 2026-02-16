'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronRight as ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import TruckCard from '@/components/TruckCard';

interface Truck {
  id: number;
  sl_reference?: string;
  titre?: string;
  marque?: string;
  modele?: string;
  images?: string[];
  kilometrage?: number;
  norme?: string;
  configuration?: string;
  puissance?: number;
}

interface LatestProductsProps {
  trucks: Truck[];
}

export default function LatestProducts({ trucks }: LatestProductsProps) {
  const t = useTranslations('homepage');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Show 4 trucks at a time, but scroll 1 at a time
  const visibleCount = isMobile ? 1 : 4;
  const maxIndex = Math.max(0, trucks.length - visibleCount);

  // Get current trucks to display (4 trucks visible)
  const currentTrucks = trucks.slice(
    currentIndex,
    currentIndex + visibleCount
  );

  const goToNext = () => {
    if (isAnimating || currentIndex >= maxIndex) return;
    setDirection('right');
    setIsAnimating(true);
    setCurrentIndex((prev) => Math.min(prev + visibleCount, maxIndex));
    setTimeout(() => setIsAnimating(false), 700);
  };

  const goToPrevious = () => {
    if (isAnimating || currentIndex <= 0) return;
    setDirection('left');
    setIsAnimating(true);
    setCurrentIndex((prev) => Math.max(prev - visibleCount, 0));
    setTimeout(() => setIsAnimating(false), 700);
  };

  const goToPage = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setDirection(index > currentIndex ? 'right' : 'left');
    setIsAnimating(true);
    setCurrentIndex(index * visibleCount);
    setTimeout(() => setIsAnimating(false), 700);
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1600px] mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8">
          {/* Title with Red Arrow */}
          <h2 className="text-2xl font-medium text-gray-900">
            <span className="text-[#B20C0F] text-3xl mr-2">›</span> {t('latestProducts')}
          </h2>
        </div>
      </div>

      {/* Truck Cards Carousel - Full Width Container */}
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="relative overflow-hidden mb-6">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${(currentIndex / visibleCount) * 100}%)`,
              gap: isMobile ? '0' : '1.5rem',
            }}
          >
            {trucks.map((truck) => (
              <div
                key={truck.id}
                className="flex-shrink-0"
                style={{
                  width: isMobile ? '100%' : 'calc((100% - 4.5rem) / 4)',
                }}
              >
                <TruckCard 
                  truck={truck} 
                  imageHeight={isMobile ? 'tall' : 'default'}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Controls - Progress Dots (Left) and Navigation Arrows (Right) */}
        <div className="flex items-center justify-between">
          {/* Progress Dots - Left */}
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.ceil(trucks.length / visibleCount) }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToPage(index)}
                className={`transition-all duration-300 ${
                  Math.floor(currentIndex / visibleCount) === index
                    ? 'w-16 h-2 bg-[#B20C0F] rounded-full'
                    : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
                }`}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>

          {/* Navigation Arrows - Right (Desktop) */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={goToPrevious}
              className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:border-[#B20C0F] hover:bg-[#B20C0F] hover:text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goToNext}
              className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:border-[#B20C0F] hover:bg-[#B20C0F] hover:text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Arrows - Mobile */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={goToPrevious}
              className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:border-[#B20C0F] hover:bg-[#B20C0F] hover:text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={goToNext}
              className="w-12 h-12 flex items-center justify-center border border-gray-300 rounded-xl hover:border-[#B20C0F] hover:bg-[#B20C0F] hover:text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
