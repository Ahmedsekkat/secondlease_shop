export default function HeroSection() {
  return (
    <section className="relative w-full h-[600px] bg-gray-900">
      {/* Background with CSS */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/3%20trucks%20in%20a%20way%20second%20lease.webp)',
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="text-[#B20C0F]">SECOND LEASE</span>
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl text-white font-light">
            CAMION DAF XF SPACE CAB
          </p>
        </div>

        {/* Cards Grid */}
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-2xl p-6 hover:bg-opacity-20 transition-all">
              <p className="text-white text-lg font-medium text-center">
                Réduction du coût d'acquisition
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-2xl p-6 hover:bg-opacity-20 transition-all">
              <p className="text-white text-lg font-medium text-center">
                Un réseau SAV à votre service 24/7
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-2xl p-6 hover:bg-opacity-20 transition-all">
              <p className="text-white text-lg font-medium text-center">
                6 mois de garantie sur la chaîne cinématique
              </p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 rounded-2xl p-6 hover:bg-opacity-20 transition-all">
              <p className="text-white text-lg font-medium text-center">
                Solutions de financement
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
