import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/nador', {
    title: 'Second Lease Nador | Camions d\'Occasion',
    description: 'Second Lease Nador - Votre partenaire en camions d\'occasion. Showroom, stock permanent, financement. Visitez-nous à Nador.',
    keywords: ['second lease nador', 'camion occasion nador', 'showroom nador'],
  });
}

export default function NadorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
