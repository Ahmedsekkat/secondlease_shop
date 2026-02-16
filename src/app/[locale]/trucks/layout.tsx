import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/trucks', {
    title: 'Véhicules d\'Occasion Premium | Second Lease Maroc',
    description: 'Découvrez notre large sélection de camions d\'occasion au Maroc. DAF, Scania, Mercedes, Volvo. Garantie, financement disponible. Devis gratuit en 24h.',
    keywords: ['camions occasion maroc', 'véhicules utilitaires', 'daf occasion', 'scania occasion', 'mercedes camion'],
  });
}

export default function TrucksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
