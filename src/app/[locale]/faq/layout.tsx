import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/faq', {
    title: 'FAQ | Second Lease Maroc',
    description: 'Questions fréquentes sur l\'achat de camions d\'occasion au Maroc. Garantie, financement, livraison, entretien. Toutes les réponses à vos questions.',
    keywords: ['faq camion', 'questions camion occasion', 'aide achat camion'],
  });
}

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
