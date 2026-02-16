'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';

interface ServicesPageContent {
  learnMore: string;
}

const defaultContent: Record<string, ServicesPageContent> = {
  fr: {
    learnMore: 'En savoir plus',
  },
  en: {
    learnMore: 'Learn more',
  },
  es: {
    learnMore: 'Saber más',
  },
};

export function useServicesPageContent() {
  const params = useParams();
  const locale = (params?.locale as string) || 'fr';
  
  const [content, setContent] = useState<ServicesPageContent>(
    defaultContent[locale] || defaultContent.fr
  );

  useEffect(() => {
    setContent(defaultContent[locale] || defaultContent.fr);
  }, [locale]);

  return content;
}
