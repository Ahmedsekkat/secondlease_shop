'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Lock, Eye, UserCheck, FileText, AlertCircle } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#02294A] to-[#034078] text-white py-16">
        <div className="w-[80%] mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="h-12 w-12" />
            <h1 className="text-4xl md:text-5xl font-bold">
              Politique de Confidentialité
            </h1>
          </div>
          <p className="text-xl text-gray-200">
            Votre vie privée est notre priorité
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
                Chez <strong>Second Lease</strong>, nous nous engageons à protéger et respecter votre vie privée. 
                Cette politique explique comment nous collectons, utilisons et protégeons vos données personnelles 
                lorsque vous utilisez notre site web et nos services.
              </p>
            </div>

            {/* Section 1 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <FileText className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  1. Informations que nous collectons
                </h2>
              </div>
              <div className="ml-9 space-y-4 text-gray-700">
                <p><strong>Informations que vous nous fournissez :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Nom et prénom</li>
                  <li>Adresse email</li>
                  <li>Numéro de téléphone</li>
                  <li>Nom de l'entreprise</li>
                  <li>Messages et demandes de renseignements</li>
                </ul>
                
                <p className="mt-4"><strong>Informations collectées automatiquement :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Adresse IP</li>
                  <li>Type de navigateur</li>
                  <li>Pages visitées</li>
                  <li>Durée de visite</li>
                  <li>Données de cookies</li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <Eye className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  2. Comment nous utilisons vos informations
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p>Nous utilisons vos données personnelles pour :</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Répondre à vos demandes de renseignements</li>
                  <li>Traiter vos demandes de devis</li>
                  <li>Vous envoyer des informations sur nos camions et services</li>
                  <li>Améliorer notre site web et nos services</li>
                  <li>Respecter nos obligations légales</li>
                  <li>Prévenir la fraude et assurer la sécurité</li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <Lock className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  3. Protection de vos données
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p>Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données :</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Cryptage SSL/TLS pour toutes les transmissions</li>
                  <li>Serveurs sécurisés et protégés</li>
                  <li>Accès limité aux données personnelles</li>
                  <li>Audits de sécurité réguliers</li>
                  <li>Formation du personnel sur la protection des données</li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <UserCheck className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  4. Vos droits
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p>Conformément au RGPD et aux lois marocaines, vous avez le droit de :</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Accès :</strong> Demander une copie de vos données personnelles</li>
                  <li><strong>Rectification :</strong> Corriger des données inexactes</li>
                  <li><strong>Suppression :</strong> Demander la suppression de vos données</li>
                  <li><strong>Opposition :</strong> Vous opposer au traitement de vos données</li>
                  <li><strong>Portabilité :</strong> Recevoir vos données dans un format structuré</li>
                  <li><strong>Retrait du consentement :</strong> Retirer votre consentement à tout moment</li>
                </ul>
                <p className="mt-4">
                  Pour exercer ces droits, contactez-nous à : 
                  <a href="mailto:privacy@secondlease.ma" className="text-[#AE0508] hover:underline ml-1">
                    privacy@secondlease.ma
                  </a>
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="mb-10">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="h-6 w-6 text-[#AE0508] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-bold text-[#02294A]">
                  5. Cookies
                </h2>
              </div>
              <div className="ml-9 space-y-3 text-gray-700">
                <p>Notre site utilise des cookies pour améliorer votre expérience. Les cookies sont de petits fichiers stockés sur votre appareil.</p>
                <p><strong>Types de cookies utilisés :</strong></p>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
                  <li><strong>Cookies analytiques :</strong> Pour comprendre comment vous utilisez notre site</li>
                  <li><strong>Cookies de marketing :</strong> Pour personnaliser les publicités</li>
                </ul>
                <p className="mt-4">
                  Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                6. Partage de vos données
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>Nous ne vendons jamais vos données personnelles. Nous pouvons partager vos informations avec :</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Prestataires de services :</strong> Pour le traitement des paiements, l'hébergement, etc.</li>
                  <li><strong>Partenaires commerciaux :</strong> Avec votre consentement explicite</li>
                  <li><strong>Autorités légales :</strong> Si requis par la loi</li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                7. Conservation des données
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  Nous conservons vos données personnelles aussi longtemps que nécessaire pour fournir nos services 
                  et respecter nos obligations légales. En général :
                </p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>Demandes de renseignements : 3 ans</li>
                  <li>Contrats et transactions : 10 ans (obligation légale)</li>
                  <li>Données marketing : Jusqu'à retrait du consentement</li>
                </ul>
              </div>
            </div>

            {/* Section 8 */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-[#02294A] mb-4">
                8. Modifications de cette politique
              </h2>
              <div className="space-y-3 text-gray-700">
                <p>
                  Nous pouvons mettre à jour cette politique de confidentialité de temps en temps. 
                  Nous vous informerons de tout changement important en publiant la nouvelle politique sur cette page 
                  et en mettant à jour la date de "Dernière mise à jour".
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-[#AE0508]">
              <h2 className="text-xl font-bold text-[#02294A] mb-3">
                Nous contacter
              </h2>
              <p className="text-gray-700 mb-4">
                Pour toute question concernant cette politique de confidentialité ou vos données personnelles :
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email :</strong> <a href="mailto:privacy@secondlease.ma" className="text-[#AE0508] hover:underline">privacy@secondlease.ma</a></p>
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
