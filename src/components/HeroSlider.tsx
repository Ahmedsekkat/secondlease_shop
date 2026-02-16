'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  ctaText?: string;
  ctaLink?: string;
  cta?: string; // Alternative field name from CMS
}

interface HeroSliderProps {
  slides: HeroSlide[];
}

export default function HeroSlider({ slides }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || slides.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  // Fallback slides if no data from CMS
  const defaultSlides = [
    {
      id: 1,
      title: "Trouvez le Camion Parfait pour Votre Entreprise",
      subtitle: "VOTRE PARTENAIRE DE CONFIANCE",
      description: "Des véhicules professionnels de qualité supérieure, inspectés et certifiés pour répondre aux exigences de votre activité.",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop",
      ctaText: "Voir Notre Stock",
      ctaLink: "/trucks"
    }
  ];

  const displaySlides = slides.length > 0 ? slides : defaultSlides;

  return (
    <section className="relative h-[500px] md:h-[580px] overflow-hidden">
      {/* Slides */}
      {displaySlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide
              ? 'opacity-100 translate-x-0'
              : index < currentSlide
              ? 'opacity-0 -translate-x-full'
              : 'opacity-0 translate-x-full'
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop';
              }}
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full max-w-[1600px] mx-auto px-4 flex items-center">
            <div className="max-w-3xl text-white">
              {/* Subtitle */}
              <div className="inline-block px-4 py-2 bg-[#AE0508] text-white text-sm font-bold mb-6 animate-fade-in">
                {slide.subtitle}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-5 animate-slide-up">
                {slide.title}
              </h1>

              {/* Description */}
              <p className="text-base md:text-lg text-gray-200 mb-6 max-w-2xl animate-slide-up animation-delay-200">
                {slide.description}
              </p>

              {/* CTA Button */}
              {(slide.ctaLink || (slide as any).cta) && (
                <Link
                  href={slide.ctaLink || (slide as any).cta || '/contact'}
                  className="inline-block px-6 py-3 bg-[#AE0508] text-white font-bold text-base hover:bg-[#8B0000] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 animate-slide-up animation-delay-400"
                >
                  {slide.ctaText || (slide as any).cta || 'Contact Us'}
                </Link>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {displaySlides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 md:p-4 bg-white/10 backdrop-blur-sm text-white hover:bg-[#AE0508] transition-all duration-300 z-10 group"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8 group-hover:-translate-x-1 transition-transform" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 md:p-4 bg-white/10 backdrop-blur-sm text-white hover:bg-[#AE0508] transition-all duration-300 z-10 group"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6 md:h-8 md:w-8 group-hover:translate-x-1 transition-transform" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {displaySlides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {displaySlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-[#AE0508] w-12'
                  : 'bg-white/50 w-2 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Slide Counter */}
      {displaySlides.length > 1 && (
        <div className="absolute bottom-8 right-8 text-white text-sm font-semibold bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
          {currentSlide + 1} / {displaySlides.length}
        </div>
      )}
    </section>
  );
}
