'use client';

import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  position?: string;
  company?: string;
  rating: number;
  image?: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= testimonials.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, testimonials.length - itemsPerView) : prev - 1
    );
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerView);

  if (testimonials.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23004e90" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1.5 bg-red-50 text-[#AE0508] text-xs font-bold mb-3">
            TÉMOIGNAGES CLIENTS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#AE0508] mb-3">
            Ce Que Disent Nos Clients
          </h2>
          <p className="text-gray-600 text-base mb-5 max-w-2xl mx-auto">
            Voyez ce que les utilisateurs disent de nous.
          </p>
          <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 inline-flex px-6 py-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-green-500 text-green-500" />
            ))}
            <span className="ml-2 text-lg font-bold text-gray-900">Excellent</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-8 border-2 border-gray-100 hover:border-[#AE0508] transition-all duration-300 group relative overflow-hidden"
              >
                {/* Quote Icon */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#AE0508] to-[#8B0000] flex items-center justify-center">
                    <Quote className="h-7 w-7 text-white" />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-gray-700 leading-relaxed mb-6 text-base">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t-2 border-gray-100">
                  {testimonial.image && (
                    <div className="relative">
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="w-14 h-14 border-3 border-white ring-2 ring-[#AE0508]/20"
                        onError={(e) => {
                          e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.author)}&background=AE0508&color=fff&size=100&bold=true`;
                        }}
                      />
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-[#02294A] text-lg">{testimonial.author}</p>
                    {testimonial.position && (
                      <p className="text-sm text-gray-500 font-medium">
                        {testimonial.position}
                      </p>
                    )}
                    {testimonial.company && (
                      <p className="text-xs text-gray-400">
                        {testimonial.company}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {testimonials.length > itemsPerView && (
            <div className="flex justify-center gap-4 mt-12">
              <button
                onClick={prevSlide}
                className="group p-4 bg-gradient-to-br from-[#AE0508] to-[#8B0000] text-white transition-all duration-300 transform hover:scale-110"
                aria-label="Previous"
              >
                <ChevronLeft className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={nextSlide}
                className="group p-4 bg-gradient-to-br from-[#AE0508] to-[#8B0000] text-white transition-all duration-300 transform hover:scale-110"
                aria-label="Next"
              >
                <ChevronRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

          {/* Dots Indicator */}
          {testimonials.length > itemsPerView && (
            <div className="flex justify-center gap-3 mt-8">
              {Array.from({ length: Math.ceil(testimonials.length / itemsPerView) }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i * itemsPerView)}
                  className={`h-3 transition-all duration-300 ${
                    Math.floor(currentIndex / itemsPerView) === i
                      ? 'bg-gradient-to-r from-[#AE0508] to-[#8B0000] w-10 shadow-md'
                      : 'bg-gray-300 w-3 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
