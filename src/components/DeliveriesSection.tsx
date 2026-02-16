'use client';

import { useState, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface Delivery {
  id: number;
  image: string;
  deliveryDate: string;
  client: string;
  vehicle: string;
  linkedinUrl: string;
}

interface DeliveriesSectionProps {
  deliveries: Delivery[];
}

export default function DeliveriesSection({ deliveries }: DeliveriesSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 768) {
        setItemsPerView(2);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(3);
      } else {
        setItemsPerView(4);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('deliveries-section');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  // Fallback deliveries if no data from CMS
  const defaultDeliveries = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
      deliveryDate: "10/01/2025",
      client: "Transport Express",
      vehicle: "DAF XF 480",
      linkedinUrl: "https://www.linkedin.com/company/second-lease"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop",
      deliveryDate: "05/01/2025",
      client: "Logistique Pro",
      vehicle: "VOLVO FH 540",
      linkedinUrl: "https://www.linkedin.com/company/second-lease"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop",
      deliveryDate: "28/12/2024",
      client: "Benali Transport",
      vehicle: "MAN TGX 500",
      linkedinUrl: "https://www.linkedin.com/company/second-lease"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop",
      deliveryDate: "15/12/2024",
      client: "Martin & Fils",
      vehicle: "SCANIA R 450",
      linkedinUrl: "https://www.linkedin.com/company/second-lease"
    }
  ];

  const displayDeliveries = deliveries.length > 0 ? deliveries : defaultDeliveries;
  const visibleDeliveries = displayDeliveries.slice(currentIndex, currentIndex + itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= displayDeliveries.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, displayDeliveries.length - itemsPerView) : prev - 1
    );
  };

  if (displayDeliveries.length === 0) return null;

  return (
    <section 
      id="deliveries-section"
      className="relative py-12 md:py-16 bg-gradient-to-br from-[#AE0508] via-[#C41E3A] to-[#8B0000] overflow-hidden"
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header with Glassmorphism - Compact */}
        <div className={`text-center mb-10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md text-white text-xs font-bold mb-4 rounded-full border border-white/30 shadow-lg">
            SUCCESSFUL DELIVERIES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3 drop-shadow-2xl">
            REMISE DES CLÉS
          </h2>
          <p className="text-white/90 text-base max-w-2xl mx-auto">
            Découvrez nos dernières livraisons réussies
          </p>
        </div>

        {/* Deliveries Carousel */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {visibleDeliveries.map((delivery, index) => (
              <div
                key={delivery.id}
                className={`group relative overflow-hidden border-3 border-white shadow-xl hover:shadow-white/50 transition-all duration-700 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${index * 150}ms` : '0ms'
                }}
              >
                {/* Image Container - 80% height */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={delivery.image}
                    alt={`Delivery to ${delivery.client}`}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop';
                    }}
                  />
                  
                  {/* Date Badge with Glassmorphism - Compact */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 shadow-xl border-2 border-white/50 transform group-hover:scale-110 transition-all duration-300">
                    <div className="flex items-center gap-2 text-[#AE0508]">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm font-bold">{(delivery as any).date || delivery.deliveryDate}</span>
                    </div>
                  </div>

                  {/* Learn More Button with Glassmorphism - Compact */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <a
                      href={(delivery as any).link || delivery.linkedinUrl || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center gap-2 px-6 py-3 bg-[#AE0508]/90 backdrop-blur-md border-2 border-white/30 text-white font-bold overflow-hidden w-full justify-center group/btn shadow-xl hover:bg-[#AE0508] transition-all duration-300"
                    >
                      {/* Button Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                      <span className="relative text-base">Learn More</span>
                      <ExternalLink className="relative h-4 w-4 group-hover/btn:translate-x-1 group-hover/btn:scale-110 transition-all duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows with Glassmorphism - Compact */}
          {deliveries.length > itemsPerView && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 p-3 bg-white/20 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-[#AE0508] transition-all duration-300 shadow-xl hover:shadow-white/50 z-10 group hover:scale-110"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 p-3 bg-white/20 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-[#AE0508] transition-all duration-300 shadow-xl hover:shadow-white/50 z-10 group hover:scale-110"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </>
          )}

          {/* Dots Indicator with Glassmorphism - Compact */}
          {deliveries.length > itemsPerView && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: Math.ceil(deliveries.length / itemsPerView) }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i * itemsPerView)}
                  className={`h-2.5 rounded-full transition-all duration-300 backdrop-blur-md border border-white/30 ${
                    Math.floor(currentIndex / itemsPerView) === i
                      ? 'bg-white w-10 shadow-lg shadow-white/50'
                      : 'bg-white/30 w-2.5 hover:bg-white/60 hover:w-5'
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
