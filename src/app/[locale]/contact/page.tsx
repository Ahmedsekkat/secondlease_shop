'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ChevronRight } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setIsSuccess(false);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          source: 'website_contact_form'
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
        
        // Keep success message visible for 10 seconds before allowing resubmission
        setTimeout(() => {
          setIsSuccess(false);
        }, 10000);
      } else {
        setError(result.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Contact Section */}
      <div className="w-full px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column - Contact Information */}
            <div>
              {/* Contact Info */}
              <div className="mb-12">
                <div className="flex items-start gap-3 mb-6">
                  <ChevronRight className="h-6 w-6 text-[#B20C0F] flex-shrink-0 mt-1" />
                  <h2 className="text-2xl font-medium text-gray-900">
                    Informations de Contact
                  </h2>
                </div>

                <div className="space-y-6">
                  {/* Phone */}
                  <div>
                    <p className="text-sm font-medium text-[#B20C0F] mb-1">Téléphone</p>
                    <a href="tel:+212539401655" className="text-base text-gray-900 hover:text-[#B20C0F] transition-colors">
                      +212 539 401 655
                    </a>
                  </div>

                  {/* Email */}
                  <div>
                    <p className="text-sm font-medium text-[#B20C0F] mb-1">Email</p>
                    <a href="mailto:contact@secondlease.ma" className="text-base text-gray-900 hover:text-[#B20C0F] transition-colors">
                      contact@secondlease.ma
                    </a>
                  </div>

                  {/* Addresses */}
                  <div>
                    <p className="text-sm font-medium text-[#B20C0F] mb-2">Bonne Route Auto Tanger</p>
                    <p className="text-base text-gray-700 mb-4">Lot 86A17 & 86A18 Route Principale Rabat FZ Gzenaya - Tanger - Maroc</p>

                    <p className="text-sm font-medium text-[#B20C0F] mb-2">Bonne Route Auto Kenitra</p>
                    <p className="text-base text-gray-700 mb-4">Lots N.SR7 TF 1885/70 Commune Amer Souflia, Kénitra</p>

                    <p className="text-sm font-medium text-[#B20C0F] mb-2">Bonne Route Auto Nador</p>
                    <p className="text-base text-gray-700">N, parc Industriel de Selouane sur R, C1 Lot n° 07, 2 vers Oujda, NADOR 62000</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <div className="flex items-start gap-3 mb-6">
                  <ChevronRight className="h-6 w-6 text-[#B20C0F] flex-shrink-0 mt-1" />
                  <h2 className="text-2xl font-medium text-gray-900">
                    Résaux Sociaux
                  </h2>
                </div>
                <p className="text-sm text-gray-600 mb-4">Restez connectés sur nos réseaux sociaux</p>
                
                <div className="flex gap-4">
                  <a 
                    href="https://www.facebook.com/secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-[#B20C0F] transition-colors group"
                    aria-label="Facebook"
                  >
                    <svg className="h-5 w-5 fill-gray-700 group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.instagram.com/secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-[#B20C0F] transition-colors group"
                    aria-label="Instagram"
                  >
                    <svg className="h-5 w-5 fill-gray-700 group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/secondlease" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-[#B20C0F] transition-colors group"
                    aria-label="LinkedIn"
                  >
                    <svg className="h-5 w-5 fill-gray-700 group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://wa.me/212539401655" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-[#B20C0F] transition-colors group"
                    aria-label="WhatsApp"
                  >
                    <svg className="h-5 w-5 fill-gray-700 group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div>
              <div className="flex items-start gap-3 mb-6">
                <ChevronRight className="h-6 w-6 text-[#B20C0F] flex-shrink-0 mt-1" />
                <h2 className="text-2xl font-medium text-gray-900">
                  Envoyez-nous un message
                </h2>
              </div>

              <p className="text-sm text-gray-600 mb-6">
                Remplissez le formulaire et nous vous répondrons rapidement
              </p>

              {/* Success Message */}
              {isSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 text-sm">
                    ✓ Votre message a été envoyé avec succès! Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Nom et Prénom <span className="text-[#B20C0F]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nom Compléte"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B20C0F] transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Email <span className="text-[#B20C0F]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B20C0F] transition-colors"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Téléphone <span className="text-[#B20C0F]">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+212 6XX XXX XXX"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B20C0F] transition-colors"
                    required
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    Message <span className="text-[#B20C0F]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Votre message..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#B20C0F] transition-colors resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className="w-full py-3 bg-[#B20C0F] text-white font-medium rounded-lg hover:bg-[#8B0000] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Envoi en cours...' : isSuccess ? 'Message envoyé ✓' : 'Envoyer le message'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="w-full bg-white px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service Card 1 */}
            <div className="p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                Entretien et réparation flexibles
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Assurez la continuité de votre activité grâce aux solutions d'entretien et de réparation Second Lease. Des forfaits flexibles conçus pour réduire les temps d'immobilisation et s'adapter aux exigences de votre flotte professionnelle.
              </p>
              <a href="/services" className="inline-block px-6 py-2 border border-gray-300 text-[#B20C0F] text-sm font-medium rounded-full hover:border-[#B20C0F] transition-colors">
                Découvrir les solutions
              </a>
            </div>

            {/* Service Card 2 */}
            <div className="p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                Assistance d'urgence
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Avec le service d'assistance Second Lease disponible 24h/24 et 7j/7, vos camions restent opérationnels en toutes circonstances. Une intervention rapide, où que vous soyez, pour limiter les arrêts et reprendre la route sans délai.
              </p>
              <a href="/services" className="inline-block px-6 py-2 border border-gray-300 text-[#B20C0F] text-sm font-medium rounded-full hover:border-[#B20C0F] transition-colors">
                Disponible 24h/24 et 7j/7
              </a>
            </div>

            {/* Service Card 3 */}
            <div className="p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                Suivi de flotte connecté
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Pilotez votre flotte avec précision grâce à des données fiables et centralisées. Le suivi connecté Second Lease vous aide à optimiser les performances, simplifier la gestion quotidienne et prendre de meilleures décisions.
              </p>
              <a href="/services" className="inline-block px-6 py-2 border border-gray-300 text-[#B20C0F] text-sm font-medium rounded-full hover:border-[#B20C0F] transition-colors">
                Découvrir le système
              </a>
            </div>

            {/* Service Card 4 */}
            <div className="p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                Pièces de qualité
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Second Lease met à votre disposition des pièces de qualité, sélectionnées pour garantir fiabilité, performance et durabilité, tout en protégeant l'investissement de votre flotte sur le long terme.
              </p>
              <a href="/services" className="inline-block px-6 py-2 border border-gray-300 text-[#B20C0F] text-sm font-medium rounded-full hover:border-[#B20C0F] transition-colors">
                En savoir plus
              </a>
            </div>

            {/* Service Card 5 */}
            <div className="p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                Solutions de financement flexibles
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Des solutions de financement pensées pour accompagner le développement de votre entreprise. Crédit classique ou leasing : choisissez l'option la plus adaptée pour renforcer et faire évoluer votre flotte en toute sérénité.
              </p>
              <a href="/services" className="inline-block px-6 py-2 border border-gray-300 text-[#B20C0F] text-sm font-medium rounded-full hover:border-[#B20C0F] transition-colors">
                Découvrez les options
              </a>
            </div>

            {/* Service Card 6 */}
            <div className="p-6 rounded-lg">
              <h3 className="text-xl font-medium text-gray-900 mb-3">
                Vous préférez échanger directement ?
              </h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Les équipes Second Lease sont à votre écoute. Contactez nos conseillers commerciaux ou nos experts du service après-vente pour un accompagnement personnalisé.
              </p>
              <a href="/sites" className="inline-block px-6 py-2 border border-gray-300 text-[#B20C0F] text-sm font-medium rounded-full hover:border-[#B20C0F] transition-colors">
                Trouver nos sites
              </a>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
