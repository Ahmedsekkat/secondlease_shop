import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

const locations = [
  {
    id: 1,
    name: 'Bonne Route Auto Tanger',
    address: 'Lot 86A17 & 86A18 Route Principale Rabat FZ Gzenaya - Tanger - Maroc',
    phone: '+212 (0) 539 401 655',
    mapLink: 'https://maps.app.goo.gl/XSAyeC913gfUCUgYA',
    image: '/Bonne route auto tanger avec 6 camions second lease- secondlease.ma.webp'
  },
  {
    id: 2,
    name: 'Bonne Route Auto Kenitra',
    address: 'Lots N.SR7 TF 1885/70 Commune Amer Souflia, Kénitra',
    phone: '+212 (0) 539 401 655',
    mapLink: 'https://maps.app.goo.gl/WFMGwnSzAnVBqtWT8',
    image: '/Bonne route auto kenitra - Second lease truck.webp'
  },
  {
    id: 3,
    name: 'Bonne Route Auto Nador',
    address: 'N, parc Industriel de Selouane sur R, C1 Lot n° 07, 2 vers Oujda, NADOR 62000',
    phone: '+212 (0) 539 401 655',
    mapLink: 'https://maps.app.goo.gl/QwCrVAWjHWSjhQvu5',
    image: '/Bonne route auto Nador - secondlease.ma.webp'
  }
];

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Locations Section */}
      <div className="w-full px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          
          {/* Section Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-[#B20C0F] mb-12">
            Nos emplacements
          </h1>

          {/* Location Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((location) => (
              <div 
                key={location.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
              >
                {/* Location Image */}
                <div className="relative w-full h-48 bg-gray-100">
                  <Image
                    src={location.image}
                    alt={location.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Card Content */}
                <div className="p-5">
                  {/* Location Name */}
                  <h2 className="text-xl font-medium text-[#B20C0F] mb-4">
                    {location.name}
                  </h2>

                  {/* Address */}
                  <div className="mb-3">
                    <p className="text-sm text-gray-700 mb-1">Adresse:</p>
                    <p className="text-sm font-normal text-gray-600 leading-relaxed">
                      {location.address}
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="mb-4">
                    <p className="text-sm text-gray-700 mb-1">Téléphone:</p>
                    <a 
                      href={`tel:${location.phone.replace(/\s/g, '')}`}
                      className="text-sm font-normal text-gray-900 hover:text-[#B20C0F] transition-colors"
                    >
                      {location.phone}
                    </a>
                  </div>

                  {/* Map Link */}
                  <a
                    href={location.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B20C0F] font-normal text-sm hover:underline"
                  >
                    Ouvrir la carte
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Width Image Section - Fixed Background with Parallax */}
      <div 
        className="w-full h-[300px] md:h-[400px] lg:h-[500px] bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: 'url(/3%20trucks%20in%20a%20way%20second%20lease.webp)',
        }}
      >
      </div>

      {/* Consultation CTA Section */}
      <div className="w-full bg-white px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Heading */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal text-gray-900 leading-tight">
                Trouvez le véhicule Second lease idéal pour votre entreprise. Nos experts sont à votre disposition pour vous conseiller.
              </h2>
            </div>

            {/* Right Side - Description & CTA */}
            <div>
              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Dans chacun de nos Second lease, des professionnels qualifiés pourront vous conseiller personnellement sur le véhicule adapté à vos besoins, de ce type proposent une large sélection de véhicules occasion de qualité.
              </p>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                <li className="text-base text-gray-900">
                  Financement jusqu'à 100% en crédit-classique et leasing
                </li>
                <li className="text-base text-gray-900">
                  Garantie sur la chaîne cinématique
                </li>
                <li className="text-base text-gray-900">
                  Diagnostic et contrôle général
                </li>
              </ul>

              {/* CTA Button */}
              <button className="px-8 py-3 border-2 border-[#B20C0F] text-[#B20C0F] font-medium rounded-lg hover:bg-[#B20C0F] hover:text-white transition-colors">
                Réserver votre consultation
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Engagement Section */}
      <div className="w-full bg-white px-4 md:px-10 py-16 md:py-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Image */}
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="/Red Second lease daf maroc xf 480hp euro 6 maroc 1.jpg"
                alt="Second Lease Trucks"
                fill
                className="object-cover"
              />
            </div>

            {/* Right Side - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-normal text-gray-900 mb-6">
                Second Lease : un engagement de confiance
              </h2>

              <p className="text-base text-gray-700 mb-6 leading-relaxed">
                Choisir Second Lease, c'est investir dans un camion sélectionné avec rigueur et accompagné d'un véritable engagement après-vente. Chaque véhicule bénéficie d'une garantie de 6 mois sur l'ensemble de la chaîne cinématique, afin d'assurer une exploitation fiable et sereine.
              </p>

              {/* Features List */}
              <ul className="space-y-3">
                <li className="text-base text-gray-900 flex items-start">
                  <span className="text-[#B20C0F] mr-2">•</span>
                  <span>Garantie de 6 mois sur la chaîne cinématique (moteur, boîte de vitesses, pont)</span>
                </li>
                <li className="text-base text-gray-900 flex items-start">
                  <span className="text-[#B20C0F] mr-2">•</span>
                  <span>Véhicules contrôlés et validés selon des standards stricts</span>
                </li>
                <li className="text-base text-gray-900 flex items-start">
                  <span className="text-[#B20C0F] mr-2">•</span>
                  <span>Accompagnement par des experts poids lourds</span>
                </li>
                <li className="text-base text-gray-900 flex items-start">
                  <span className="text-[#B20C0F] mr-2">•</span>
                  <span>Accès au réseau de service et d'assistance Bonne Route Auto</span>
                </li>
                <li className="text-base text-gray-900 flex items-start">
                  <span className="text-[#B20C0F] mr-2">•</span>
                  <span>Sécurité, transparence et tranquillité d'esprit pour développer votre activité</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
