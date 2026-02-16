'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { CheckCircle, Truck, DollarSign, Wrench, Package, Shield, HeadphonesIcon, Award } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { getPageContent } from '@/lib/api/pageContent';

interface FeaturesSectionProps {
  content?: any;
}

export default function FeaturesSectionModern({ content: propContent }: FeaturesSectionProps) {
  const [features, setFeatures] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [badge, setBadge] = useState('');
  const [ctaText, setCtaText] = useState('');
  const params = useParams();
  const locale = (params.locale as string) || 'fr';

  useEffect(() => {
    if (propContent) {
      // Use content passed from parent (already locale-specific)
      loadFromProps(propContent);
    } else {
      // Fallback: load from API with locale
      loadFeatures();
    }
  }, [propContent, locale]);

  const loadFromProps = (content: any) => {
    console.log('📝 Features: Loading from props with content:', content);
    setTitle(content.title || 'Nos Avantages');
    setSubtitle(content.subtitle || 'Pourquoi choisir Second Lease?');
    setBadge(content.badge || 'POURQUOI NOUS CHOISIR');
    setCtaText(content.ctaText || 'Découvrez nos services');
    setFeatures(content.features || []);
  };

  const loadFeatures = async () => {
    try {
      console.log('📄 Features: Loading from API for locale:', locale);
      const data = await getPageContent('home', locale);
      const featuresSection = data.find((s: any) => s.section_name === 'features');
      
      if (featuresSection && featuresSection.content) {
        console.log('✅ Features: Found section with content:', featuresSection.content);
        loadFromProps(featuresSection.content);
      } else {
        console.warn('⚠️ Features: Section not found, using defaults');
      }
    } catch (error) {
      console.error('❌ Features: Error loading:', error);
    }
  };

  // Icon mapping based on feature title or icon field
  const getIcon = (feature: any) => {
    const title = feature.title?.toLowerCase() || '';
    const icon = feature.icon?.toLowerCase() || '';
    
    // Map based on keywords in title or icon
    if (title.includes('sélection') || title.includes('selection') || icon.includes('truck')) {
      return Truck;
    }
    if (title.includes('qualité') || title.includes('quality') || title.includes('certif') || icon.includes('check') || icon.includes('shield')) {
      return Shield;
    }
    if (title.includes('prix') || title.includes('price') || title.includes('compétit') || icon.includes('dollar')) {
      return DollarSign;
    }
    if (title.includes('service') || title.includes('maintenance') || title.includes('après') || icon.includes('wrench')) {
      return Wrench;
    }
    if (title.includes('support') || title.includes('expert') || icon.includes('phone')) {
      return HeadphonesIcon;
    }
    if (title.includes('livraison') || title.includes('delivery') || icon.includes('package')) {
      return Package;
    }
    
    // Default icon
    return Award;
  };

  if (features.length === 0) return null;

  return (
    <AnimatedSection direction="right">
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Truck Image - Low Opacity */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop&q=80)',
          filter: 'grayscale(30%)'
        }}
      />
      
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/98 via-gray-900/96 to-gray-900/98" />
      
      <div className="w-full px-3 sm:px-4 md:px-8 lg:px-16 relative">
        {/* Section Title */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12 lg:mb-16">
          {badge && (
            <div className="inline-block mb-2 sm:mb-3 md:mb-4">
              <span className="text-[10px] sm:text-xs font-bold tracking-wider px-3 sm:px-4 py-1 sm:py-1.5 md:py-2 bg-[#AE0508]/20 text-[#AE0508] rounded-full">
                {badge}
              </span>
            </div>
          )}
          {title && (
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-2 sm:mb-3 md:mb-4 px-3 sm:px-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl max-w-2xl mx-auto px-3">
              {subtitle}
            </p>
          )}
        </div>

        {/* Features Grid - Bold Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const IconComponent = getIcon(feature);
            
            return (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-gray-800 to-gray-900 p-4 sm:p-5 md:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-gray-700 hover:border-[#AE0508] transition-all duration-500 hover:shadow-2xl hover:shadow-[#AE0508]/20 hover:-translate-y-2"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#AE0508]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl" />
                
                {/* Icon */}
                <div className="relative mb-3 sm:mb-4 md:mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-[#AE0508] to-[#8B0000] rounded-xl sm:rounded-2xl flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg shadow-[#AE0508]/50">
                    <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-10 lg:w-10 text-white" />
                  </div>
                  {/* Animated ring */}
                  <div className="absolute inset-0 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 border-2 border-[#AE0508]/30 rounded-xl sm:rounded-2xl animate-ping opacity-0 group-hover:opacity-100" />
                </div>

                {/* Content */}
                <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-2.5 md:mb-3 group-hover:text-[#AE0508] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative corner */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-t-2 border-r-2 border-[#AE0508]/20 group-hover:border-[#AE0508] transition-colors duration-300 rounded-tr-2xl sm:rounded-tr-3xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}
