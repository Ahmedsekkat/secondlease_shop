'use client';

import { useState } from 'react';
import { usePathname, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { X, Search, Phone } from 'lucide-react';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('nav');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/${locale}/trucks?search=${encodeURIComponent(searchQuery)}`;
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: 9998 }}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 lg:hidden transform transition-transform duration-500 ease-out shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ zIndex: 9999 }}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 bg-gray-900/50 backdrop-blur-sm border-b border-white/10">
          <img 
            src="https://secondlease.ma/wp-content/uploads/2024/12/logo-second-lease-png-0-300x65.webp" 
            alt="Second Lease" 
            className="h-10 w-auto object-contain"
          />
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="flex flex-col h-[calc(100%-68px)] overflow-y-auto">
          {/* Mobile Search */}
          <div className="p-6 border-b border-white/10">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pr-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:bg-white/20 focus:border-[#AE0508] text-sm text-white placeholder:text-white/60"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#AE0508] hover:bg-[#8B0000] rounded-lg transition-colors"
              >
                <Search className="h-4 w-4 text-white" />
              </button>
            </form>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex-1 p-6 space-y-2">
            <Link 
              href={`/${locale}`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                pathname === `/${locale}` || pathname === '/'
                  ? 'bg-[#AE0508] text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={onClose}
            >
              <span className="text-base">{t('home')}</span>
            </Link>
            
            <Link 
              href={`/${locale}/trucks`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                pathname?.includes('/trucks') 
                  ? 'bg-[#AE0508] text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={onClose}
            >
              <span className="text-base">{t('findTruck')}</span>
            </Link>
            
            <Link 
              href={`/${locale}/services`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                pathname?.includes('/services') 
                  ? 'bg-[#AE0508] text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={onClose}
            >
              <span className="text-base">{t('services')}</span>
            </Link>

            <Link 
              href={`/${locale}/about`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                pathname?.includes('/about') 
                  ? 'bg-[#AE0508] text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={onClose}
            >
              <span className="text-base">{t('about')}</span>
            </Link>

            <Link 
              href={`/${locale}/blog`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                pathname?.includes('/blog') 
                  ? 'bg-[#AE0508] text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={onClose}
            >
              <span className="text-base">{t('blog')}</span>
            </Link>

            <Link 
              href={`/${locale}/contact`}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                pathname?.includes('/contact') 
                  ? 'bg-[#AE0508] text-white' 
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
              onClick={onClose}
            >
              <span className="text-base">{t('contact')}</span>
            </Link>
          </nav>

          {/* Mobile Bottom - Phone */}
          <div className="p-6 border-t border-white/10">
            <a
              href="tel:+212539401655"
              className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-[#AE0508] hover:bg-[#8B0000] text-white rounded-xl transition-all font-medium"
            >
              <Phone className="h-5 w-5" />
              <span>+212 539 401 655</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
