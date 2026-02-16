'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { getLatestTrucks, getSoldTrucks, getSpaceCabTrucks } from '@/lib/api/trucks';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MainHero from '@/components/MainHero';
import LatestProducts from '@/components/LatestProducts';
// import TrucksForAfrica from '@/components/TrucksForAfrica';
import SoldTrucks from '@/components/SoldTrucks';
import FinancingSection from '@/components/FinancingSection';
import InternationalTransport from '@/components/InternationalTransport';
import Newsletter from '@/components/Newsletter';

export default function HomePage() {
  const params = useParams();
  const locale = (params.locale as string) || 'fr';

  // ⭐ Fetch latest trucks (IN_STOCK only)
  const { data: latestTrucks = [] } = useQuery({
    queryKey: ['latest-trucks'],
    queryFn: () => getLatestTrucks(12),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  // ⭐ Fetch Space Cab trucks for Africa section (IN_STOCK + Space Cab only)
  const { data: spaceCabTrucks = [] } = useQuery({
    queryKey: ['space-cab-trucks'],
    queryFn: () => getSpaceCabTrucks(6),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  // ⭐ Fetch sold trucks
  const { data: soldTrucks = [] } = useQuery({
    queryKey: ['sold-trucks'],
    queryFn: () => getSoldTrucks(12),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - New Redesigned Header */}
      <Header />

      {/* Main Hero Section with Search */}
      <MainHero />

      {/* Latest Products Section */}
      {latestTrucks.length > 0 && (
        <LatestProducts trucks={latestTrucks} />
      )}

      {/* International Transport Section - Version International/National */}
      <InternationalTransport />

      {/* Trucks for Africa Section - Always show, even if no Space Cab trucks */}
       {/* <TrucksForAfrica trucks={spaceCabTrucks} />  */}
      {/* Sold Trucks Section */}
      {soldTrucks.length > 0 && (
        <SoldTrucks trucks={soldTrucks} />
      )}

      {/* Financing Section */}
      <FinancingSection />

      {/* Newsletter Section */}
      <Newsletter />

      <Footer />
    </div>
  );
}
