import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/privacy', {
    title: 'Politique de Confidentialité | Second Lease Maroc',
    description: 'Politique de confidentialité et protection des données personnelles de Second Lease Maroc. Conformité RGPD.',
    keywords: ['politique confidentialité', 'protection données', 'rgpd maroc'],
  });
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
