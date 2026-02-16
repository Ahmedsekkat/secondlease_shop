import { Metadata } from 'next';
import { generateDynamicMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return await generateDynamicMetadata('/blog', {
    title: 'Blog | Second Lease Maroc',
    description: 'Actualités, conseils et guides sur les camions d\'occasion au Maroc. Expertise Second Lease pour professionnels du transport.',
    keywords: ['blog camion', 'actualités transport maroc', 'conseils achat camion'],
  });
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
