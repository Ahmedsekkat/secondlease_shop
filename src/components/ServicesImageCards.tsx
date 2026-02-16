'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useServicesPageContent } from '@/hooks/useServicesPageContent';

interface ServiceImageCard {
  title: string;
  description: string;
  image: string;
  link: string;
  badge?: string;
}

interface ServicesImageCardsProps {
  content: {
    title?: string;
    subtitle?: string;
    cards: ServiceImageCard[];
  };
}

export default function ServicesImageCards({ content }: ServicesImageCardsProps) {
  const pageContent = useServicesPageContent();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        {/* Section Header */}
        {(content.title || content.subtitle) && (
          <div className="mb-12 text-center">
            {content.title && (
              <h2 className="text-3xl sm:text-4xl font-bold text-[#02294A] mb-4">
                {content.title}
              </h2>
            )}
            {content.subtitle && (
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {content.subtitle}
              </p>
            )}
          </div>
        )}

        {/* Image Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {content.cards.map((card, index) => (
            <Link
              key={index}
              href={card.link}
              className="group relative overflow-hidden rounded-2xl aspect-[16/9] bg-gray-900"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${card.image})` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
              
              {/* Badge */}
              {card.badge && (
                <div className="absolute top-6 left-6">
                  <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full border border-white/30">
                    {card.badge}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#AE0508] transition-colors">
                  {card.title}
                </h3>
                <p className="text-white/90 mb-6 text-base sm:text-lg">
                  {card.description}
                </p>
                
                {/* CTA Button */}
                <div className="inline-flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all">
                  <span>{pageContent.learnMore}</span>
                  <ArrowRight className="h-5 w-5" strokeWidth={2} />
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#AE0508] rounded-2xl transition-colors pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
