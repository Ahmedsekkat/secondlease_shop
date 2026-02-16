import Image from 'next/image';
import { Wrench, Clock, Mail, Phone } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <Image
            src="/logo.jpg"
            alt="Second Lease"
            width={200}
            height={80}
            className="mx-auto"
            priority
          />
        </div>

        {/* Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full">
            <Wrench className="w-12 h-12 text-[#B20C0F]" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Site en maintenance
        </h1>

        {/* Description */}
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Nous effectuons actuellement des travaux de maintenance pour améliorer votre expérience. 
          Notre site sera de retour très bientôt.
        </p>

        {/* Time Info */}
        <div className="inline-flex items-center gap-2 bg-gray-50 px-6 py-3 rounded-full mb-12">
          <Clock className="w-5 h-5 text-[#B20C0F]" />
          <span className="text-sm font-medium text-gray-700">
            Retour estimé : Quelques heures
          </span>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm text-gray-600 mb-4">
            Pour toute urgence, contactez-nous :
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="tel:+212539401655"
              className="inline-flex items-center gap-2 text-[#B20C0F] hover:underline"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+212 539 401 655</span>
            </a>
            <span className="hidden sm:block text-gray-300">|</span>
            <a 
              href="mailto:contact@secondlease.ma"
              className="inline-flex items-center gap-2 text-[#B20C0F] hover:underline"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">contact@secondlease.ma</span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-sm text-gray-500">
          © {new Date().getFullYear()} Second Lease. Tous droits réservés.
        </div>
      </div>
    </div>
  );
}
