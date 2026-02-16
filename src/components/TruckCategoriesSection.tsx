'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import AnimatedSection from './AnimatedSection';
import { ArrowRight } from 'lucide-react';

interface Category {
  name: string;
  badge: string;
  description: string;
  image: string;
  link: string;
  buttonText: string;
}

interface TruckCategoriesSectionProps {
  categories?: Category[];
}

export default function TruckCategoriesSection({ categories: cmsCategories }: TruckCategoriesSectionProps = {}) {
  const params = useParams();
  const locale = params.locale as string;

  // Default categories (fallback if no CMS data)
  const defaultCategories = [
    {
      title: 'Super Space Cab',
      titleEn: 'Super Space Cab',
      titleEs: 'Super Space Cab',
      description: 'Découvrez notre sélection de camions Super Space Cab',
      descriptionEn: 'Discover our Super Space Cab truck selection',
      descriptionEs: 'Descubra nuestra selección de camiones Super Space Cab',
      badge: 'Ne manquez pas!',
      badgeEn: 'Don\'t miss!',
      badgeEs: '¡No te lo pierdas!',
      buttonText: 'Voir les camions',
      buttonTextEn: 'View trucks',
      buttonTextEs: 'Ver camiones',
      link: '/trucks?cabin=super-space-cab',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=600&fit=crop'
    },
    {
      title: 'Space Cab',
      titleEn: 'Space Cab',
      titleEs: 'Space Cab',
      description: 'Plus de 800 camions Space Cab neufs et d\'occasion',
      descriptionEn: 'Over 800 new and used Space Cab trucks',
      descriptionEs: 'Más de 800 camiones Space Cab nuevos y usados',
      badge: 'Directement disponible',
      badgeEn: 'Directly available',
      badgeEs: 'Directamente disponible',
      buttonText: 'En savoir plus',
      buttonTextEn: 'Read more',
      buttonTextEs: 'Leer más',
      link: '/trucks?cabin=space-cab',
      image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&h=600&fit=crop'
    },
    {
      title: 'Low Deck',
      titleEn: 'Low Deck',
      titleEs: 'Low Deck',
      description: 'Camions Low Deck pour transport spécialisé',
      descriptionEn: 'Low Deck trucks for specialized transport',
      descriptionEs: 'Camiones Low Deck para transporte especializado',
      badge: 'Nouveau',
      badgeEn: 'New',
      badgeEs: 'Nuevo',
      buttonText: 'Voir les camions',
      buttonTextEn: 'View trucks',
      buttonTextEs: 'Ver camiones',
      link: '/trucks?type=low-deck',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop'
    }
  ];

  const getTranslatedText = (fr: string, en: string, es: string) => {
    if (locale === 'en') return en;
    if (locale === 'es') return es;
    return fr;
  };

  // Use CMS categories if available, otherwise use defaults
  const categoriesToDisplay = cmsCategories && cmsCategories.length > 0 
    ? cmsCategories 
    : defaultCategories;

  return (
    <AnimatedSection direction="left">
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="w-full px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categoriesToDisplay.map((category: any, index: number) => (
            <Link
              key={index}
              href={`/${locale}${category.link}`}
              className="group relative overflow-hidden rounded-xl h-[350px] block transition-transform duration-300 hover:scale-[1.02]"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              />
              
              {/* Dark Gradient Overlay Only */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-8 text-white">
                {/* Badge */}
                <div className="inline-block">
                  <span className="text-xs font-medium px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">
                    {category.badge || getTranslatedText(category.badge, category.badgeEn, category.badgeEs)}
                  </span>
                </div>

                {/* Title & Description & Button at Bottom */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-3">
                    {category.name || category.title || getTranslatedText(category.title, category.titleEn, category.titleEs)}
                  </h3>
                  <p className="text-lg text-white/90 mb-6">
                    {category.description || getTranslatedText(category.description, category.descriptionEn, category.descriptionEs)}
                  </p>
                  
                  {/* Button */}
                  <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 font-semibold rounded hover:bg-gray-100 transition-colors">
                    {category.buttonText || getTranslatedText(category.buttonText, category.buttonTextEn, category.buttonTextEs)}
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}
