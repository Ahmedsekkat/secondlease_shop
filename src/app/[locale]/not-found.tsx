import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white px-4 py-16">
      <div className="max-w-4xl mx-auto">
        {/* 404 Number */}
        <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-medium text-gray-900 mb-4">
          Page introuvable
        </h2>

        {/* Description */}
        <p className="text-base text-gray-700 mb-8 max-w-2xl">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée. Veuillez vérifier l'URL ou retourner à la page d'accueil.
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <Link 
            href="/fr"
            className="inline-flex items-center gap-2 text-[#B20C0F] hover:underline"
          >
            <Home className="w-4 h-4" />
            <span className="text-base">Retour à l'accueil</span>
          </Link>
          <Link 
            href="/fr/trucks"
            className="inline-flex items-center gap-2 text-[#B20C0F] hover:underline"
          >
            <Search className="w-4 h-4" />
            <span className="text-base">Voir nos camions</span>
          </Link>
        </div>

        {/* Quick Links */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-700 mb-4">Liens utiles :</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/fr/trucks" className="text-base text-[#B20C0F] hover:underline">
              Nos véhicules
            </Link>
            <Link href="/fr/sites" className="text-base text-[#B20C0F] hover:underline">
              Nos sites
            </Link>
            <Link href="/fr/services" className="text-base text-[#B20C0F] hover:underline">
              Services
            </Link>
            <Link href="/fr/contact" className="text-base text-[#B20C0F] hover:underline">
              Contact
            </Link>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-700 mb-2">
            Besoin d'aide ? Contactez-nous :
          </p>
          <a 
            href="tel:+212539401655"
            className="text-base text-[#B20C0F] hover:underline"
          >
            +212 539 401 655
          </a>
        </div>

        {/* Footer */}
        <div className="mt-12 text-sm text-gray-500">
          © {new Date().getFullYear()} Second Lease. Tous droits réservés.
        </div>
      </div>
    </div>
  );
}
