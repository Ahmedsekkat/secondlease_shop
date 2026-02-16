'use client';

interface Partner {
  name: string;
  logo: string;
}

interface PartnersLogoSectionProps {
  content: {
    title?: string;
    subtitle?: string;
    partners: Partner[];
  };
}

export default function PartnersLogoSection({ content }: PartnersLogoSectionProps) {
  // Duplicate partners array for seamless loop
  const duplicatedPartners = [...content.partners, ...content.partners];

  return (
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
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

        {/* Infinite Scrolling Logos */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Scrolling Container */}
          <div className="flex">
            <div className="flex animate-scroll-left">
              {duplicatedPartners.map((partner, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 mx-8 sm:mx-12 flex items-center justify-center"
                  style={{ width: '180px', height: '100px' }}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }

        .animate-scroll-left:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
