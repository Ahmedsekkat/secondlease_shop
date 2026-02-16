'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ExternalLink, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import Link from 'next/link';

interface Delivery {
  id: number;
  image: string;
  deliveryDate: string;
  client?: string;
  vehicle?: string;
  linkedinUrl?: string;
}

interface DeliveriesSectionProps {
  deliveries: Delivery[];
}

export default function DeliveriesSectionModern({ deliveries }: DeliveriesSectionProps) {
  const params = useParams();
  const locale = params.locale as string;
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerSlide = 3; // Show 3 items at a time

  const translations = {
    fr: {
      badge: 'LIVRAISONS RÉUSSIES',
      title: 'Remise des Clés',
      subtitle: 'Découvrez nos dernières livraisons réussies',
      learnMore: 'En Savoir Plus'
    },
    en: {
      badge: 'SUCCESSFUL DELIVERIES',
      title: 'Key Handover',
      subtitle: 'Discover our latest successful deliveries',
      learnMore: 'Learn More'
    },
    es: {
      badge: 'ENTREGAS EXITOSAS',
      title: 'Entrega de Llaves',
      subtitle: 'Descubre nuestras últimas entregas exitosas',
      learnMore: 'Saber Más'
    }
  };

  const t = translations[locale as keyof typeof translations] || translations.fr;

  const visibleDeliveries = deliveries.slice(currentIndex, currentIndex + itemsPerSlide);

  const nextSlide = () => {
    if (currentIndex + itemsPerSlide < deliveries.length) {
      setCurrentIndex(currentIndex + itemsPerSlide); // Move 3 at a time
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(Math.max(0, currentIndex - itemsPerSlide)); // Move 3 at a time
    }
  };

  if (!deliveries || deliveries.length === 0) return null;

  return (
    <AnimatedSection direction="left">
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 relative overflow-hidden flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }} />
      </div>

      <div className="w-full px-4 sm:px-8 lg:px-16 relative">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <div className="inline-block mb-3 sm:mb-4">
            <span className="text-xs font-bold tracking-wider px-3 sm:px-4 py-1.5 sm:py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full">
              {t.badge}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            {t.title}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto px-4">
            {t.subtitle}
          </p>
        </div>

        {/* Deliveries Horizontal Slider */}
        <div className="relative">
          {/* Scrollable Container */}
          <div className="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-3 px-3 sm:-mx-4 sm:px-4 md:-mx-8 md:px-8">
            {deliveries.map((delivery, index) => (
              <div
                key={delivery.id}
                className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 transform transition-all duration-300 hover:scale-105 flex-shrink-0 snap-center w-[85vw] sm:w-[45vw] md:w-[30vw] lg:w-[calc(33.333%-1.5rem)]"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                {/* Image */}
                <div className="relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden">
                  <img
                    src={delivery.image}
                    alt={`Delivery ${delivery.id}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Date Badge */}
                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-white px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border border-gray-200 flex items-center gap-1.5 sm:gap-2">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-[#AE0508]" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-900">
                      {new Date(delivery.deliveryDate).toLocaleDateString(locale)}
                    </span>
                  </div>

                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Learn More Button */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <Link
                    href={delivery.linkedinUrl || '#'}
                    target="_blank"
                    className="flex items-center justify-center gap-2 w-full px-3 sm:px-4 py-2 sm:py-3 bg-[#AE0508] text-white font-semibold rounded-lg hover:bg-[#8B0000] transition-colors text-sm sm:text-base"
                  >
                    {t.learnMore}
                    <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-4 text-sm text-gray-500">
          <p className="flex items-center justify-center gap-2">
            <span>←</span>
            <span>Faites glisser pour voir plus</span>
            <span>→</span>
          </p>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}
