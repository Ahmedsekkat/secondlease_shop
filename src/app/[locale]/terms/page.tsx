'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, CheckCircle, XCircle, AlertTriangle, Scale } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white py-16">
        <div className="w-[80%] mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-12 w-12" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Conditions d'Utilisation
            </h1>
          </div>
          <p className="text-xl text-gray-200">
            Règles et conditions d'utilisation de nos services
          </p>
          <p className="text-sm text-gray-300 mt-2">
            Dernière mise à jour : 9 novembre 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="w-[80%] mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
            
            {/* Introduction */}
            <div className="mb-12">
              <p className="text-gray-700 leading-relaxed">
                Bienvenue sur <strong>Second Lease</strong>. En accédant et en utilisant notre site web, 
                vous acceptez d'être lié par les présentes conditions d'utilisation. Si vous n'acceptez pas 
                ces conditions, veuillez ne pas utiliser notre site.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  1. Acceptation des conditions
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p>
                  En utilisant ce site web, vous confirmez que :
                </p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Vous avez au moins 18 ans ou l'âge légal dans votre juridiction</li>
                  <li>Vous avez la capacité juridique de conclure un contrat</li>
                  <li>Vous acceptez de respecter toutes les lois et réglementations applicables</li>
                  <li>Vous fournirez des informations exactes et à jour</li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <Scale className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  2. Services proposés
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p><strong>Second Lease</strong> propose :</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Vente de camions d'occasion premium</li>
                  <li>Services de maintenance préventive</li>
                  <li>Conseils et expertise en véhicules professionnels</li>
                  <li>Solutions de financement (sous réserve d'approbation)</li>
                </ul>
                <p className="mt-4">
                  Tous les véhicules sont vendus "en l'état" avec inspection complète fournie. 
                  Les garanties spécifiques sont détaillées dans le contrat de vente.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  3. Utilisation du site
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p><strong>Vous vous engagez à NE PAS :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Utiliser le site à des fins illégales ou frauduleuses</li>
                  <li>Tenter d'accéder à des zones non autorisées</li>
                  <li>Interférer avec le fonctionnement du site</li>
                  <li>Copier, reproduire ou distribuer le contenu sans autorisation</li>
                  <li>Utiliser des robots, scrapers ou outils automatisés</li>
                  <li>Transmettre des virus ou codes malveillants</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                4. Prix et paiement
              </h2>
              <div className="space-y-3 text-gray-700">
                <ul className="list-disc ml-6 space-y-2">
                  <li>Tous les prix sont affichés en Dirhams marocains (MAD)</li>
                  <li>Les prix peuvent changer sans préavis</li>
                  <li>Les prix incluent la TVA sauf indication contraire</li>
                  <li>Un acompte peut être requis pour réserver un véhicule</li>
                  <li>Les modes de paiement acceptés sont détaillés lors de l'achat</li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                5. Livraison et transfert de propriété
              </h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Livraison :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Les délais de livraison sont estimatifs et non garantis</li>
                  <li>Les frais de livraison sont calculés selon la destination</li>
                  <li>L'acheteur doit inspecter le véhicule à la livraison</li>
                </ul>
                <p className="mt-4"><strong>Transfert de propriété :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Le transfert s'effectue après paiement intégral</li>
                  <li>Tous les documents nécessaires seront fournis</li>
                  <li>L'acheteur est responsable de l'immatriculation</li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                6. Garanties et retours
              </h2>
              <div className="space-y-3 text-gray-700">
                <p><strong>Garantie :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Garantie mécanique de base incluse (détails dans le contrat)</li>
                  <li>Garanties étendues disponibles en option</li>
                  <li>Les pièces d'usure ne sont pas couvertes</li>
                </ul>
                <p className="mt-4"><strong>Politique de retour :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Droit de rétractation de 7 jours (sous conditions)</li>
                  <li>Le véhicule doit être retourné dans son état d'origine</li>
                  <li>Frais de retour à la charge de l'acheteur</li>
                  <li>Remboursement sous 14 jours après réception</li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                7. Propriété intellectuelle
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  Tout le contenu de ce site (textes, images, logos, vidéos) est protégé par les droits d'auteur 
                  et appartient à Second Lease ou à ses partenaires.
                </p>
                <p>
                  Toute reproduction, distribution ou utilisation sans autorisation écrite est strictement interdite.
                </p>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                8. Limitation de responsabilité
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>Second Lease ne sera pas responsable de :</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Dommages indirects ou consécutifs</li>
                  <li>Perte de profits ou d'opportunités commerciales</li>
                  <li>Interruptions de service ou erreurs techniques</li>
                  <li>Contenu de tiers ou liens externes</li>
                </ul>
                <p className="mt-4">
                  Notre responsabilité est limitée au montant payé pour le véhicule ou service concerné.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                9. Droit applicable et juridiction
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  Ces conditions sont régies par le droit marocain. Tout litige sera soumis à la juridiction 
                  exclusive des tribunaux de Casablanca, Maroc.
                </p>
              </div>
            </div>

            {/* Section 10 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                10. Modifications
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  Nous nous réservons le droit de modifier ces conditions à tout moment. 
                  Les modifications entreront en vigueur dès leur publication sur le site. 
                  Votre utilisation continue du site constitue votre acceptation des conditions modifiées.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#AE0508]">
              <h2 className="text-xl font-bold text-[#02294A] mb-3">
                Questions sur ces conditions ?
              </h2>
              <p className="text-gray-700 mb-4">
                Pour toute question concernant ces conditions d'utilisation :
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email :</strong> <a href="mailto:legal@secondlease.ma" className="text-[#AE0508] hover:underline">legal@secondlease.ma</a></p>
                <p><strong>Téléphone :</strong> <a href="tel:+212539401655" className="text-[#AE0508] hover:underline">+212 539 401 655</a></p>
                <p><strong>Adresse :</strong> Second Lease, Casablanca, Maroc</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
