'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Gauge, Settings, CheckCircle, Truck as TruckIcon } from 'lucide-react';

interface TruckCardProps {
  truck: {
    id?: number;
    sl_reference?: string;
    titre?: string;
    'Titre du Camion'?: string;
    marque?: string;
    modele?: string;
    images?: string[];
    kilometrage?: number;
    norme?: string;
    configuration?: string;
    puissance?: number;
    characteristic1?: string;
    characteristic2?: string;
    status?: string;
  };
  imageHeight?: 'default' | 'tall';
}

export default function TruckCard({ truck, imageHeight = 'default' }: TruckCardProps) {
  const params = useParams();
  const locale = params.locale as string || 'fr';
  
  const title = truck['Titre du Camion'] || truck.titre || `${truck.marque} ${truck.modele}`;
  const reference = truck.sl_reference || `SI-${truck.id}`;

  // Image height classes based on variant
  const heightClasses = imageHeight === 'tall' 
    ? 'h-56 sm:h-64 md:h-80 lg:h-96'
    : 'h-48 sm:h-56 md:h-64 lg:h-72';

  // Status labels in French
  const getStatusLabel = (status?: string) => {
    switch (status) {
      case 'IN_STOCK':
        return 'En stock';
      case 'RESERVED':
        return 'Réservé';
      case 'SOLD':
        return 'Vendu';
      case 'MAINTENANCE':
        return 'Maintenance';
      default:
        return null;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'IN_STOCK':
        return 'border-green-500 text-green-600';
      case 'RESERVED':
        return 'border-orange-500 text-orange-600';
      case 'SOLD':
        return 'border-red-500 text-red-600';
      case 'MAINTENANCE':
        return 'border-gray-500 text-gray-600';
      default:
        return 'border-[#B20C0F] text-[#B20C0F]';
    }
  };

  const statusLabel = getStatusLabel(truck.status);
  const statusColor = getStatusColor(truck.status);

  return (
    <Link 
      href={`/${locale}/trucks/${truck.sl_reference || truck.id}`}
      className="block bg-white border border-gray-200 rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-300 hover:border-[#B20C0F] cursor-pointer"
    >
      {/* Truck Image */}
      <div className={`relative ${heightClasses} bg-gray-100 overflow-hidden rounded-2xl md:rounded-3xl m-2 sm:m-3`}>
        {truck.images && truck.images.length > 0 && truck.images[0] && typeof truck.images[0] === 'string' && truck.images[0].trim() !== '' ? (
          <Image 
            src={truck.images[0]} 
            alt={title}
            width={600}
            height={400}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <TruckIcon className="h-16 w-16 sm:h-20 sm:w-20 text-gray-300" />
          </div>
        )}

        {/* Status Badge with Glassmorphism */}
        {statusLabel && (
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
            <div className={`backdrop-blur-md bg-white/20 border rounded-lg sm:rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 ${statusColor}`}>
              <span className="font-semibold text-xs sm:text-sm">
                {statusLabel}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-3 sm:p-4">
        {/* Title */}
        <h3 className="text-base sm:text-lg md:text-xl font-medium text-[#B20C0F] mb-3 sm:mb-4">
          {title}
        </h3>

        {/* Characteristics Grid - 2 columns */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
          {/* Kilométrage */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Gauge className="h-4 w-4 sm:h-5 sm:w-5 text-[#B20C0F] flex-shrink-0" />
            <div className="text-xs sm:text-sm font-medium text-gray-900 truncate">
              {truck.kilometrage?.toLocaleString() || '450,000'} km
            </div>
          </div>

          {/* Norme */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#B20C0F] flex-shrink-0" />
            <div className="text-xs sm:text-sm font-medium text-gray-900">
              {truck.norme || 'Euro 6'}
            </div>
          </div>

          {/* Configuration */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-[#B20C0F] flex-shrink-0" />
            <div className="text-xs sm:text-sm font-medium text-gray-900">
              {truck.configuration || '4X2'}
            </div>
          </div>

          {/* Puissance */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <TruckIcon className="h-4 w-4 sm:h-5 sm:w-5 text-[#B20C0F] flex-shrink-0" />
            <div className="text-xs sm:text-sm font-medium text-gray-900">
              {truck.puissance || '480'} HP
            </div>
          </div>

        </div>

        {/* Discover Button */}
        <div className="block w-full py-2.5 sm:py-3 text-center text-sm sm:text-base font-semibold text-[#B20C0F] border border-[#B20C0F] hover:bg-[#B20C0F] hover:text-white rounded-xl sm:rounded-2xl transition-colors duration-300">
          Découvrir le camion
        </div>

        {/* Reference */}
        <div className="text-center mt-2 sm:mt-3 text-xs sm:text-sm text-[#B20C0F] font-medium">
          {reference}
        </div>
      </div>
    </Link>
  );
}
