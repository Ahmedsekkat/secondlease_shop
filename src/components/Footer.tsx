'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function Footer() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('footer');
  return (
    <footer className="bg-white border-t border-gray-200 py-12 mt-16">
      <div className="max-w-[1600px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info with Logo */}
          <div>
            <img 
              src="/logo.png" 
              alt="Second Lease" 
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="text-gray-600 text-sm leading-relaxed">
              {t('description')}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-bold text-[#02294A] text-lg mb-4">{t('navigation')}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/trucks`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                  {t('vehicles')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/sites`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                  {t('sites')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                  {t('services')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-[#02294A] text-lg mb-4">{t('contactInfo')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-600">
                <Phone className="h-4 w-4 text-[#AE0508] flex-shrink-0 mt-0.5" />
                <span>+212 539 401 655</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <Mail className="h-4 w-4 text-[#AE0508] flex-shrink-0 mt-0.5" />
                <span>contact@secondlease.ma</span>
              </li>
              <li className="flex items-start gap-2 text-gray-600">
                <MapPin className="h-4 w-4 text-[#AE0508] flex-shrink-0 mt-0.5" />
                <span>Lot 86A17 & 86A18 Route Principale Rabat FZ Gzenaya - Tanger - Maroc </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-bold text-[#02294A] text-lg mb-4">{t('followUs')}</h3>
            <p className="text-gray-600 text-sm mb-4">
              Restez connecté avec nous sur les réseaux sociaux
            </p>
            <div className="flex gap-3">
              <a 
                href="https://ma.linkedin.com/company/bonne-route-auto" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-100 hover:bg-[#AE0508] text-[#02294A] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://web.facebook.com/secondlease.official/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-100 hover:bg-[#AE0508] text-[#02294A] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/second.lease/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-100 hover:bg-[#AE0508] text-[#02294A] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.tiktok.com/@secondlease" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-100 hover:bg-[#AE0508] text-[#02294A] hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="TikTok"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
            <div className="text-sm text-gray-600 text-center md:text-left">
              © 2025 Second Lease. {t('copyright')}
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
              <Link href={`/${locale}/privacy`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                Politique de confidentialité
              </Link>
              <Link href={`/${locale}/terms`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                Conditions d'utilisation
              </Link>
              <Link href={`/${locale}/cookies`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                Politique des cookies
              </Link>
              <Link href={`/${locale}/legal`} className="text-gray-600 hover:text-[#AE0508] transition-colors">
                Mentions légales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
