'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { locales, localeNames, type Locale, getLocaleFromPathname, removeLocaleFromPathname } from '@/i18n';
import { ChevronDown, Check } from 'lucide-react';

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = getLocaleFromPathname(pathname);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const switchLanguage = (locale: Locale) => {
    const pathWithoutLocale = removeLocaleFromPathname(pathname);
    const newPath = `/${locale}${pathWithoutLocale}`;
    router.push(newPath);
    setIsOpen(false);
  };

  const getFlag = (locale: Locale) => {
    const flags = {
      fr: '🇫🇷',
      en: '🇬🇧',
      es: '🇪🇸',
    };
    return flags[locale];
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Language Button - With light red border */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-2 border border-[#E8B4B6] hover:border-[#B20C0F] transition-colors rounded-lg bg-white min-w-[140px]"
        aria-label="Select language"
      >
        <span className="text-lg">{getFlag(currentLocale)}</span>
        <span className="text-gray-900 font-medium text-sm flex-1">{localeNames[currentLocale]}</span>
        <ChevronDown className={`h-4 w-4 text-gray-900 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full mt-1 min-w-[140px] bg-white rounded-lg shadow-lg border border-[#E8B4B6] overflow-hidden z-50">
          {locales.map((locale) => (
            <button
              key={locale}
              onClick={() => switchLanguage(locale)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 transition-colors ${
                currentLocale === locale
                  ? 'bg-[#B20C0F] text-white'
                  : 'hover:bg-gray-50 text-gray-900'
              }`}
            >
              <span className="text-lg">{getFlag(locale)}</span>
              <span className="font-medium flex-1 text-left text-sm">
                {localeNames[locale]}
              </span>
              {currentLocale === locale && (
                <Check className="h-4 w-4" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
