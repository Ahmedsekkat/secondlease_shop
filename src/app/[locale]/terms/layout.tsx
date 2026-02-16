import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/terms', {
    title: 'Conditions d\'Utilisation | Second Lease Maroc',
    description: 'Conditions générales d\'utilisation du site Second Lease Maroc. Termes et conditions pour l\'achat de camions d\'occasion.',
    keywords: ['conditions utilisation', 'termes conditions', 'cgv second lease'],
  });
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
