import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/services', {
    title: 'Services | Second Lease Maroc',
    description: 'Nos services pour l\'achat de camions d\'occasion: financement, garantie, maintenance, livraison. Solutions complètes pour professionnels au Maroc.',
    keywords: ['services camion maroc', 'financement camion', 'garantie camion', 'maintenance camion'],
  });
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
