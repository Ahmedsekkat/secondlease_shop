'use client';

import { useParams } from 'next/navigation';
import { Target, Users, Award, TrendingUp, CheckCircle, Shield, Heart, Zap } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

export default function AboutModern() {
  const params = useParams();
  const locale = params.locale as string;

  const getTranslations = () => {
    const translations = {
      fr: {
        story: {
          badge: 'NOTRE HISTOIRE',
          title: 'Plus de 10 Ans d\'Excellence',
          subtitle: 'Au Service du Transport',
          description: 'Depuis 2013, Second Lease s\'est imposé comme le leader du camion d\'occasion premium au Maroc. Notre passion pour l\'excellence et notre engagement envers nos clients nous ont permis de devenir la référence incontournable du secteur.',
          stats: [
            { number: '10+', label: 'Années d\'Expérience' },
            { number: '500+', label: 'Camions en Stock' },
            { number: '2000+', label: 'Clients Satisfaits' },
            { number: '3', label: 'Agences au Maroc' }
          ]
        },
        mission: {
          badge: 'NOTRE MISSION',
          title: 'Votre Succès, Notre Priorité',
          items: [
            {
              icon: 'target',
              title: 'Excellence',
              description: 'Offrir des camions d\'occasion de qualité premium avec un service irréprochable'
            },
            {
              icon: 'users',
              title: 'Proximité',
              description: 'Être à l\'écoute de nos clients et comprendre leurs besoins spécifiques'
            },
            {
              icon: 'shield',
              title: 'Confiance',
              description: 'Garantir la transparence et la fiabilité dans chaque transaction'
            },
            {
              icon: 'trending',
              title: 'Innovation',
              description: 'Adopter les meilleures pratiques et technologies du secteur'
            }
          ]
        },
        values: {
          badge: 'NOS VALEURS',
          title: 'Ce Qui Nous Définit',
          values: [
            {
              icon: 'check',
              title: 'Qualité',
              description: 'Chaque camion est rigoureusement inspecté et certifié'
            },
            {
              icon: 'heart',
              title: 'Passion',
              description: 'Une équipe passionnée par le transport et l\'automobile'
            },
            {
              icon: 'shield',
              title: 'Intégrité',
              description: 'Transparence totale et honnêteté dans nos relations'
            },
            {
              icon: 'zap',
              title: 'Réactivité',
              description: 'Service rapide et efficace pour vos besoins urgents'
            }
          ]
        },
        locations: {
          badge: 'NOS AGENCES',
          title: 'Présents Partout au Maroc',
          description: 'Retrouvez-nous dans nos 3 agences principales',
          agencies: [
            {
              city: 'Tanger',
              address: 'Zone Industrielle, Route de Tétouan',
              phone: '+212 539 123 456'
            },
            {
              city: 'Kénitra',
              address: 'Zone Industrielle, Avenue Hassan II',
              phone: '+212 537 123 456'
            },
            {
              city: 'Nador',
              address: 'Zone Industrielle, Boulevard Mohammed V',
              phone: '+212 536 123 456'
            }
          ]
        }
      },
      en: {
        story: {
          badge: 'OUR STORY',
          title: 'Over 10 Years of Excellence',
          subtitle: 'In Transport Service',
          description: 'Since 2013, Second Lease has established itself as the leader in premium used trucks in Morocco. Our passion for excellence and commitment to our customers have made us the essential reference in the sector.',
          stats: [
            { number: '10+', label: 'Years of Experience' },
            { number: '500+', label: 'Trucks in Stock' },
            { number: '2000+', label: 'Satisfied Customers' },
            { number: '3', label: 'Agencies in Morocco' }
          ]
        },
        mission: {
          badge: 'OUR MISSION',
          title: 'Your Success, Our Priority',
          items: [
            {
              icon: 'target',
              title: 'Excellence',
              description: 'Offer premium quality used trucks with impeccable service'
            },
            {
              icon: 'users',
              title: 'Proximity',
              description: 'Listen to our customers and understand their specific needs'
            },
            {
              icon: 'shield',
              title: 'Trust',
              description: 'Guarantee transparency and reliability in every transaction'
            },
            {
              icon: 'trending',
              title: 'Innovation',
              description: 'Adopt the best practices and technologies in the sector'
            }
          ]
        },
        values: {
          badge: 'OUR VALUES',
          title: 'What Defines Us',
          values: [
            {
              icon: 'check',
              title: 'Quality',
              description: 'Every truck is rigorously inspected and certified'
            },
            {
              icon: 'heart',
              title: 'Passion',
              description: 'A team passionate about transport and automobiles'
            },
            {
              icon: 'shield',
              title: 'Integrity',
              description: 'Total transparency and honesty in our relationships'
            },
            {
              icon: 'zap',
              title: 'Reactivity',
              description: 'Fast and efficient service for your urgent needs'
            }
          ]
        },
        locations: {
          badge: 'OUR AGENCIES',
          title: 'Present Throughout Morocco',
          description: 'Find us in our 3 main agencies',
          agencies: [
            {
              city: 'Tangier',
              address: 'Industrial Zone, Tetouan Road',
              phone: '+212 539 123 456'
            },
            {
              city: 'Kenitra',
              address: 'Industrial Zone, Hassan II Avenue',
              phone: '+212 537 123 456'
            },
            {
              city: 'Nador',
              address: 'Industrial Zone, Mohammed V Boulevard',
              phone: '+212 536 123 456'
            }
          ]
        }
      },
      es: {
        story: {
          badge: 'NUESTRA HISTORIA',
          title: 'Más de 10 Años de Excelencia',
          subtitle: 'Al Servicio del Transporte',
          description: 'Desde 2013, Second Lease se ha establecido como líder en camiones usados premium en Marruecos. Nuestra pasión por la excelencia y compromiso con nuestros clientes nos han convertido en la referencia esencial del sector.',
          stats: [
            { number: '10+', label: 'Años de Experiencia' },
            { number: '500+', label: 'Camiones en Stock' },
            { number: '2000+', label: 'Clientes Satisfechos' },
            { number: '3', label: 'Agencias en Marruecos' }
          ]
        },
        mission: {
          badge: 'NUESTRA MISIÓN',
          title: 'Su Éxito, Nuestra Prioridad',
          items: [
            {
              icon: 'target',
              title: 'Excelencia',
              description: 'Ofrecer camiones usados de calidad premium con servicio impecable'
            },
            {
              icon: 'users',
              title: 'Proximidad',
              description: 'Escuchar a nuestros clientes y comprender sus necesidades específicas'
            },
            {
              icon: 'shield',
              title: 'Confianza',
              description: 'Garantizar transparencia y fiabilidad en cada transacción'
            },
            {
              icon: 'trending',
              title: 'Innovación',
              description: 'Adoptar las mejores prácticas y tecnologías del sector'
            }
          ]
        },
        values: {
          badge: 'NUESTROS VALORES',
          title: 'Lo Que Nos Define',
          values: [
            {
              icon: 'check',
              title: 'Calidad',
              description: 'Cada camión es rigurosamente inspeccionado y certificado'
            },
            {
              icon: 'heart',
              title: 'Pasión',
              description: 'Un equipo apasionado por el transporte y el automóvil'
            },
            {
              icon: 'shield',
              title: 'Integridad',
              description: 'Transparencia total y honestidad en nuestras relaciones'
            },
            {
              icon: 'zap',
              title: 'Reactividad',
              description: 'Servicio rápido y eficiente para sus necesidades urgentes'
            }
          ]
        },
        locations: {
          badge: 'NUESTRAS AGENCIAS',
          title: 'Presentes en Todo Marruecos',
          description: 'Encuéntrenos en nuestras 3 agencias principales',
          agencies: [
            {
              city: 'Tánger',
              address: 'Zona Industrial, Carretera de Tetuán',
              phone: '+212 539 123 456'
            },
            {
              city: 'Kenitra',
              address: 'Zona Industrial, Avenida Hassan II',
              phone: '+212 537 123 456'
            },
            {
              city: 'Nador',
              address: 'Zona Industrial, Boulevard Mohammed V',
              phone: '+212 536 123 456'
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
      target: Target,
      users: Users,
      shield: Shield,
      trending: TrendingUp,
      check: CheckCircle,
      heart: Heart,
      zap: Zap,
      award: Award
    };
    return icons[iconName as keyof typeof icons] || Target;
  };

  return (
    <>
      {/* Story Section with Stats */}
      <AnimatedSection direction="up">
        <section className="py-16 sm:py-20 lg:py-24 bg-white">
          <div className="w-full px-4 sm:px-8 lg:px-16">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
                {t.story.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                {t.story.title}
                <br />
                <span className="text-[#AE0508]">{t.story.subtitle}</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {t.story.description}
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {t.story.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#AE0508] to-[#8B0000] rounded-xl p-6 text-center text-white"
                >
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm sm:text-base text-white/90">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Mission Section */}
      <AnimatedSection direction="left">
        <section className="py-16 sm:py-20 lg:py-24 bg-gray-50">
          <div className="w-full px-4 sm:px-8 lg:px-16">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
                {t.mission.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {t.mission.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.mission.items.map((item, index) => {
                const Icon = getIcon(item.icon);
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="w-14 h-14 bg-[#AE0508]/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-7 w-7 text-[#AE0508]" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection direction="right">
        <section className="py-16 sm:py-20 lg:py-24 bg-white">
          <div className="w-full px-4 sm:px-8 lg:px-16">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-[#AE0508]/10 text-[#AE0508] rounded-full inline-block mb-4">
                {t.values.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {t.values.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.values.values.map((value, index) => {
                const Icon = getIcon(value.icon);
                return (
                  <div
                    key={index}
                    className="text-center"
                  >
                    <div className="w-20 h-20 bg-[#AE0508]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-10 w-10 text-[#AE0508]" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Locations Section */}
      <AnimatedSection direction="up">
        <section className="py-16 sm:py-20 lg:py-24 bg-gray-900 text-white">
          <div className="w-full px-4 sm:px-8 lg:px-16">
            <div className="text-center mb-12">
              <span className="text-xs font-bold tracking-wider px-4 py-2 bg-white/10 text-white rounded-full inline-block mb-4">
                {t.locations.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
                {t.locations.title}
              </h2>
              <p className="text-lg text-gray-300">
                {t.locations.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {t.locations.agencies.map((agency, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur rounded-xl p-6 hover:bg-white/20 transition-colors"
                >
                  <h3 className="text-2xl font-bold text-[#AE0508] mb-3">
                    {agency.city}
                  </h3>
                  <p className="text-gray-300 mb-2">
                    {agency.address}
                  </p>
                  <p className="text-white font-medium">
                    {agency.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
