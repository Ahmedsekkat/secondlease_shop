'use client';

import { 
  CreditCard, 
  Shield, 
  Truck, 
  Wrench, 
  RefreshCw,
  Check,
  ArrowRight,
  Share2
} from 'lucide-react';
import { useServicesPageContent } from '@/hooks/useServicesPageContent';
import { shareURL } from '@/lib/shareUtils';

interface ServiceCardProps {
  content: {
    title: string;
    description: string;
    features: string[];
    icon: string;
  };
  index: number;
}

// Map icon names to Lucide components
const iconMap: Record<string, any> = {
  CreditCard,
  Shield,
  Truck,
  Wrench,
  RefreshCw,
};

export default function ServiceCard({ content, index }: ServiceCardProps) {
  const IconComponent = iconMap[content.icon] || CreditCard;
  const pageContent = useServicesPageContent();
  
  // Alternating colors for visual interest
  const isEven = index % 2 === 0;

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const serviceUrl = `${window.location.origin}/services`;
    const shareText = `${content.title}\n\n${content.description}`;
    
    const result = await shareURL(serviceUrl, content.title, shareText);
    
    if (result.success) {
      console.log('✅ Service shared successfully');
    } else if (result.error !== 'User cancelled') {
      alert(`❌ Erreur: ${result.error}`);
    }
  };

  return (
    <div className="group relative overflow-hidden bg-white border border-gray-200 rounded-2xl transition-all duration-500 hover:border-[#AE0508] hover:-translate-y-2">
      {/* Accent bar on top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#AE0508] to-[#8B0000] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      
      <div className="p-8">
        {/* Icon and Number */}
        <div className="flex items-start justify-between mb-6">
          <div className="relative">
            {/* Icon background with gradient border */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#AE0508] to-[#8B0000] p-[2px]">
              <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center">
                <IconComponent className="h-8 w-8 text-[#AE0508]" strokeWidth={1.5} />
              </div>
            </div>
            {/* Decorative circle */}
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#AE0508] opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          
          <div className="flex items-center gap-2">
            {/* Share Button */}
            <button
              onClick={handleShare}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-green-600 flex items-center justify-center transition-all duration-300 group/share"
              title="Partager ce service"
            >
              <Share2 className="w-4 h-4 text-gray-600 group-hover/share:text-white transition-colors" />
            </button>
            
            {/* Number badge */}
            <span className="text-sm font-bold text-[#AE0508] bg-[#AE0508]/10 px-3 py-1 rounded-full">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-[#02294A] mb-3 group-hover:text-[#AE0508] transition-colors">
          {content.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          {content.description}
        </p>

        {/* Features List - 1 column for card layout */}
        {content.features && content.features.length > 0 && (
          <div className="space-y-3 mb-6">
            {content.features.map((feature, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3 group/item"
                style={{ 
                  animationDelay: `${idx * 100}ms` 
                }}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-5 h-5 rounded-full bg-[#AE0508]/10 flex items-center justify-center group-hover/item:bg-[#AE0508] transition-colors">
                    <Check className="h-3 w-3 text-[#AE0508] group-hover/item:text-white transition-colors" strokeWidth={3} />
                  </div>
                </div>
                <span className="text-gray-700 text-sm font-medium group-hover/item:text-[#02294A] transition-colors">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Learn more link */}
        <div className="pt-4 border-t border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="inline-flex items-center gap-2 text-[#AE0508] font-semibold hover:gap-3 transition-all text-sm">
            <span>{pageContent.learnMore}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
