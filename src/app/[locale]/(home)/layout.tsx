import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/', {
    title: 'Second Lease - Camions d\'Occasion Premium au Maroc | Location & Vente',
    description: '🚛 Leader du camion d\'occasion au Maroc. Location et vente de camions premium à Tanger, Casablanca, Rabat. +1500 camions vendus, 98% satisfaction. Devis gratuit 24h.',
    keywords: ['camions occasion maroc', 'location camion maroc', 'vente camion occasion', 'second lease'],
  });
}

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
