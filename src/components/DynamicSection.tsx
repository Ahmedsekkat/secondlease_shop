'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, Gauge, CheckCircle, Settings, Truck as TruckIcon } from 'lucide-react';
import HeroSlider from './HeroSlider';
import HeroWithSearch from './HeroWithSearch';
import FeaturesSection from './FeaturesSection';
import FeaturesSectionModern from './FeaturesSectionModern';
import StatisticsSection from './StatisticsSection';
import NewsSection from './NewsSection';
import DeliveriesSection from './DeliveriesSection';
import DeliveriesSectionModern from './DeliveriesSectionModern';
import TestimonialsSection from './TestimonialsSection';
import TestimonialsSectionModern from './TestimonialsSectionModern';
import TruckCategoriesSection from './TruckCategoriesSection';
import BlogSectionModern from './BlogSectionModern';
import TruckCard from './TruckCard';
import { ServicesGrid, WhyChooseUs, PartnersSection, DAFCards, ContactFormSection } from './ServicesPageSections';
import { VisionSection, FounderMessage, LocationsSection, ValuesSection } from './AboutPageSections';
import { ContactHero, ContactInfo, SocialMedia } from './ContactPageSections';
import ServiceCard from './ServiceCard';
import ServicesImageCards from './ServicesImageCards';
import PartnersLogoSection from './PartnersLogoSection';
import { getPublishedTrucks } from '@/lib/api';

interface DynamicSectionProps {
  section: any;
  index?: number;
}

export default function DynamicSection({ section, index = 0 }: DynamicSectionProps) {
  const [trucks, setTrucks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  const sectionName = section.section_name;
  const content = section.content;

  // Load trucks if this is the trucks section
  useEffect(() => {
    if (sectionName === 'trucks_showcase') {
      loadTrucks();
    }
  }, [sectionName]);

  const loadTrucks = async () => {
    try {
      setLoading(true);
      const allTrucks = await getPublishedTrucks();
      setTrucks(allTrucks.slice(0, 4)); // Get first 4 trucks
    } catch (error) {
      console.error('Error loading trucks:', error);
    } finally {
      setLoading(false);
    }
  };

  // Render different components based on section name
  switch (sectionName) {
    case 'hero_slider':
      // Use HeroWithSearch (search bar version) with CMS data
      return <HeroWithSearch 
        title={content.title}
        subtitle={content.subtitle}
        description={content.description}
        backgroundImage={content.backgroundImage}
        searchPlaceholder={content.searchPlaceholder}
      />;

    case 'features':
      return <FeaturesSectionModern content={content} />;

    case 'truck_categories':
      // Truck categories with CMS data
      const categories = content.categories && Array.isArray(content.categories)
        ? content.categories
        : undefined;
      return <TruckCategoriesSection categories={categories} />;

    case 'category_super_space_cab':
    case 'category_space_cab':
    case 'category_low_deck':
      // Individual category cards - will be grouped by homepage
      return null; // Don't render individually, they'll be grouped

    case 'statistics':
      // Hide statistics section
      return null;

    case 'news':
      // Extract news articles from content
      const articles = content.articles && Array.isArray(content.articles)
        ? content.articles.map((item: any, index: number) => ({
            id: index + 1,
            ...item
          }))
        : [];
      return <NewsSection articles={articles} />;

    case 'deliveries':
      // Extract deliveries from content - Use modern version
      const deliveries = content.deliveries && Array.isArray(content.deliveries)
        ? content.deliveries.map((item: any, index: number) => ({
            id: index + 1,
            ...item
          }))
        : [];
      return <DeliveriesSectionModern deliveries={deliveries} />;

    case 'testimonials':
      // Extract testimonials from content - Use modern version
      const testimonials = content.testimonials && Array.isArray(content.testimonials)
        ? content.testimonials.map((item: any, index: number) => ({
            id: index + 1,
            quote: item.quote || item.text || '',
            author: item.author || item.name || 'Anonymous',
            position: item.position || item.role || '',
            company: item.company || '',
            rating: item.rating || 5,
            image: item.image || item.avatar || '',
            date: item.date || new Date().toISOString()
          }))
        : [];
      return <TestimonialsSectionModern testimonials={testimonials} />;

    case 'trucks_showcase':
      return (
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 bg-white">
          <div className="w-full px-3 sm:px-4 md:px-8 lg:px-16">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 sm:mb-8 md:mb-12 gap-3 sm:gap-4">
              <div className="flex-1 min-w-0">
                <span className="text-[10px] sm:text-xs font-bold tracking-wider px-3 sm:px-4 py-1 sm:py-1.5 md:py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-2 sm:mb-3 md:mb-4">
                  NOTRE STOCK
                </span>
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 mb-1 sm:mb-2 truncate">
                  {content.title || 'Nos Camions Disponibles'}
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm md:text-base truncate">
                  {content.subtitle || 'Découvrez notre sélection de véhicules professionnels'}
                </p>
              </div>
              <Link 
                href="/trucks"
                className="w-full md:w-auto px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 bg-[#AE0508] text-white font-semibold rounded-lg hover:bg-[#8B0000] transition-all hover:shadow-lg flex items-center justify-center gap-2 whitespace-nowrap text-sm sm:text-base flex-shrink-0"
              >
                Voir Tout le Stock
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white border-2 border-gray-100 rounded-lg animate-pulse overflow-hidden">
                    <div className="h-56 bg-gray-200"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : trucks.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                {trucks.map((truck) => (
                  <TruckCard key={truck.id} truck={truck} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">Aucun camion disponible pour le moment</p>
              </div>
            )}
          </div>
        </section>
      );

    case 'services_grid':
      return <ServicesGrid content={content} />;

    case 'why_choose_us':
      return <WhyChooseUs content={content} />;

    case 'partners':
      return <PartnersSection content={content} />;

    case 'daf_cards':
      return <DAFCards content={content} />;

    case 'contact_form':
      return null; // Hidden - form removed from services page

    case 'vision_section':
      return <VisionSection content={content} />;

    case 'founder_message':
      return <FounderMessage content={content} />;

    case 'locations':
      return <LocationsSection content={content} />;

    case 'values':
      return <ValuesSection content={content} />;

    case 'contact_hero':
      return <ContactHero content={content} />;

    case 'contact_info':
      return <ContactInfo content={content} />;

    case 'social_media':
      return <SocialMedia content={content} />;

    case 'blog':
      // Blog section with configurable limit
      const limit = content.limit || 5;
      return <BlogSectionModern limit={limit} />;

    case 'services_hero':
      // Hero section is handled by the page itself
      return null;

    case 'service_financing':
    case 'service_warranty':
    case 'service_delivery':
    case 'service_aftersales':
    case 'service_tradein':
      // Individual service cards - rendered in grid by parent
      return <ServiceCard content={content} index={index} />;

    case 'services_image_cards':
      // Image cards section (like truck categories)
      return <ServicesImageCards content={content} />;

    case 'partners_logos':
      // Animated partners logos section
      return <PartnersLogoSection content={content} />;

    default:
      console.warn(`Unknown section type: ${sectionName}`);
      return null;
  }
}
