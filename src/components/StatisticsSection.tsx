'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Users, CheckCircle, Award } from 'lucide-react';
import { getPageSection } from '@/lib/api/pageContent';

export default function StatisticsSection() {
  const [stats, setStats] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [backgroundColor, setBackgroundColor] = useState('#02294A');

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const data = await getPageSection('home', 'statistics');
      if (data && data.length > 0 && data[0].content) {
        const content = data[0].content;
        setTitle(content.title || '');
        setBackgroundColor(content.backgroundColor || '#02294A');
        setStats(content.stats || []);
      }
    } catch (error) {
      console.error('Error loading statistics:', error);
    }
  };

  // Icon mapping based on stat label
  const getIcon = (stat: any) => {
    const label = stat.label?.toLowerCase() || '';
    
    if (label.includes('véhicule') || label.includes('stock') || label.includes('machine')) {
      return TrendingUp;
    }
    if (label.includes('expérience') || label.includes('ans')) {
      return Award;
    }
    if (label.includes('client') || label.includes('satisf')) {
      return Users;
    }
    if (label.includes('taux') || label.includes('%')) {
      return CheckCircle;
    }
    
    return TrendingUp;
  };

  if (stats.length === 0) return null;

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        {title && (
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-2"
              style={{ color: backgroundColor }}
            >
              {title}
            </h2>
          </div>
        )}

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => {
            const IconComponent = getIcon(stat);
            
            return (
              <div 
                key={index}
                className="text-center group"
              >
                {/* Icon - Blue Background */}
                <div 
                  className="w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300"
                  style={{ backgroundColor }}
                >
                  <IconComponent className="h-10 w-10 text-white" />
                </div>
                
                {/* Value */}
                <div 
                  className="text-5xl md:text-6xl font-bold mb-3 group-hover:scale-105 transition-transform duration-300"
                  style={{ color: backgroundColor }}
                >
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="text-gray-600 text-base md:text-lg font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
