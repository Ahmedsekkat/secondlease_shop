import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/sites', {
    title: 'Nos Sites | Second Lease Maroc',
    description: 'Retrouvez Second Lease dans nos 3 sites au Maroc: Tanger, Kénitra et Nador. Showrooms avec stock permanent de camions d\'occasion.',
    keywords: ['second lease tanger', 'second lease kenitra', 'second lease nador', 'showroom camion maroc'],
  });
}

export default function SitesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
