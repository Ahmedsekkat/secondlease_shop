'use client';

import { useParams } from 'next/navigation';
import { Truck, Shield, CreditCard, Wrench, MapPin, Phone, CheckCircle, Clock, Award, FileText } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function ServicesModern() {
  const params = useParams();
  const locale = params.locale as string;

  const getTranslations = () => {
    const translations = {
      fr: {
        badge: 'NOS SERVICES',
        title: 'Des Services Complets',
        subtitle: 'Pour Votre Tranquillité d\'Esprit',
        description: 'Nous vous accompagnons à chaque étape de votre achat',
        services: [
          {
            icon: 'truck',
            title: 'Large Sélection',
            description: 'Plus de 500 camions d\'occasion premium en stock',
            features: ['Toutes marques', 'Tous modèles', 'Stock permanent']
          },
          {
            icon: 'shield',
            title: 'Garantie Incluse',
            description: 'Garantie jusqu\'à 1 an sur tous nos véhicules',
            features: ['Garantie moteur', 'Garantie transmission', 'Assistance 24/7']
          },
          {
            icon: 'credit-card',
            title: 'Financement Flexible',
            description: 'Solutions de financement adaptées à vos besoins',
            features: ['Leasing', 'Crédit', 'Location longue durée']
          },
          {
            icon: 'wrench',
            title: 'Inspection Complète',
            description: 'Chaque camion est inspecté par nos experts',
            features: ['120 points de contrôle', 'Rapport détaillé', 'Certification']
          },
          {
            icon: 'map',
            title: 'Livraison Nationale',
            description: 'Livraison dans tout le Maroc',
            features: ['Tanger', 'Kénitra', 'Nador', 'Tout le Maroc']
          },
          {
            icon: 'phone',
            title: 'Support Dédié',
            description: 'Une équipe à votre écoute 7j/7',
            features: ['Conseils experts', 'Réponse rapide', 'Suivi personnalisé']
          }
        ],
        whyUs: {
          badge: 'POURQUOI NOUS CHOISIR',
          title: 'Votre Partenaire de Confiance',
          reasons: [
            {
              icon: 'award',
              title: '+10 Ans d\'Expérience',
              description: 'Leader du camion d\'occasion au Maroc'
            },
            {
              icon: 'check',
              title: 'Qualité Garantie',
              description: 'Véhicules inspectés et certifiés'
            },
            {
              icon: 'clock',
              title: 'Service Rapide',
              description: 'Livraison sous 48h partout au Maroc'
            },
            {
              icon: 'file',
              title: 'Transparence Totale',
              description: 'Historique complet de chaque véhicule'
            }
          ]
        }
      },
      en: {
        badge: 'OUR SERVICES',
        title: 'Complete Services',
        subtitle: 'For Your Peace of Mind',
        description: 'We support you at every step of your purchase',
        services: [
          {
            icon: 'truck',
            title: 'Large Selection',
            description: 'Over 500 premium used trucks in stock',
            features: ['All brands', 'All models', 'Permanent stock']
          },
          {
            icon: 'shield',
            title: 'Warranty Included',
            description: 'Up to 1 year warranty on all vehicles',
            features: ['Engine warranty', 'Transmission warranty', '24/7 assistance']
          },
          {
            icon: 'credit-card',
            title: 'Flexible Financing',
            description: 'Financing solutions adapted to your needs',
            features: ['Leasing', 'Credit', 'Long-term rental']
          },
          {
            icon: 'wrench',
            title: 'Complete Inspection',
            description: 'Each truck is inspected by our experts',
            features: ['120-point check', 'Detailed report', 'Certification']
          },
          {
            icon: 'map',
            title: 'National Delivery',
            description: 'Delivery throughout Morocco',
            features: ['Tangier', 'Kenitra', 'Nador', 'All Morocco']
          },
          {
            icon: 'phone',
            title: 'Dedicated Support',
            description: 'A team at your service 7/7',
            features: ['Expert advice', 'Quick response', 'Personalized follow-up']
          }
        ],
        whyUs: {
          badge: 'WHY CHOOSE US',
          title: 'Your Trusted Partner',
          reasons: [
            {
              icon: 'award',
              title: '+10 Years Experience',
              description: 'Leader in used trucks in Morocco'
            },
            {
              icon: 'check',
              title: 'Guaranteed Quality',
              description: 'Inspected and certified vehicles'
            },
            {
              icon: 'clock',
              title: 'Fast Service',
              description: 'Delivery within 48h throughout Morocco'
            },
            {
              icon: 'file',
              title: 'Total Transparency',
              description: 'Complete history of each vehicle'
            }
          ]
        }
      },
      es: {
        badge: 'NUESTROS SERVICIOS',
        title: 'Servicios Completos',
        subtitle: 'Para Su Tranquilidad',
        description: 'Le acompañamos en cada paso de su compra',
        services: [
          {
            icon: 'truck',
            title: 'Amplia Selección',
            description: 'Más de 500 camiones usados premium en stock',
            features: ['Todas las marcas', 'Todos los modelos', 'Stock permanente']
          },
          {
            icon: 'shield',
            title: 'Garantía Incluida',
            description: 'Garantía de hasta 1 año en todos los vehículos',
            features: ['Garantía motor', 'Garantía transmisión', 'Asistencia 24/7']
          },
          {
            icon: 'credit-card',
            title: 'Financiación Flexible',
            description: 'Soluciones de financiación adaptadas',
            features: ['Leasing', 'Crédito', 'Alquiler largo plazo']
          },
          {
            icon: 'wrench',
            title: 'Inspección Completa',
            description: 'Cada camión es inspeccionado por expertos',
            features: ['120 puntos de control', 'Informe detallado', 'Certificación']
          },
          {
            icon: 'map',
            title: 'Entrega Nacional',
            description: 'Entrega en todo Marruecos',
            features: ['Tánger', 'Kenitra', 'Nador', 'Todo Marruecos']
          },
          {
            icon: 'phone',
            title: 'Soporte Dedicado',
            description: 'Un equipo a su servicio 7/7',
            features: ['Asesoramiento experto', 'Respuesta rápida', 'Seguimiento personalizado']
          }
        ],
        whyUs: {
          badge: 'POR QUÉ ELEGIRNOS',
          title: 'Su Socio de Confianza',
          reasons: [
            {
              icon: 'award',
              title: '+10 Años de Experiencia',
              description: 'Líder en camiones usados en Marruecos'
            },
            {
              icon: 'check',
              title: 'Calidad Garantizada',
              description: 'Vehículos inspeccionados y certificados'
            },
            {
              icon: 'clock',
              title: 'Servicio Rápido',
              description: 'Entrega en 48h en todo Marruecos'
            },
            {
              icon: 'file',
              title: 'Transparencia Total',
              description: 'Historial completo de cada vehículo'
            }
          ]
        }
      }
    };
    return translations[locale as keyof typeof translations] || translations.fr;
  };

  const t = getTranslations();

  const getIcon = (iconName: string) => {
    const icons = {
      truck: Truck,
      shield: Shield,
      'credit-card': CreditCard,
      wrench: Wrench,
      map: MapPin,
      phone: Phone,
      award: Award,
      check: CheckCircle,
      clock: Clock,
      file: FileText
    };
    return icons[iconName as keyof typeof icons] || Truck;
  };

  return (
    <>
      {/* Services Grid Section */}
      <AnimatedSection direction="up">
        <section className="py-16 sm:py-20 lg:py-24 bg-white">
          <div className="w-full px-4 sm:px-8 lg:px-16">
            {/* Header */}
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
                {t.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                {t.title}
                <br />
                <span className="text-[#AE0508]">{t.subtitle}</span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                {t.description}
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {t.services.map((service, index) => {
                const Icon = getIcon(service.icon);
                return (
                  <div
                    key={index}
                    className="group bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-[#AE0508] hover:shadow-xl transition-all duration-300"
                  >
                    {/* Icon */}
                    <div className="w-14 h-14 bg-[#AE0508]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#AE0508] transition-colors">
                      <Icon className="h-7 w-7 text-[#AE0508] group-hover:text-white transition-colors" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-4">
                      {service.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle className="h-4 w-4 text-[#AE0508] flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why Choose Us Section */}
      <AnimatedSection direction="left">
        <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
          <div className="w-full px-4 sm:px-8 lg:px-16">
            {/* Header */}
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
                {t.whyUs.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {t.whyUs.title}
              </h2>
            </div>

            {/* Reasons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.whyUs.reasons.map((reason, index) => {
                const Icon = getIcon(reason.icon);
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                  >
                    <div className="w-16 h-16 bg-[#AE0508]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-[#AE0508]" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {reason.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
