import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/tanger', {
    title: 'Second Lease Tanger | Camions d\'Occasion',
    description: 'Second Lease Tanger - Votre spécialiste en camions d\'occasion. Showroom, stock permanent, financement. Visitez-nous à Tanger.',
    keywords: ['second lease tanger', 'camion occasion tanger', 'showroom tanger'],
  });
}

export default function TangerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
