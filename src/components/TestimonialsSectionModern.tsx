'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  position?: string;
  company?: string;
  rating: number;
  image?: string;
  date?: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSectionModern({ testimonials }: TestimonialsSectionProps) {
  const params = useParams();
  const locale = params.locale as string;
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerSlide = 3;

  const translations = {
    fr: {
      badge: 'TÉMOIGNAGES CLIENTS',
      title: 'Ce Que Disent Nos Clients',
      subtitle: 'Voyez ce que les utilisateurs disent de nous',
      excellent: 'Excellent'
    },
    en: {
      badge: 'CLIENT TESTIMONIALS',
      title: 'What Our Clients Say',
      subtitle: 'See what users say about us',
      excellent: 'Excellent'
    },
    es: {
      badge: 'TESTIMONIOS DE CLIENTES',
      title: 'Lo Que Dicen Nuestros Clientes',
      subtitle: 'Vea lo que dicen los usuarios sobre nosotros',
      excellent: 'Excelente'
    }
  };

  const t = translations[locale as keyof typeof translations] || translations.fr;

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerSlide);

  const nextSlide = () => {
    if (currentIndex + itemsPerSlide < testimonials.length) {
      setCurrentIndex(currentIndex + itemsPerSlide);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(Math.max(0, currentIndex - itemsPerSlide));
    }
  };

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <AnimatedSection direction="right">
    <section className="py-16 sm:py-20 lg:py-24 bg-white flex items-center">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center">
          {/* Left Side - Title & Rating */}
          <div className="lg:w-1/3">
            <div className="sticky top-24">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
                {t.badge}
              </span>
              
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                {t.title}
              </h2>
              
              <p className="text-gray-600 text-lg mb-8">
                {t.subtitle}
              </p>

              {/* Rating Display */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-8 w-8 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{t.excellent}</p>
                <p className="text-base text-gray-600">
                  {testimonials.length} {locale === 'fr' ? 'avis' : locale === 'es' ? 'reseñas' : 'reviews'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Testimonials Horizontal Slider */}
          <div className="lg:w-2/3 relative">
            {/* Scrollable Container */}
            <div className="flex gap-3 sm:gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-3 px-3 sm:-mx-4 sm:px-4 md:-mx-8 md:px-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="bg-[#8B0000] text-white p-4 sm:p-6 md:p-8 rounded-2xl border border-[#6B0000] transform transition-all duration-300 hover:scale-105 min-h-[320px] sm:min-h-[360px] md:min-h-[400px] flex flex-col flex-shrink-0 snap-center w-[85vw] sm:w-[45vw] md:w-[30vw] lg:w-[calc(50%-0.75rem)]"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Stars & Date */}
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className="flex gap-0.5 sm:gap-1">
                      {[...Array(testimonial.rating || 5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    {testimonial.date && (
                      <span className="text-[10px] sm:text-xs text-gray-400">
                        {new Date(testimonial.date).toLocaleDateString(locale)}
                      </span>
                    )}
                  </div>

                  {/* Quote */}
                  <div className="mb-4 sm:mb-6 flex-1">
                    <Quote className="h-8 w-8 sm:h-10 sm:w-10 text-white/30 mb-3 sm:mb-4" />
                    <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed">
                      {testimonial.quote}
                    </p>
                  </div>

                  {/* Author */}
                  <div className="border-t border-white/20 pt-3 sm:pt-4 mt-auto">
                    <p className="font-bold text-white text-sm sm:text-base md:text-lg">
                      {testimonial.author}
                    </p>
                    {testimonial.position && (
                      <p className="text-xs sm:text-sm text-white/70 mt-1">
                        {testimonial.position}
                        {testimonial.company && ` • ${testimonial.company}`}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Scroll Indicator */}
            <div className="text-center mt-4 text-xs sm:text-sm text-gray-500">
              <p className="flex items-center justify-center gap-2">
                <span>←</span>
                <span>{locale === 'fr' ? 'Faites glisser pour voir plus' : locale === 'es' ? 'Desliza para ver más' : 'Swipe to see more'}</span>
                <span>→</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}
