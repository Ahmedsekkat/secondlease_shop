'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

const services = [
  {
    id: 1,
    title: 'Financement Flexible',
    subtitle: 'Des solutions adaptées à votre activité',
    description: 'Des formules de financement étudiées pour accompagner la croissance de votre flotte, avec des conditions claires et un accompagnement personnalisé.',
    cta: 'Contactez-nous',
    image: '/DSC05913.jpg'
  },
  {
    id: 2,
    title: 'Véhicules Sélectionnés & Contrôlés',
    subtitle: 'Un niveau d\'exigence élevé',
    description: 'Chaque véhicule Second Lease est rigoureusement sélectionné et contrôlé selon des standards professionnels pour garantir performance et fiabilité.',
    cta: 'Découvrir',
    image: '/DSC03669.jpg'
  },
  {
    id: 3,
    title: 'Garantie Chaîne Cinématique',
    subtitle: 'Roulez en toute sérénité',
    description: 'Une garantie dédiée sur les éléments clés de la chaîne cinématique, pour sécuriser votre investissement et réduire les imprévus.',
    cta: 'En savoir plus',
    image: '/DSC03798.jpg'
  }
];

export default function ServicesPage() {
  const t = useTranslations('services');
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Services Section */}
      <div className="w-full px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          
          {/* Section Title */}
          <div className="mb-8">
            <h1 className="text-2xl font-medium text-gray-900">
              <span className="text-[#B20C0F] text-3xl mr-2">›</span> {t('title')}
            </h1>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div 
                key={service.id}
                className="relative rounded-[32px] overflow-hidden group cursor-pointer h-[320px]"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover rounded-[32px]"
                  />
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-[32px]" />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-medium text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-base text-white/80 font-medium mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-white/90 mb-4">
                    {service.description}
                  </p>
                  
                  {/* CTA Button */}
                  <button className="w-fit px-6 py-2.5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full hover:bg-white/30 transition-colors border border-white/30">
                    {service.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Advantages Section */}
      <div className="w-full bg-white px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          
          {/* Section Title */}
          <div className="mb-8">
            <h2 className="text-2xl font-medium text-gray-900">
              <span className="text-[#B20C0F] text-3xl mr-2">›</span> {t('advantages')}
            </h2>
          </div>

          {/* Advantages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1 - Réduction du coût */}
            <div className="bg-[#B20C0F] rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-medium mb-4">
                Réduction du coût d'acquisition
              </h3>
              <p className="text-sm leading-relaxed">
                Optez pour des camions DAF Deuxième main: Second Lease soigneusement révisés et remis à niveau, offrant une fiabilité exceptionnelle à un coût maîtrisé. Profitez d'un véhicule performant sans alourdir votre budget
              </p>
            </div>

            {/* Card 2 - Réseau SAV */}
            <div className="rounded-3xl p-8">
              <h3 className="text-2xl font-medium text-[#B20C0F] mb-4">
                Un réseau SAV à votre service 24/7
              </h3>
              <p className="text-sm text-gray-700 mb-6 leading-relaxed">
                Nos plateformes de service après-vente (SAV) à Tanger, Kenitra, et bientôt à Nador, Casablanca et Agadir vous assurent une assistance de proximité
              </p>
              <button className="flex items-center gap-3 px-6 py-3 bg-[#B20C0F] text-white text-sm font-medium rounded-full hover:bg-[#8B0000] transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>
                </svg>
                +212 (0) 6 66 06 33 34
              </button>
            </div>

            {/* Card 3 - Garantie */}
            <div className="rounded-3xl p-8">
              <h3 className="text-2xl font-medium text-[#B20C0F] mb-4">
                6 mois de garantie sur la chaîne cinématique
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Chaque camion est soumis à une inspection rigoureuse et bénéficie d'une garantie de qualité pour assurer une longévité maximale et des performances optimales sur la route
              </p>
            </div>

            {/* Card 4 - Solutions de financement */}
            <div className="bg-[#B20C0F] rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-medium mb-4">
                Solutions de financement
              </h3>
              <p className="text-sm mb-6 leading-relaxed">
                Nous vous accompagnons dans le financement de votre camion en vous orientant vers les solutions les plus adaptées:
              </p>
              <ul className="space-y-2 text-sm">
                <li>• Crédit-leasing</li>
                <li>• Crédit-Classique</li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* CTA Section - View All Vehicles */}
      <div className="relative w-full h-[400px] md:h-[500px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-truck-bg.jpg"
            alt="Second Lease Trucks"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-4">
            Voir tous les modèles de véhicules Second Lease
          </h2>
          <p className="text-base md:text-lg text-white/90 max-w-3xl mb-8">
            Rapide vue d'ensemble de tous les modèles de véhicules Second lease, dont de nombreux modèles de notre gamme de véhicules occasion.
          </p>
          <button className="px-8 py-3 bg-white text-gray-900 font-medium rounded-full hover:bg-gray-100 transition-colors">
            Voir tous les modèles
          </button>
        </div>
      </div>

      {/* Assistance Section */}
      <div className="w-full bg-white px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 mb-6">
                {t('needAssistance')}
              </h2>
              <p className="text-base text-gray-700 mb-8 leading-relaxed">
                {t('assistanceText')}
              </p>
              <button className="px-8 py-3 border-2 border-[#B20C0F] text-[#B20C0F] font-medium rounded-lg hover:bg-[#B20C0F] hover:text-white transition-colors">
                {t('contactUs')}
              </button>
            </div>

            {/* Right Side - Image */}
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="/serivce image.jpg"
                alt="Customer Support"
                fill
                className="object-cover"
              />
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
