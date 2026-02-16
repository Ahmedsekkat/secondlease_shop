import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/demande-offre', {
    title: 'Demande d\'Offre | Second Lease Maroc',
    description: 'Demandez votre devis gratuit pour l\'achat d\'un camion d\'occasion. Réponse garantie en 24h. Financement et livraison disponibles.',
    keywords: ['devis camion', 'demande offre camion', 'prix camion occasion'],
  });
}

export default function DemandeOffreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
