'use client';

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Phone, Menu, X } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useSidebar } from './MobileSidebarWrapper';

export default function HeaderModern() {
  const { isOpen, toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('nav');

  return (
    <header className="absolute top-0 left-0 right-0 z-40 bg-white/20 backdrop-blur-md border-b border-white/10">
      {/* Top Row: Logo + Search + Icons */}
      <div className="border-b border-white/10">
        <div className="w-full px-3 sm:px-4 md:px-8 lg:px-16">
          <div className="flex items-center justify-between h-12 sm:h-14 md:h-16 lg:h-20">
            {/* Mobile: Hamburger (Left) */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
            >
              {isOpen ? (
                <X className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              ) : (
                <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              )}
            </button>

            {/* Logo - Centered on mobile, left on desktop */}
            <Link href={`/${locale}`} className="flex items-center flex-shrink-0 lg:flex-grow-0 absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0">
              <img 
                src="/logo.png" 
                alt="Second Lease" 
                className="h-8 sm:h-10 md:h-12 w-auto object-contain"
              />
            </Link>

            {/* Right Side: Language + Phone */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Language Switcher */}
              <div className="flex items-center bg-white/30 backdrop-blur-md px-3 py-2 rounded-lg border border-white/30">
                <LanguageSwitcher />
              </div>

              {/* Divider */}
              <div className="h-10 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"></div>

              {/* Phone */}
              <a
                href="tel:+212539401655"
                className="flex items-center gap-2 px-4 py-2 bg-white/30 backdrop-blur-md hover:bg-[#AE0508] hover:text-white rounded-lg transition-all group border border-white/30 text-white"
                title="+212 539 401 655"
              >
                <Phone className="h-5 w-5" />
              </a>
            </div>

            {/* Mobile: Language Switcher (Right) */}
            <div className="lg:hidden flex items-center bg-white/30 backdrop-blur-md px-1.5 sm:px-2 py-1 sm:py-1.5 rounded-lg border border-white/30 flex-shrink-0">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Navigation */}
      <div className="hidden lg:block">
        <div className="w-full px-16">
          <nav className="flex items-center gap-10 h-14">
            <Link 
              href={`/${locale}`}
              className={`text-sm font-semibold hover:text-[#AE0508] transition-all relative group px-3 py-2 ${
                pathname === `/${locale}` || pathname === '/' ? 'text-[#AE0508]' : 'text-white'
              }`}
            >
              {t('home')}
              {(pathname === `/${locale}` || pathname === '/') && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#AE0508] rounded-full"></span>
              )}
            </Link>
            
            <Link 
              href={`/${locale}/trucks`}
              className={`text-sm font-semibold hover:text-[#AE0508] transition-all relative group px-3 py-2 ${
                pathname?.includes('/trucks') ? 'text-[#AE0508]' : 'text-white'
              }`}
            >
              {t('findTruck')}
              {pathname?.includes('/trucks') && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#AE0508] rounded-full"></span>
              )}
            </Link>
            
            <Link 
              href={`/${locale}/services`}
              className={`text-sm font-semibold hover:text-[#AE0508] transition-all relative group px-3 py-2 ${
                pathname?.includes('/services') ? 'text-[#AE0508]' : 'text-white'
              }`}
            >
              {t('services')}
              {pathname?.includes('/services') && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#AE0508] rounded-full"></span>
              )}
            </Link>

            <Link 
              href={`/${locale}/about`}
              className={`text-sm font-semibold hover:text-[#AE0508] transition-all relative group px-3 py-2 ${
                pathname?.includes('/about') ? 'text-[#AE0508]' : 'text-white'
              }`}
            >
              {t('about')}
              {pathname?.includes('/about') && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#AE0508] rounded-full"></span>
              )}
            </Link>

            <Link 
              href={`/${locale}/blog`}
              className={`text-sm font-semibold hover:text-[#AE0508] transition-all relative group px-3 py-2 ${
                pathname?.includes('/blog') ? 'text-[#AE0508]' : 'text-white'
              }`}
            >
              {t('blog')}
              {pathname?.includes('/blog') && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#AE0508] rounded-full"></span>
              )}
            </Link>

            <Link 
              href={`/${locale}/contact`}
              className={`text-sm font-semibold hover:text-[#AE0508] transition-all relative group px-3 py-2 ${
                pathname?.includes('/contact') ? 'text-[#AE0508]' : 'text-white'
              }`}
            >
              {t('contact')}
              {pathname?.includes('/contact') && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-[#AE0508] rounded-full"></span>
              )}
            </Link>
          </nav>
        </div>
      </div>

    </header>
  );
}
