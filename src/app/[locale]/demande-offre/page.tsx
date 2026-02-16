'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle, Truck, Send, Gauge, Fuel, Settings } from 'lucide-react';

function DemandeOffreForm() {
  const searchParams = useSearchParams();
  const truckRef = searchParams.get('ref') || '';

  const [formData, setFormData] = useState({
    nom_prenom: '',
    societe: '',
    nombre_camions: '',
    ville: '',
    telephone: '',
    email: '',
    financement: 'credit',
    truck_reference: truckRef,
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [truckData, setTruckData] = useState<any>(null);
  const [loadingTruck, setLoadingTruck] = useState(false);

  // Fetch truck data if reference exists
  useEffect(() => {
    const fetchTruckData = async () => {
      if (!truckRef) return;
      
      setLoadingTruck(true);
      try {
        const response = await fetch(`/api/trucks/${truckRef}`);
        if (response.ok) {
          const data = await response.json();
          setTruckData(data);
        }
      } catch (error) {
        console.error('Error fetching truck data:', error);
      } finally {
        setLoadingTruck(false);
      }
    };

    fetchTruckData();
  }, [truckRef]);

  useEffect(() => {
    if (truckRef) {
      setFormData(prev => ({ ...prev, truck_reference: truckRef }));
    }
  }, [truckRef]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Create lead in CRM with "form" source tag
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'form', // Tag to identify form submissions
          status: 'PAS_ENCORE',
          created_at: new Date().toISOString()
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setFormData({
          nom_prenom: '',
          societe: '',
          nombre_camions: '',
          ville: '',
          telephone: '',
          email: '',
          financement: 'credit',
          truck_reference: truckRef,
          message: ''
        });

        // Scroll to top to show success message
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        console.error('API Error:', result);
        setError(result.details || result.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch (err) {
      console.error('Fetch Error:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section - Modern Design */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden pt-[135px]">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop')",
          }}
        />
        
        {/* Dark Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

        {/* Content */}
        <div className="relative w-full px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-24">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full mb-6">
              <Truck className="h-5 w-5 text-white" />
              <span className="text-sm font-semibold text-white">Demande d'Offre</span>
            </div>
            
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Remplissez le Formulaire et Nous <span className="text-[#AE0508]">Vous Contacterons</span>
            </h1>
            
            {/* Description */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Notre équipe vous contactera dans les plus brefs délais avec une offre adaptée à vos besoins.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section - Split Layout */}
      <section className="py-20">
        <div className="w-[90%] mx-auto px-4">
          {/* Success Message */}
          {isSuccess && (
            <div className="mb-8 p-6 bg-green-50 border-l-4 border-green-500 rounded-r-lg max-w-7xl mx-auto">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-green-900 text-lg mb-2">
                    Demande envoyée avec succès !
                  </h3>
                  <p className="text-green-800 text-sm">
                    Merci pour votre demande. Notre équipe commerciale vous contactera dans les 24 heures pour discuter de votre projet et vous proposer une offre personnalisée.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg max-w-7xl mx-auto">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {/* Split Layout: Form (60%) + Truck Card (40%) */}
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              
              {/* Left Side - Form (60%) */}
              <div className="w-full lg:w-[60%]">
                <div className="bg-white border border-gray-200 p-6 lg:p-8">

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom et Prénom */}
                <div>
                  <label htmlFor="nom_prenom" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom et Prénom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="nom_prenom"
                    name="nom_prenom"
                    value={formData.nom_prenom}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                    placeholder="Votre nom complet"
                  />
                </div>

                {/* Nom de la Société */}
                <div>
                  <label htmlFor="societe" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom de la Société <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="societe"
                    name="societe"
                    value={formData.societe}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                    placeholder="Nom de votre entreprise"
                  />
                </div>

                {/* Grid for 2 columns */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Nombre de Camions */}
                  <div>
                    <label htmlFor="nombre_camions" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nombre de Camions (Parc) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      id="nombre_camions"
                      name="nombre_camions"
                      value={formData.nombre_camions}
                      onChange={handleChange}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="Ex: 5"
                    />
                  </div>

                  {/* Ville */}
                  <div>
                    <label htmlFor="ville" className="block text-sm font-semibold text-gray-700 mb-2">
                      Ville <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="ville"
                      name="ville"
                      value={formData.ville}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="Votre ville"
                    />
                  </div>
                </div>

                {/* Grid for 2 columns */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Téléphone */}
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Numéro de Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Adresse Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                {/* Financement */}
                <div>
                  <label htmlFor="financement" className="block text-sm font-semibold text-gray-700 mb-2">
                    Type de Financement <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="financement"
                    name="financement"
                    value={formData.financement}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all text-sm cursor-pointer"
                  >
                    <option value="credit">Crédit</option>
                    <option value="comptant">Comptant</option>
                  </select>
                </div>

                {/* Message (Optional) */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message ou Besoins Spécifiques (Optionnel)
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-[#AE0508] focus:border-transparent outline-none transition-all resize-none text-sm"
                    placeholder="Décrivez vos besoins spécifiques ou posez vos questions..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-[#AE0508] text-white font-bold hover:bg-[#8B0000] transition-all duration-300 shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Envoyer ma Demande
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 text-center">
                  En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe commerciale.
                </p>
              </form>
                </div>
              </div>

              {/* Right Side - Truck Card (40%) - Sticky */}
              {truckRef && (
                <div className="w-full lg:w-[40%]">
                  <div className="lg:sticky lg:top-24">
                    {loadingTruck ? (
                      <div className="bg-white border border-gray-200 p-8 flex items-center justify-center h-96">
                        <div className="text-center">
                          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#AE0508] mx-auto mb-4"></div>
                          <p className="text-gray-600">Chargement du camion...</p>
                        </div>
                      </div>
                    ) : truckData ? (
                      <div className="bg-white border border-gray-200 overflow-hidden">
                        {/* Truck Image */}
                        <div className="relative h-64 bg-gray-100">
                          {truckData.images?.[0] ? (
                            <img
                              src={truckData.images[0]}
                              alt={truckData.titre || truckData.marque}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Truck className="h-16 w-16 text-gray-400" />
                            </div>
                          )}
                          
                          {/* Status Badge */}
                          {truckData.status === 'IN_STOCK' && (
                            <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                              EN STOCK
                            </div>
                          )}
                          {truckData.status === 'RESERVED' && (
                            <div className="absolute top-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm font-bold">
                              RÉSERVÉ
                            </div>
                          )}
                        </div>

                        {/* Truck Info */}
                        <div className="p-6">
                          {/* Title */}
                          <h3 className="text-xl font-bold text-gray-900 mb-2">
                            {truckData.titre || `${truckData.marque} ${truckData.modele}`}
                          </h3>
                          
                          {/* Reference - Locked */}
                          <div className="mb-4 p-3 bg-blue-50 border-l-4 border-blue-500">
                            <p className="text-sm text-gray-700">
                              <span className="font-semibold">Référence:</span>{' '}
                              <span className="text-blue-700 font-bold">{truckData.sl_reference}</span>
                            </p>
                          </div>

                          {/* Key Specs */}
                          <div className="space-y-3">
                            {truckData.kilometrage && (
                              <div className="flex items-center gap-3 text-sm">
                                <Gauge className="h-5 w-5 text-gray-400" />
                                <span className="text-gray-600">Kilométrage:</span>
                                <span className="font-semibold text-gray-900">{truckData.kilometrage.toLocaleString()} km</span>
                              </div>
                            )}
                            
                            {truckData.puissance_moteur && (
                              <div className="flex items-center gap-3 text-sm">
                                <Settings className="h-5 w-5 text-gray-400" />
                                <span className="text-gray-600">Puissance:</span>
                                <span className="font-semibold text-gray-900">{truckData.puissance_moteur} HP</span>
                              </div>
                            )}
                            
                            {truckData.cabine_version && (
                              <div className="flex items-center gap-3 text-sm">
                                <Truck className="h-5 w-5 text-gray-400" />
                                <span className="text-gray-600">Cabine:</span>
                                <span className="font-semibold text-gray-900">{truckData.cabine_version}</span>
                              </div>
                            )}
                            
                            {truckData.reservoire_capacite && (
                              <div className="flex items-center gap-3 text-sm">
                                <Fuel className="h-5 w-5 text-gray-400" />
                                <span className="text-gray-600">Réservoir:</span>
                                <span className="font-semibold text-gray-900">{truckData.reservoire_capacite}L</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white border border-gray-200 p-8">
                        <div className="text-center text-gray-500">
                          <Truck className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                          <p>Informations du camion non disponibles</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function DemandeOffrePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#AE0508] mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    }>
      <DemandeOffreForm />
    </Suspense>
  );
}
