'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter, useParams } from 'next/navigation';
import { Menu, X, Facebook, Youtube, Instagram, Linkedin, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('nav');

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="relative z-40">
      {/* Top Bar - White with Logo (and Language/Social on Desktop) */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 py-5">
          <div className="flex items-center justify-between">
            {/* Left: Language Switcher (Desktop Only) */}
            <div className="hidden lg:block w-1/4">
              <LanguageSwitcher />
            </div>

            {/* Center/Left: Logo */}
            <div className="flex-1 lg:flex lg:justify-center">
              <Link href={`/${locale}`} className="flex items-center">
                <Image 
                  src="/logo.png" 
                  alt="Second Lease" 
                  width={220}
                  height={50}
                  className="h-12 w-auto object-contain"
                  priority
                />
              </Link>
            </div>

            {/* Right: Social Media Icons (Desktop Only) + Mobile Menu Button */}
            <div className="flex items-center justify-end gap-2 lg:w-1/4">
              {/* Social Icons - Desktop Only */}
              <a 
                href="https://web.facebook.com/secondlease.official/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden lg:flex w-8 h-8 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors items-center justify-center"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" fill="white" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="https://www.instagram.com/second.lease/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden lg:flex w-8 h-8 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors items-center justify-center"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="https://ma.linkedin.com/company/bonne-route-auto" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden lg:flex w-8 h-8 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors items-center justify-center"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="white" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://www.youtube.com/@Secondlease" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden lg:flex w-8 h-8 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors items-center justify-center"
                aria-label="YouTube"
              >
                <svg className="h-4 w-4" fill="white" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 transition-colors rounded"
              >
                {isMobileMenuOpen ? (
                  <X className="h-8 w-8 text-[#B20C0F]" />
                ) : (
                  <Menu className="h-8 w-8 text-[#B20C0F]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar - Red (Desktop Only) */}
      <div className="hidden lg:block bg-[#B20C0F]">
        <div className="max-w-[1600px] mx-auto px-4">
          <div className="flex items-center justify-center">
            {/* Desktop Navigation - Centered */}
            <nav className="flex items-center justify-center flex-1">
              <Link 
                href={`/${locale}`}
                className={`px-6 py-5 font-medium transition-colors ${
                  pathname === `/${locale}` 
                    ? 'bg-white text-[#B20C0F]' 
                    : 'text-white hover:bg-white hover:text-[#B20C0F]'
                }`}
              >
                {t('home')}
              </Link>
              
              <Link 
                href={`/${locale}/trucks`}
                className={`px-6 py-5 font-medium transition-colors ${
                  pathname?.includes('/trucks') 
                    ? 'bg-white text-[#B20C0F]' 
                    : 'text-white hover:bg-white hover:text-[#B20C0F]'
                }`}
              >
                {t('vehicles')}
              </Link>
              
              <Link 
                href={`/${locale}/sites`}
                className={`px-6 py-5 font-medium transition-colors ${
                  pathname?.includes('/sites') 
                    ? 'bg-white text-[#B20C0F]' 
                    : 'text-white hover:bg-white hover:text-[#B20C0F]'
                }`}
              >
                {t('sites')}
              </Link>
              
              <Link 
                href={`/${locale}/services`}
                className={`px-6 py-5 font-medium transition-colors ${
                  pathname?.includes('/services') 
                    ? 'bg-white text-[#B20C0F]' 
                    : 'text-white hover:bg-white hover:text-[#B20C0F]'
                }`}
              >
                {t('services')}
              </Link>
              
              <Link 
                href={`/${locale}/contact`}
                className={`px-6 py-5 font-medium transition-colors ${
                  pathname?.includes('/contact') 
                    ? 'bg-white text-[#B20C0F]' 
                    : 'text-white hover:bg-white hover:text-[#B20C0F]'
                }`}
              >
                {t('contact')}
              </Link>
            </nav>

            {/* Mobile: Show menu text */}
            <div className="lg:hidden w-full py-4 text-center text-white font-medium">
              Menu
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 top-[88px] animate-fadeIn" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="absolute inset-0 bg-white overflow-y-auto animate-slideInRight"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* Language Switcher */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <div className="text-sm text-gray-600 mb-3">Langue</div>
                <LanguageSwitcher />
              </div>

              {/* Navigation Links */}
              <nav className="space-y-2 mb-6">
                <Link 
                  href={`/${locale}`}
                  className="block text-[#02294A] font-semibold hover:text-[#AE0508] transition-colors py-3 border-b border-gray-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('home')}
                </Link>
                <Link 
                  href={`/${locale}/trucks`}
                  className="block text-[#02294A] font-semibold hover:text-[#AE0508] transition-colors py-3 border-b border-gray-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('vehicles')}
                </Link>
                <Link 
                  href={`/${locale}/sites`}
                  className="block text-[#02294A] font-semibold hover:text-[#AE0508] transition-colors py-3 border-b border-gray-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('sites')}
                </Link>
                <Link 
                  href={`/${locale}/services`}
                  className="block text-[#02294A] font-semibold hover:text-[#AE0508] transition-colors py-3 border-b border-gray-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('services')}
                </Link>
                <Link 
                  href={`/${locale}/contact`}
                  className="block text-[#02294A] font-semibold hover:text-[#AE0508] transition-colors py-3 border-b border-gray-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('contact')}
                </Link>
              </nav>

              {/* Social Media Icons */}
              <div className="pt-6 border-t border-gray-200 mb-6">
                <div className="text-sm text-gray-600 mb-3">Suivez-nous</div>
                <div className="flex items-center gap-3">
                  <a 
                    href="https://www.facebook.com/secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors flex items-center justify-center rounded"
                    aria-label="Facebook"
                  >
                    <svg className="h-5 w-5" fill="white" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.instagram.com/secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors flex items-center justify-center rounded"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5" fill="white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors flex items-center justify-center rounded"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-5 w-5" fill="white" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.youtube.com/@secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#B20C0F] hover:bg-[#8A0A0C] transition-colors flex items-center justify-center rounded"
                    aria-label="YouTube"
                  >
                    <svg className="h-5 w-5" fill="white" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600 mb-3">Contactez-nous</div>
                <a 
                  href="tel:+212539401655"
                  className="flex items-center gap-2 text-[#02294A] font-semibold hover:text-[#B20C0F] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+212 539 401 655</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
