'use client';

import * as LucideIcons from 'lucide-react';

// Vision Section
export function VisionSection({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div>
            <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
              {content.subtitle || 'Notre Vision'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {content.title}
            </h2>
            <div className="space-y-4 text-gray-600 text-base leading-relaxed">
              {content.description?.split('\n\n').map((paragraph: string, idx: number) => (
                <p key={idx}>
                  {paragraph}
                </p>
              ))}
            </div>
            {content.source && (
              <p className="mt-6 text-sm text-gray-500 italic border-l-4 border-[#AE0508] pl-4">
                {content.source}
              </p>
            )}
          </div>

          {/* Image */}
          <div className="relative rounded-xl overflow-hidden">
            <img
              src={content.image || 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800'}
              alt={content.title}
              className="w-full h-[400px] lg:h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Founder Message Section
export function FounderMessage({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Founder Photo - Left Side */}
          <div className="relative">
            <div className="rounded-xl overflow-hidden">
              <img
                src={content.founderImage || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600'}
                alt={content.founderName}
                className="w-full h-[400px] lg:h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            
            {/* Name and Title */}
            <div className="mt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {content.founderName || 'Mr. Ahmed Sekkat'}
              </h3>
              <div className="flex items-center gap-3">
                <div className="w-12 h-[2px] bg-[#AE0508]"></div>
                <p className="text-gray-600 text-sm uppercase tracking-wider font-medium">
                  {content.founderTitle || 'Fondateur de Bonne Route Auto'}
                </p>
              </div>
            </div>
          </div>

          {/* Message Content - Right Side */}
          <div className="lg:pt-0">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {content.heading || 'Bienvenue chez Second Lease'}
            </h2>
            <div className="space-y-4 text-gray-600 text-base leading-relaxed">
              {content.description?.split('\n\n').map((paragraph: string, idx: number) => (
                <p key={idx}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Strategic Locations Section
export function LocationsSection({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
            {content.subtitle || 'TROUVEZ-NOUS'}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            {content.title || 'Nos Emplacements Stratégiques'}
          </h2>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {content.locations?.map((location: any, index: number) => (
            <div 
              key={index}
              className="group bg-white border-2 border-gray-100 rounded-xl overflow-hidden hover:border-[#AE0508] hover:shadow-xl transition-all duration-300"
            >
              {/* Location Image */}
              <div className="relative h-64">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover"
                />
                {location.status && (
                  <div className="absolute top-0 right-0 bg-[#AE0508] text-white px-6 py-3 text-xs font-bold uppercase tracking-wider">
                    {location.status}
                  </div>
                )}
              </div>

              {/* Location Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-[#AE0508] mb-4">
                  {location.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed mb-6">
                  {location.description}
                </p>
                {location.city && (
                  <div className="flex items-center text-gray-900 border-t border-gray-200 pt-4">
                    <LucideIcons.MapPin className="w-5 h-5 mr-2 text-[#AE0508]" />
                    <span className="font-bold text-sm uppercase tracking-wider">{location.city}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Values Section
export function ValuesSection({ content }: { content: any }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
      <div className="w-full px-4 sm:px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
            {content.subtitle || 'CE QUI NOUS GUIDE'}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            {content.title || 'Nos Valeurs'}
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {content.cards?.map((card: any, index: number) => {
            // Get icon component dynamically
            const IconComponent = card.icon ? (LucideIcons as any)[card.icon] : null;
            
            return (
              <div 
                key={index}
                className="group bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-[#AE0508] hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 bg-[#AE0508]/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#AE0508] transition-colors">
                  {IconComponent ? (
                    <IconComponent className="w-7 h-7 text-[#AE0508] group-hover:text-white transition-colors" strokeWidth={2} />
                  ) : (
                    <span className="text-2xl text-[#AE0508] group-hover:text-white font-bold transition-colors">{index + 1}</span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
