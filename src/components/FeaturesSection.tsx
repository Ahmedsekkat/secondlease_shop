'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, Truck, DollarSign, Wrench, Package, Shield, HeadphonesIcon, Award } from 'lucide-react';
import { getPageSection } from '@/lib/api/pageContent';

export default function FeaturesSection() {
  const [features, setFeatures] = useState<any[]>([]);
  const [title, setTitle] = useState('Nos Avantages');
  const [subtitle, setSubtitle] = useState('');

  useEffect(() => {
    loadFeatures();
  }, []);

  const loadFeatures = async () => {
    try {
      const data = await getPageSection('home', 'features');
      if (data && data.length > 0 && data[0].content) {
        const content = data[0].content;
        setTitle(content.title || 'Nos Avantages');
        setSubtitle(content.subtitle || '');
        setFeatures(content.features || []);
      }
    } catch (error) {
      console.error('Error loading features:', error);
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
    if (title.includes('qualité') || title.includes('quality') || title.includes('certif') || icon.includes('check')) {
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
    <section className="py-12 md:py-16 bg-gray-50 border-y-2 border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        {title && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#02294A] mb-3">
              {title}
            </h2>
            {subtitle && (
              <p className="text-gray-600 text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Features Grid - Dynamic columns based on count */}
        <div className={`grid grid-cols-1 md:grid-cols-${Math.min(features.length, 4)} gap-6 md:gap-8`}>
          {features.map((feature, index) => {
            const IconComponent = getIcon(feature);
            
            return (
              <div 
                key={index}
                className="group text-center p-8 bg-white border-2 border-gray-200 hover:border-[#AE0508] transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#AE0508] to-[#8B0000] text-white flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110">
                  <IconComponent className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold text-[#02294A] mb-3 group-hover:text-[#AE0508] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
