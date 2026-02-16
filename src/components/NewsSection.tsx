'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, ArrowRight, ChevronRight } from 'lucide-react';

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  location: string;
  category: string;
  slug: string;
}

interface NewsSectionProps {
  articles: NewsArticle[];
}

export default function NewsSection({ articles }: NewsSectionProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  if (articles.length === 0) return null;

  // Get featured articles (first 2) and regular articles
  const featuredArticles = articles.slice(0, 2);
  const regularArticles = articles.slice(2, 6);

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-3 py-1.5 bg-red-50 text-[#AE0508] text-xs font-bold mb-3 rounded-full">
            ACTUALITÉS
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#02294A] mb-3">
            Dernières Actualités Second Lease
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Restez informé des dernières nouveautés, événements et innovations dans le secteur des véhicules professionnels.
          </p>
        </div>

        {/* Featured Articles (Large Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredArticles.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="group relative overflow-hidden border-2 border-gray-200 hover:border-[#AE0508] transition-all duration-300 h-[320px]"
              onMouseEnter={() => setHoveredId(article.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image */}
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop';
                }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                {/* Category Badge */}
                <div className="inline-block px-3 py-1 bg-[#AE0508] text-xs font-bold mb-3 rounded">
                  {article.category}
                </div>
                
                {/* Date & Location */}
                <div className="flex items-center gap-4 text-sm text-gray-300 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {article.date}
                  </span>
                  <span>•</span>
                  <span>{article.location}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#AE0508] transition-colors">
                  {article.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-gray-300 mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                
                {/* Read More */}
                <div className="flex items-center gap-2 text-[#AE0508] font-semibold">
                  <span>Lire la suite</span>
                  <ArrowRight className={`h-5 w-5 transition-transform ${
                    hoveredId === article.id ? 'translate-x-2' : ''
                  }`} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Regular Articles (Grid) */}
        {regularArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {regularArticles.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group bg-white overflow-hidden border-2 border-gray-200 hover:border-[#AE0508] transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&h=300&fit=crop';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-[#AE0508] text-white text-xs font-bold rounded">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-5">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                  </div>
                  
                  {/* Title */}
                  <h4 className="text-lg font-bold text-[#02294A] mb-2 group-hover:text-[#AE0508] transition-colors line-clamp-2">
                    {article.title}
                  </h4>
                  
                  {/* Location */}
                  <p className="text-sm text-gray-500 mb-3">
                    {article.location}
                  </p>
                  
                  {/* Read More Link */}
                  <div className="flex items-center gap-1 text-[#AE0508] font-semibold text-sm">
                    <span>Lire plus</span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#02294A] text-white font-bold text-lg hover:bg-[#AE0508] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <span>Voir toutes les actualités</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
