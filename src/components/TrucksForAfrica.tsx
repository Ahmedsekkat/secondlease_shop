'use client';

import { useTranslations } from 'next-intl';
import TruckCard from '@/components/TruckCard';

interface Truck {
  id: number;
  sl_reference?: string;
  titre?: string;
  marque?: string;
  modele?: string;
  images?: string[];
  kilometrage?: number;
  norme?: string;
  configuration?: string;
  puissance?: number;
}

interface TrucksForAfricaProps {
  trucks: Truck[];
}

export default function TrucksForAfrica({ trucks }: TrucksForAfricaProps) {
  const t = useTranslations('homepage');
  // Take first 6 trucks
  const displayTrucks = trucks.slice(0, 6);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1600px] mx-auto px-4">
        {/* Section Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-medium text-gray-900">
            <span className="text-[#B20C0F] text-3xl mr-2">›</span> {t('trucksForAfrica')}
          </h2>
        </div>

        {/* Main Layout: Red Ad Section (Left) + Truck Cards Grid (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Red Advertisement Section - Takes 1 column */}
          <div className="lg:col-span-1">
            <div className="bg-[#B20C0F] rounded-3xl h-full min-h-[600px] flex items-center justify-center p-8">
              <div className="text-white text-center">
                <h3 className="text-2xl font-bold mb-4">{t('advertisement')}</h3>
                <p className="text-lg">{t('adSpace')}</p>
              </div>
            </div>
          </div>

          {/* Truck Cards Grid - Takes 3 columns, displays 6 cards in 3x2 grid */}
          <div className="lg:col-span-3">
            {displayTrucks.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {displayTrucks.map((truck) => (
                  <TruckCard key={truck.id} truck={truck} />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center text-gray-500">
                  <p className="text-xl mb-2">🚛</p>
                  <p className="text-lg font-medium">Camions pour l'Afrique à venir</p>
                  <p className="text-sm">Consultez bientôt notre sélection de camions Space Cab</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
