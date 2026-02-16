import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/kenitra', {
    title: 'Second Lease Kénitra | Camions d\'Occasion',
    description: 'Second Lease Kénitra - Spécialiste en camions d\'occasion. Showroom, stock permanent, financement. Visitez-nous à Kénitra.',
    keywords: ['second lease kenitra', 'camion occasion kenitra', 'showroom kenitra'],
  });
}

export default function KenitiraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
