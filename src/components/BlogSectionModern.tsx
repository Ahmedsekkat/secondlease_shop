'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Calendar, User, ArrowRight, ChevronLeft, ChevronRight, Share2 } from 'lucide-react';
import { getPageSection } from '@/lib/api/pageContent';
import { shareURL } from '@/lib/shareUtils';
import AnimatedSection from './AnimatedSection';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

interface BlogSectionProps {
  limit?: number;
}

export default function BlogSectionModern({ limit = 5 }: BlogSectionProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const params = useParams();
  const locale = params.locale as string;

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = async () => {
    try {
      setLoading(true);
      const data = await getPageSection('home', 'news');
      const formattedPosts = data.slice(0, limit).map(item => ({
        id: item.id,
        ...item.content
      }));
      setPosts(formattedPosts);
    } catch (error) {
      console.error('Error loading blog posts:', error);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const nextSlide = () => {
    if (currentIndex < posts.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const getTranslation = () => {
    const translations = {
      fr: {
        badge: 'ACTUALITÉS & ARTICLES',
        title: 'Dernières actualités',
        subtitle: 'Restez informé des dernières tendances et actualités du secteur',
        readMore: 'Lire plus',
        viewAll: 'Voir tous les articles',
        by: 'Par'
      },
      en: {
        badge: 'NEWS & ARTICLES',
        title: 'Latest news & articles',
        subtitle: 'Stay informed about the latest trends and industry news',
        readMore: 'Read more',
        viewAll: 'View all articles',
        by: 'By'
      },
      es: {
        badge: 'NOTICIAS Y ARTÍCULOS',
        title: 'Últimas noticias',
        subtitle: 'Manténgase informado sobre las últimas tendencias y noticias del sector',
        readMore: 'Leer más',
        viewAll: 'Ver todos los artículos',
        by: 'Por'
      }
    };
    return translations[locale as keyof typeof translations] || translations.fr;
  };

  const t = getTranslation();

  const handleShare = async (e: React.MouseEvent, post: BlogPost) => {
    e.preventDefault();
    e.stopPropagation();
    
    const blogUrl = `${window.location.origin}/${locale}/blog/${post.slug}`;
    const result = await shareURL(blogUrl, post.title, post.excerpt);
    
    if (result.success) {
      console.log('✅ Blog post shared successfully');
    } else if (result.error !== 'User cancelled') {
      alert(`❌ Erreur: ${result.error}`);
    }
  };

  if (loading || posts.length === 0) return null;

  return (
    <AnimatedSection direction="left">
      <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #AE0508 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>

        <div className="w-full px-4 sm:px-8 lg:px-16 relative">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
              {t.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          {/* Blog Posts Carousel */}
          <div className="relative">
            {/* Navigation Buttons */}
            {posts.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  disabled={currentIndex === 0}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-6 w-6 text-gray-900" />
                </button>
                <button
                  onClick={nextSlide}
                  disabled={currentIndex === posts.length - 1}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-6 w-6 text-gray-900" />
                </button>
              </>
            )}

            {/* Posts Grid */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="group block bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#AE0508] transition-all duration-300 hover:shadow-xl"
                    >
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-[#AE0508] text-white text-xs font-bold rounded-full">
                            {post.category}
                          </span>
                        </div>
                        
                        {/* Share Button */}
                        <button
                          onClick={(e) => handleShare(e, post)}
                          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-green-600 group/share transition-all duration-300 opacity-0 group-hover:opacity-100"
                          title="Partager cet article"
                        >
                          <Share2 className="w-4 h-4 text-gray-600 group-hover/share:text-white transition-colors" />
                        </button>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        {/* Meta */}
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span>{t.by} {post.author}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#AE0508] transition-colors line-clamp-2">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-gray-600 mb-4 line-clamp-3">
                          {post.excerpt}
                        </p>

                        {/* Read More Link */}
                        <div className="flex items-center gap-2 text-[#AE0508] font-medium group-hover:gap-3 transition-all">
                          <span>{t.readMore}</span>
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            {posts.length > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {posts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? 'w-8 bg-[#AE0508]'
                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#AE0508] hover:bg-[#8B0000] text-white font-medium rounded-lg transition-all hover:gap-3"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}
