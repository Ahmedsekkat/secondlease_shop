import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MapPin, Truck, Shield, CreditCard, Phone, Mail, Clock, Building2 } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Camions Euro 6 à Kenitra | Atlantic Free Zone | Second Lease',
  description: 'Second Lease propose des camions Euro 6 à Kenitra. Tracteurs routiers 4x2 pour Atlantic Free Zone et transport national. Crédit camion, leasing et garantie disponibles à Kenitra.',
  keywords: [
    'camion kenitra',
    'camion euro 6 kenitra',
    'tracteur kenitra',
    'tracteur 4x2 kenitra',
    'atlantic free zone camion',
    'transport national kenitra',
    'crédit camion kenitra',
    'leasing camion kenitra',
    'second lease kenitra',
    'camion zone logistique kenitra',
    'camion distribution kenitra',
  ],
};

export default function KenitraPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white py-20">
        <div className="w-[80%] mx-auto px-4">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="h-12 w-12 text-[#AE0508]" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Camions Euro 6 à Kenitra
            </h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            Second Lease Maroc propose des tracteurs routiers 4x2 Euro 6 à Kenitra. 
            Parfaits pour l'Atlantic Free Zone et le transport national. 
            Avec garantie, crédit camion et leasing disponibles.
          </p>
        </div>
      </section>

      {/* Why Kenitra Section */}
      <section className="py-16 bg-white">
        <div className="w-[80%] mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#02294A] mb-8">
            Pourquoi Choisir Second Lease à Kenitra ?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Atlantic Free Zone */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-[#AE0508] transition-all">
              <Building2 className="h-12 w-12 text-[#AE0508] mb-4" />
              <h3 className="text-xl font-bold text-[#02294A] mb-3">
                Atlantic Free Zone
              </h3>
              <p className="text-gray-700">
                Nos tracteurs Euro 6 sont parfaits pour l'Atlantic Free Zone Kenitra. 
                Camions adaptés à la zone logistique et plateforme de distribution nationale.
              </p>
            </div>

            {/* Crédit & Leasing */}
            <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-[#AE0508] transition-all">
              <CreditCard className="h-12 w-12 text-[#AE0508] mb-4" />
              <h3 className="text-xl font-bold text-[#02294A] mb-3">
                Crédit Camion Kenitra
              </h3>
              <p className="text-gray-700">
                Solutions de crédit camion Maroc et leasing poids lourd adaptées à Kenitra. 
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
                Tous nos camions Euro 6 à Kenitra incluent une garantie tracteur routier de 6 mois. 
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
            Transport à Kenitra
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Zone Logistique */}
            <div className="bg-white p-8 rounded-lg shadow-sm border-2 border-gray-200">
              <h3 className="text-2xl font-bold text-[#02294A] mb-4">
                Atlantic Free Zone - Zone Logistique
              </h3>
              <p className="text-gray-700 mb-4">
                Nos tracteurs 4x2 Euro 6 sont idéaux pour l'Atlantic Free Zone Kenitra. 
                Camions parfaits pour la plateforme de distribution et la zone logistique nationale.
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Tracteur Euro 6 pour zone logistique</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Distribution nationale depuis Kenitra</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#AE0508] mt-1">✓</span>
                  <span>Plateforme Atlantic Free Zone</span>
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
                Transport National depuis Kenitra
              </h3>
              <p className="text-gray-700 mb-4">
                Camions Euro 6 parfaits pour le transport national Maroc depuis Kenitra. 
                Tracteurs 4x2 économiques pour les trajets Kenitra-Casablanca, Kenitra-Rabat, Kenitra-Tanger.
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
                  <span>Livraison rapide à Kenitra</span>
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
            Financement Camion à Kenitra
          </h2>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">
                Crédit Camion et Leasing Poids Lourd
              </h3>
              <p className="text-gray-200 mb-6">
                Second Lease propose des solutions de crédit camion Maroc et leasing tracteur adaptées aux transporteurs de Kenitra. 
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

      {/* Fleet Management */}
      <section className="py-16 bg-gray-50">
        <div className="w-[80%] mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#02294A] mb-8 text-center">
            Solutions B2B pour Entreprises à Kenitra
          </h2>

          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-sm border-2 border-gray-200">
            <h3 className="text-2xl font-bold text-[#02294A] mb-4">
              Renouvellement Flotte Camion
            </h3>
            <p className="text-gray-700 mb-6">
              Second Lease accompagne les entreprises de Kenitra dans le renouvellement flotte camion 
              et l'optimisation flotte poids lourd. Solutions B2B transport Maroc avec crédit flotte 
              et garantie multimarque.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-[#AE0508] mb-2">3+</div>
                <div className="text-sm text-gray-600">Camions minimum</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-[#AE0508] mb-2">-15%</div>
                <div className="text-sm text-gray-600">Remise flotte</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-[#AE0508] mb-2">24/7</div>
                <div className="text-sm text-gray-600">Support B2B</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#AE0508] to-[#8B0000] text-white">
        <div className="w-[80%] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Trouvez Votre Camion Euro 6 à Kenitra
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Parcourez notre catalogue de tracteurs routiers 4x2 Euro 6 disponibles à Kenitra. 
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
