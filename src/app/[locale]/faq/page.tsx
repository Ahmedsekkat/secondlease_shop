'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FAQSchema } from '@/components/StructuredData';
import { HelpCircle, ChevronDown, ChevronUp, Search, Truck, CreditCard, Shield, FileText, Phone } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const faqs: FAQItem[] = [
    // Second Lease Brand
    {
      category: 'general',
      question: 'Qu\'est-ce que Second Lease Maroc ?',
      answer: 'Second Lease Maroc est la plateforme leader de vente de camions Euro 6 au Maroc. Nous proposons des tracteurs routiers 4x2, des camions pour transport national et international, avec garantie complète et solutions de crédit camion adaptées.'
    },
    {
      category: 'general',
      question: 'Quelle est la relation entre Second Lease et Bonne Route Auto ?',
      answer: 'Second Lease est la plateforme digitale de Bonne Route Auto, spécialisée dans la vente de camions Euro 6 avec garantie. Nous combinons l\'expertise de Bonne Route Auto avec une plateforme moderne pour faciliter l\'achat de tracteurs routiers au Maroc.'
    },
    
    // Credit & Leasing
    {
      category: 'financement',
      question: 'Comment obtenir un crédit camion au Maroc avec Second Lease ?',
      answer: 'Second Lease propose des solutions de crédit camion Maroc adaptées à votre profil. Nous travaillons avec plusieurs partenaires financiers pour vous offrir un crédit poids lourd avec des taux compétitifs. Demandez une simulation crédit camion gratuite sur notre plateforme.'
    },
    {
      category: 'financement',
      question: 'Proposez-vous du leasing camion au Maroc ?',
      answer: 'Oui, nous proposons du leasing camion Maroc et leasing poids lourd avec des durées flexibles. Notre leasing Euro 6 permet de financer votre tracteur routier 4x2 avec des mensualités adaptées à votre activité de transport.'
    },
    {
      category: 'financement',
      question: 'Quel est le financement camion disponible chez Second Lease ?',
      answer: 'Nous offrons plusieurs options de financement camion Maroc : crédit classique, leasing longue durée, et paiement camion transport échelonné. Chaque solution de financement est personnalisée selon votre projet de transport routier.'
    },
    {
      category: 'financement',
      question: 'Comment faire une simulation crédit camion ?',
      answer: 'Contactez Second Lease pour une simulation crédit camion gratuite. Nous calculons vos mensualités de crédit poids lourd Maroc en fonction du prix du tracteur, de votre apport et de la durée souhaitée. Réponse en 24h.'
    },
    
    // Garantie
    {
      category: 'garantie',
      question: 'Quelle garantie camion Maroc propose Second Lease ?',
      answer: 'Tous nos camions Euro 6 incluent une garantie camion fiable de 6 mois ou 20,000 km. Notre garantie tracteur routier couvre le moteur, la transmission et les composants majeurs. Extension de garantie poids lourd disponible jusqu\'à 24 mois.'
    },
    {
      category: 'garantie',
      question: 'La garantie Euro 6 couvre-t-elle tous les camions ?',
      answer: 'Oui, notre garantie Euro 6 s\'applique à tous les tracteurs routiers 4x2 et camions de notre plateforme. La garantie camion fiable Second Lease inclut le service garantie poids lourd dans nos ateliers partenaires au Maroc.'
    },
    {
      category: 'garantie',
      question: 'Où faire réparer mon camion sous garantie ?',
      answer: 'Notre service garantie poids lourd est disponible dans nos ateliers à Tanger, Kenitra, Nador et Casablanca. Nous proposons un service multimarque camion avec diagnostic poids lourd Maroc et pièces TRP Parts certifiées.'
    },
    
    // Technical & Performance
    {
      category: 'achat',
      question: 'Qu\'est-ce qu\'un tracteur 4x2 et pourquoi le choisir ?',
      answer: 'Un tracteur 4x2 Maroc est un camion avec 2 essieux dont un moteur. Idéal pour le transport national Maroc et le transport international, le 4x2 Euro 6 offre une consommation optimale et une fiabilité pour la route longue distance.'
    },
    {
      category: 'achat',
      question: 'Quelle est la consommation d\'un camion Euro 6 ?',
      answer: 'La consommation Euro 6 varie selon le modèle. Un tracteur routier 4x2 Euro 6 consomme en moyenne 25-28L/100km sur route nationale. Le moteur MX-13 Maroc offre un excellent rapport puissance/consommation pour le transport longue distance.'
    },
    {
      category: 'achat',
      question: 'Quelle puissance pour un camion de transport international ?',
      answer: 'Pour le transport international Maroc-Europe, nous recommandons un tracteur Euro 6 de 450-500 CV. Cette puissance garantit des performances optimales sur autoroute et en montagne, avec un freinage camion et une suspension poids lourd adaptés.'
    },
    {
      category: 'achat',
      question: 'Vendez-vous des camions 40 tonnes Maroc ?',
      answer: 'Oui, Second Lease propose des tracteurs routiers pour camion 40 tonnes Maroc, parfaits pour le transport avec plateau + remorque. Ces camions Euro 6 sont équipés pour le transport national et international avec une charge maximale autorisée.'
    },
    
    // Transport & Routes
    {
      category: 'achat',
      question: 'Quel camion pour le transport national Maroc ?',
      answer: 'Pour le transport national Maroc, nous recommandons un tracteur 4x2 Euro 6 fiable et économique. Idéal pour les trajets Casablanca-Tanger, Kenitra-Agadir, avec une consommation optimisée et une garantie complète.'
    },
    {
      category: 'achat',
      question: 'Quel camion pour le transport international Maroc-Europe ?',
      answer: 'Pour le TIR Maroc-Europe, choisissez un tracteur Euro 6 4x2 long haul avec cabine confort. Nos camions TIR Euro 6 sont homologués pour le transport international et équipés pour les longues distances Maroc-Europe.'
    },
    {
      category: 'achat',
      question: 'Proposez-vous des camions pour l\'Afrique ?',
      answer: 'Oui, Second Lease propose des camions pour transport Afrique, spécialement adaptés aux routes africaines. Nos tracteurs Euro 6 sont parfaits pour le corridor Maroc-Guinée, le transport Sénégal-Mali, et toutes les routes chaudes d\'Afrique.'
    },
    {
      category: 'achat',
      question: 'Quel camion pour le corridor Afrique ?',
      answer: 'Pour le truck Africa corridor, nous recommandons des tracteurs Euro 6 renforcés avec suspension adaptée aux routes africaines. Parfaits pour le transport Maroc-Afrique avec garantie et performance sur route chaude.'
    },
    
    // Geographic - Cities
    {
      category: 'livraison',
      question: 'Vendez-vous des camions à Tanger ?',
      answer: 'Oui, Second Lease livre des camions Euro 6 à Tanger. Nous proposons des tracteurs 4x2 pour le port Tanger Med et le transport international. Livraison rapide avec garantie et financement disponible à Tanger.'
    },
    {
      category: 'livraison',
      question: 'Avez-vous des camions disponibles à Kenitra ?',
      answer: 'Oui, nous livrons des camions Euro 6 à Kenitra avec garantie complète. Tracteurs routiers 4x2 parfaits pour le transport national et l\'Atlantic Free Zone. Crédit camion et leasing disponibles à Kenitra.'
    },
    {
      category: 'livraison',
      question: 'Proposez-vous des camions à Nador ?',
      answer: 'Oui, Second Lease livre à Nador et la zone portuaire Nador West Med. Nos tracteurs Euro 6 sont idéaux pour le transport international via le port. Garantie et financement disponibles à Nador.'
    },
    {
      category: 'livraison',
      question: 'Livrez-vous des camions à Agadir ?',
      answer: 'Oui, nous livrons des camions Euro 6 à Agadir pour le transport de marchandises. Tracteurs routiers 4x2 avec garantie, parfaits pour le transport national Sud-Nord. Crédit et leasing disponibles à Agadir.'
    },
    {
      category: 'livraison',
      question: 'Vendez-vous des camions à Casablanca ?',
      answer: 'Oui, notre showroom principal est à Casablanca. Nous proposons des tracteurs Euro 6 4x2 avec garantie pour le transport national et international. Visitez notre plateforme Second Lease à Casablanca pour voir nos camions.'
    },
    {
      category: 'livraison',
      question: 'Proposez-vous des camions à Dakhla ?',
      answer: 'Oui, Second Lease livre des camions Euro 6 à Dakhla. Tracteurs routiers adaptés aux longues distances et au transport vers le sud. Garantie complète et financement disponibles pour Dakhla.'
    },
    
    // Fleet & B2B
    {
      category: 'achat',
      question: 'Proposez-vous des solutions pour renouvellement flotte camion ?',
      answer: 'Oui, Second Lease accompagne les entreprises dans le renouvellement flotte camion avec des offres spéciales pour l\'achat multiple. Nous proposons des solutions de crédit poids lourd et leasing pour agrandir flotte transport.'
    },
    {
      category: 'achat',
      question: 'Comment optimiser ma flotte poids lourd ?',
      answer: 'Second Lease vous aide dans l\'optimisation flotte poids lourd en proposant des tracteurs Euro 6 économiques et fiables. Notre plateforme B2B transport Maroc offre des solutions pour la gestion flotte avec garantie étendue.'
    },
    {
      category: 'achat',
      question: 'Êtes-vous un partenaire transport B2B ?',
      answer: 'Oui, Second Lease est votre partenaire transport B2B au Maroc. Nous proposons des solutions B2B transport Maroc pour les entreprises : crédit flotte, garantie multimarque, et plateforme B2B camion pour gérer vos achats.'
    },
    
    // Entrepreneurs & Drivers
    {
      category: 'achat',
      question: 'Quel camion pour commencer dans le transport ?',
      answer: 'Pour commencer transport, nous recommandons un tracteur 4x2 Euro 6 fiable avec garantie. Idéal pour créer entreprise transport avec un camion fiable Maroc et des solutions de crédit adaptées aux jeunes transporteurs.'
    },
    {
      category: 'achat',
      question: 'Quel camion pour créer une entreprise de transport ?',
      answer: 'Pour créer entreprise transport, choisissez un tracteur Euro 6 avec garantie et faible consommation. Second Lease propose des camions pour jeunes transporteurs avec crédit poids lourd et accompagnement complet.'
    },
    {
      category: 'achat',
      question: 'Quel est le meilleur camion pour route longue distance ?',
      answer: 'Pour route longue distance, nous recommandons un tracteur 4x2 Euro 6 avec cabine confort et consommation optimisée. Parfait pour Casablanca-Tanger ou transport international avec garantie complète.'
    },
    
    // Service & Maintenance
    {
      category: 'garantie',
      question: 'Proposez-vous un service multimarque ?',
      answer: 'Oui, Second Lease propose un service multimarque camion dans nos ateliers. Nous assurons l\'entretien camion Euro 6, le diagnostic poids lourd Maroc, et les réparations avec pièces TRP Parts certifiées pour toutes marques.'
    },
    {
      category: 'garantie',
      question: 'Où trouver des pièces TRP Parts au Maroc ?',
      answer: 'Second Lease propose des pièces camion multimarque TRP Parts Maroc dans nos ateliers. Pièces d\'origine pour tracteurs Euro 6, avec garantie et installation par nos techniciens certifiés.'
    },
    {
      category: 'garantie',
      question: 'Proposez-vous l\'entretien pour camions Euro 6 ?',
      answer: 'Oui, nos ateliers assurent l\'entretien camion Euro 6 complet : vidange, freinage, suspension, diagnostic électronique. Service disponible à Tanger, Kenitra, Nador, Casablanca avec garantie pièces et main d\'œuvre.'
    },
    
    // General
    {
      category: 'achat',
      question: 'Comment acheter un camion chez Second Lease ?',
      answer: 'Pour acheter sur notre plateforme Second Lease, parcourez notre catalogue de tracteurs Euro 6, sélectionnez votre camion 4x2, et demandez un crédit camion ou leasing. Notre équipe vous guide pour l\'inspection, le financement et la livraison avec garantie.'
    },
    {
      category: 'achat',
      question: 'Puis-je essayer le camion avant l\'achat ?',
      answer: 'Oui, absolument ! Nous encourageons tous nos clients à essayer le véhicule avant l\'achat. Contactez-nous pour planifier un essai routier à votre convenance.'
    },
    {
      category: 'achat',
      question: 'Les camions sont-ils inspectés avant la vente ?',
      answer: 'Oui, tous nos camions passent par une inspection complète de 150 points avant d\'être mis en vente. Nous fournissons un rapport d\'inspection détaillé avec chaque véhicule.'
    },
    {
      category: 'achat',
      question: 'Vendez-vous des camions avec historique complet ?',
      answer: 'Oui, nous fournissons l\'historique complet de chaque véhicule, incluant les registres de maintenance, les réparations effectuées et le nombre de propriétaires précédents.'
    },

    // Financement
    {
      category: 'financement',
      question: 'Proposez-vous des options de financement ?',
      answer: 'Oui, nous travaillons avec plusieurs partenaires financiers pour offrir des solutions de financement flexibles. Les taux et conditions varient selon votre profil et le véhicule choisi.'
    },
    {
      category: 'financement',
      question: 'Quel est l\'acompte minimum requis ?',
      answer: 'L\'acompte minimum est généralement de 20% du prix du véhicule, mais cela peut varier selon votre situation financière et le plan de financement choisi.'
    },
    {
      category: 'financement',
      question: 'Acceptez-vous les échanges (trade-in) ?',
      answer: 'Oui, nous acceptons les échanges. Nous évaluerons votre véhicule actuel et vous proposerons une valeur d\'échange équitable qui sera déduite du prix d\'achat.'
    },
    {
      category: 'financement',
      question: 'Quels modes de paiement acceptez-vous ?',
      answer: 'Nous acceptons les virements bancaires, les chèques certifiés, et les paiements par carte bancaire. Pour les montants importants, nous recommandons le virement bancaire.'
    },

    // Garantie & Service
    {
      category: 'garantie',
      question: 'Quelle garantie est incluse avec l\'achat ?',
      answer: 'Tous nos camions incluent une garantie mécanique de base de 3 mois ou 10,000 km. Des garanties étendues sont disponibles en option jusqu\'à 2 ans.'
    },
    {
      category: 'garantie',
      question: 'Que couvre la garantie ?',
      answer: 'La garantie couvre le moteur, la transmission, le système électrique et les composants mécaniques majeurs. Les pièces d\'usure (freins, pneus, etc.) ne sont pas couvertes.'
    },
    {
      category: 'garantie',
      question: 'Proposez-vous des services de maintenance ?',
      answer: 'Oui, nous offrons des services de maintenance préventive et réparations. Notre atelier est équipé pour gérer tous types de réparations et d\'entretien.'
    },
    {
      category: 'garantie',
      question: 'Où puis-je faire réparer mon camion sous garantie ?',
      answer: 'Les réparations sous garantie peuvent être effectuées dans notre atelier ou chez nos partenaires agréés à travers le Maroc.'
    },

    // Livraison
    {
      category: 'livraison',
      question: 'Livrez-vous partout au Maroc ?',
      answer: 'Oui, nous livrons dans tout le Maroc. Les frais de livraison varient selon la distance. Nous pouvons également organiser la livraison internationale sur demande.'
    },
    {
      category: 'livraison',
      question: 'Quel est le délai de livraison ?',
      answer: 'Le délai de livraison est généralement de 3 à 7 jours ouvrables après finalisation de l\'achat, selon votre localisation et la disponibilité du véhicule.'
    },
    {
      category: 'livraison',
      question: 'Puis-je récupérer le camion moi-même ?',
      answer: 'Oui, vous pouvez récupérer le véhicule directement dans notre showroom à Casablanca. Nous vous assisterons avec tous les documents nécessaires.'
    },

    // Documentation
    {
      category: 'documentation',
      question: 'Quels documents sont nécessaires pour l\'achat ?',
      answer: 'Vous aurez besoin d\'une pièce d\'identité valide (CIN ou passeport), un justificatif de domicile, et pour les entreprises, le registre de commerce et la patente.'
    },
    {
      category: 'documentation',
      question: 'Aidez-vous avec l\'immatriculation ?',
      answer: 'Oui, nous vous assistons avec toutes les démarches d\'immatriculation et de transfert de propriété. Nous pouvons également gérer le processus complet pour vous.'
    },
    {
      category: 'documentation',
      question: 'Combien de temps prend le transfert de propriété ?',
      answer: 'Le transfert de propriété prend généralement 5 à 10 jours ouvrables une fois tous les documents fournis.'
    },

    // Général
    {
      category: 'general',
      question: 'Depuis combien de temps Second Lease existe ?',
      answer: 'Second Lease est le leader marocain de la vente de camions d\'occasion premium depuis plus de 15 ans, avec plus de 1500 camions vendus.'
    },
    {
      category: 'general',
      question: 'Puis-je visiter votre showroom ?',
      answer: 'Oui, notre showroom est ouvert du lundi au samedi de 9h à 18h. Nous vous recommandons de prendre rendez-vous pour une visite personnalisée.'
    },
    {
      category: 'general',
      question: 'Comment puis-je vous contacter ?',
      answer: 'Vous pouvez nous contacter par téléphone au +212 539 401 655, par email à contact@secondlease.ma, ou via notre formulaire de contact en ligne.'
    },
  ];

  const categories = [
    { id: 'all', name: 'Toutes', icon: HelpCircle },
    { id: 'achat', name: 'Achat & Vente', icon: Truck },
    { id: 'financement', name: 'Financement', icon: CreditCard },
    { id: 'garantie', name: 'Garantie & Service', icon: Shield },
    { id: 'livraison', name: 'Livraison', icon: Truck },
    { id: 'documentation', name: 'Documentation', icon: FileText },
    { id: 'general', name: 'Général', icon: HelpCircle },
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <FAQSchema faqs={faqs.map(f => ({ question: f.question, answer: f.answer }))} />
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white py-16">
        <div className="w-[80%] mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="h-12 w-12" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Questions Fréquentes
            </h1>
          </div>
          <p className="text-xl text-gray-200">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>
      </section>

      {/* Search & Categories */}
      <section className="py-8 bg-white border-b">
        <div className="w-[80%] mx-auto px-4">
          {/* Search */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une question..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#AE0508] focus:outline-none"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                    activeCategory === category.id
                      ? 'bg-[#AE0508] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16">
        <div className="w-[80%] mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {filteredFAQs.length === 0 ? (
              <div className="text-center py-12">
                <HelpCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Aucune question trouvée</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg border-2 border-gray-200 overflow-hidden hover:border-[#AE0508] transition-all"
                  >
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-[#02294A] pr-4">
                        {faq.question}
                      </span>
                      {openIndex === index ? (
                        <ChevronUp className="h-5 w-5 text-[#AE0508] flex-shrink-0" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      )}
                    </button>
                    {openIndex === index && (
                      <div className="px-6 pb-4 text-gray-700 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-[#02294A] to-[#034078] text-white">
        <div className="w-[80%] mx-auto px-4 text-center">
          <Phone className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">
            Vous ne trouvez pas votre réponse ?
          </h2>
          <p className="text-xl text-gray-200 mb-8">
            Notre équipe est là pour vous aider
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+212539401655"
              className="px-8 py-3 bg-[#AE0508] text-white font-bold rounded-lg hover:bg-[#8B0000] transition-all"
            >
              Appelez-nous
            </a>
            <a
              href="/contact"
              className="px-8 py-3 bg-white text-[#02294A] font-bold rounded-lg hover:bg-gray-100 transition-all"
            >
              Contactez-nous
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
