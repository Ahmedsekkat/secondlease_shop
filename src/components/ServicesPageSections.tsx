'use client';

import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import ContactForm from './ContactForm';

// Services Grid Section
export function ServicesGrid({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
            {content.subtitle || 'NOS SERVICES'}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            {content.title || 'LES SERVICES QUE NOUS PROPOSONS'}
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {content.services?.map((service: any, index: number) => {
            // Get icon component dynamically
            const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Star;
            
            return (
              <div 
                key={index}
                className="group bg-white border-2 border-gray-100 rounded-xl p-6 text-center hover:border-[#AE0508] hover:shadow-xl transition-all duration-300"
              >
                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-14 h-14 bg-[#AE0508]/10 rounded-lg flex items-center justify-center group-hover:bg-[#AE0508] transition-colors">
                    <IconComponent className="w-7 h-7 text-[#AE0508] group-hover:text-white transition-colors" strokeWidth={2} />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section
export function WhyChooseUs({ content }: { content: any }) {
  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
      style={{ 
        backgroundColor: content.backgroundColor || '#1a1a1a',
        backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="w-full px-4 sm:px-8 lg:px-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-wider px-4 py-2 bg-white/10 text-white rounded-full inline-block mb-4">
            {content.subtitle || 'POURQUOI NOUS CHOISIR'}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
            {content.title}
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {content.cards?.map((card: any, index: number) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-white mb-3">
                {card.title}
              </h3>
              <p className="text-gray-200 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Partners Section
export function PartnersSection({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
            PARTENAIRES
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            {content.title || 'NOS PARTENAIRES'}
          </h2>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-16">
          {content.partners?.map((partner: any, index: number) => (
            <div key={index} className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="h-16 lg:h-20 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// DAF Cards Section
export function DAFCards({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {content.cards?.map((card: any, index: number) => (
            <div 
              key={index}
              className="relative overflow-hidden group h-[400px] lg:h-[450px] rounded-xl border-2 border-gray-100 hover:border-[#AE0508] hover:shadow-xl transition-all duration-300"
            >
              {/* Background Image */}
              <img 
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-6 lg:p-10 flex flex-col justify-end text-white">
                <h3 className="text-2xl lg:text-3xl font-bold mb-3 lg:mb-4">
                  {card.title}
                </h3>
                <p className="text-white/90 mb-4 lg:mb-6 text-sm leading-relaxed">
                  {card.description}
                </p>
                <Link
                  href={card.buttonLink || '#'}
                  className="inline-flex items-center justify-center px-6 lg:px-8 py-2.5 lg:py-3 rounded-lg bg-white/10 backdrop-blur border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-colors duration-300 w-fit uppercase text-sm tracking-wider"
                >
                  {card.buttonText || 'Learn More'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Form Section
export function ContactFormSection({ content }: { content: any }) {
  const backgroundImage = content.backgroundImage || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80';
  
  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 relative overflow-hidden"
      style={{ 
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="w-full px-4 sm:px-8 lg:px-16 relative z-10">
        <div className="max-w-md mx-auto lg:mx-0">
          <ContactForm title={content.title || 'Prise de rendez-vous'} />
        </div>
      </div>
    </section>
  );
}
