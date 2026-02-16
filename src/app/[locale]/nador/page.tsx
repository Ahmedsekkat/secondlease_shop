import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Truck, Shield, CreditCard, Phone, Mail, Clock, Anchor } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Camions Euro 6 à Nador | Port Nador West Med | Second Lease',
  description: 'Second Lease propose des camions Euro 6 à Nador. Tracteurs routiers 4x2 pour port Nador West Med et export-import. Crédit camion, leasing et garantie disponibles à Nador.',
  keywords: [
    'camion nador',
    'camion euro 6 nador',
    'tracteur nador',
    'tracteur 4x2 nador',
    'port nador west med camion',
    'nador west med transport',
    'crédit camion nador',
    'leasing camion nador',
    'second lease nador',
    'camion export import nador',
    'camion zone portuaire nador',
  ],
};

export default function NadorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white py-20">
        <div className="w-[80%] mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="h-12 w-12 text-[#AE0508]" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Camions Euro 6 à Nador
            </h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            Second Lease Maroc propose des tracteurs routiers 4x2 Euro 6 à Nador. 
            Parfaits pour le port Nador West Med et le transport export-import. 
            Avec garantie, crédit camion et leasing disponibles.
          </p>
        </div>
      </section>

      {/* Why Nador Section */}
      <section className="py-16 bg-white">
        <div className="w-[80%] mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#02294A] mb-8">
            Pourquoi Choisir Second Lease à Nador ?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Port Nador West Med */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-[#AE0508] transition-all">
              <Anchor className="h-12 w-12 text-[#AE0508] mb-4" />
              <h3 className="text-xl font-bold text-[#02294A] mb-3">
                Port Nador West Med
              </h3>
              <p className="text-gray-700">
                Nos tracteurs Euro 6 sont parfaits pour le port Nador West Med. 
                Camions adaptés à la zone portuaire pour transport maritime et export-import international.
              </p>
            </div>

            {/* Crédit & Leasing */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-[#AE0508] transition-all">
              <CreditCard className="h-12 w-12 text-[#AE0508] mb-4" />
              <h3 className="text-xl font-bold text-[#02294A] mb-3">
                Crédit Camion Nador
              </h3>
              <p className="text-gray-700">
                Solutions de crédit camion Maroc et leasing poids lourd adaptées à Nador. 
                Financement tracteur 4x2 avec mensualités flexibles. Simulation gratuite.
              </p>
            </div>

            {/* Garantie */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-[#AE0508] transition-all">
              <Shield className="h-12 w-12 text-[#AE0508] mb-4" />
              <h3 className="text-xl font-bold text-[#02294A] mb-3">
                Garantie Camion Fiable
              </h3>
              <p className="text-gray-700">
                Tous nos camions Euro 6 à Nador incluent une garantie tracteur routier de 6 mois. 
                Service garantie poids lourd disponible dans nos ateliers partenaires.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transport Types */}
      <section className="py-16 bg-gray-50">
        <div className="w-[80%] mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#02294A] mb-8">
            Transport à Nador
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Port & Export-Import */}
            <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-[#02294A] mb-4">
                Port Nador West Med - Export-Import
              </h3>
              <p className="text-gray-700 mb-4">
                Nos tracteurs 4x2 Euro 6 sont idéaux pour le port Nador West Med. 
                Camions parfaits pour la zone portuaire, le transport maritime et l'export-import international.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Tracteur Euro 6 pour zone portuaire</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Transport maritime Nador West Med</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Export-import international</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Garantie complète avec service</span>
                </li>
              </ul>
            </div>

            {/* Transport National */}
            <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-[#02294A] mb-4">
                Transport National depuis Nador
              </h3>
              <p className="text-gray-700 mb-4">
                Camions Euro 6 parfaits pour le transport national Maroc depuis Nador. 
                Tracteurs 4x2 économiques pour les trajets Nador-Casablanca, Nador-Tanger, Nador-Fès.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Tracteur 4x2 pour transport national</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Faible consommation carburant</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Crédit et leasing disponibles</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Livraison rapide à Nador</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Section */}
      <section className="py-16 bg-white">
        <div className="w-[80%] mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#02294A] mb-8 text-center">
            Financement Camion à Nador
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">
                Crédit Camion et Leasing Poids Lourd
              </h3>
              <p className="text-gray-200 mb-6">
                Second Lease propose des solutions de crédit camion Maroc et leasing tracteur adaptées aux transporteurs de Nador. 
                Financez votre tracteur Euro 6 avec des mensualités flexibles.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-lg mb-2">Crédit Camion</h4>
                  <ul className="space-y-2 text-gray-200">
                    <li>• Crédit poids lourd Maroc</li>
                    <li>• Simulation crédit gratuite</li>
                    <li>• Taux compétitifs</li>
                    <li>• Durée flexible</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Leasing Camion</h4>
                  <ul className="space-y-2 text-gray-200">
                    <li>• Leasing Euro 6</li>
                    <li>• Paiement mensuel</li>
                    <li>• Option d'achat</li>
                    <li>• Maintenance incluse</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Port Advantages */}
      <section className="py-16 bg-gray-50">
        <div className="w-[80%] mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#02294A] mb-8 text-center">
            Avantages Port Nador West Med
          </h2>

          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-sm border-2 border-gray-200">
            <h3 className="text-2xl font-bold text-[#02294A] mb-4">
              Zone Portuaire Stratégique
            </h3>
            <p className="text-gray-700 mb-6">
              Le port Nador West Med est une zone portuaire stratégique pour le transport maritime 
              et l'export-import. Nos tracteurs Euro 6 sont parfaitement adaptés aux opérations 
              portuaires et au transport international.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-[#AE0508] mb-2">24/7</div>
                <div className="text-sm text-gray-600">Opérations portuaires</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-[#AE0508] mb-2">100%</div>
                <div className="text-sm text-gray-600">Camions homologués</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-[#AE0508] mb-2">6 mois</div>
                <div className="text-sm text-gray-600">Garantie incluse</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#AE0508] to-[#8B0000] text-white">
        <div className="w-[80%] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Trouvez Votre Camion Euro 6 à Nador
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Parcourez notre catalogue de tracteurs routiers 4x2 Euro 6 disponibles à Nador. 
            Avec garantie, crédit et leasing.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/fr/trucks"
              className="px-8 py-4 bg-white text-[#AE0508] font-bold rounded-lg hover:bg-gray-100 transition-all text-lg"
            >
              Voir Nos Camions
            </Link>
            <Link
              href="/fr/contact"
              className="px-8 py-4 bg-[#02294A] text-white font-bold rounded-lg hover:bg-[#034078] transition-all text-lg"
            >
              Demander un Devis
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-gray-100">
        <div className="w-[80%] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Phone className="h-8 w-8 text-[#AE0508] mx-auto mb-3" />
              <h3 className="font-bold text-[#02294A] mb-2">Téléphone</h3>
              <p className="text-gray-700">+212 539 401 655</p>
            </div>
            <div>
              <Mail className="h-8 w-8 text-[#AE0508] mx-auto mb-3" />
              <h3 className="font-bold text-[#02294A] mb-2">Email</h3>
              <p className="text-gray-700">contact@secondlease.ma</p>
            </div>
            <div>
              <Clock className="h-8 w-8 text-[#AE0508] mx-auto mb-3" />
              <h3 className="font-bold text-[#02294A] mb-2">Horaires</h3>
              <p className="text-gray-700">Lun-Sam: 9h-18h</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
