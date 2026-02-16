import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/contact', {
    title: 'Contactez-nous | Second Lease Maroc',
    description: 'Contactez Second Lease pour tous vos besoins en camions d\'occasion. Équipe disponible 7j/7. Réponse garantie en 24h. Tanger, Kénitra, Nador.',
    keywords: ['contact second lease', 'devis camion', 'acheter camion maroc'],
  });
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
