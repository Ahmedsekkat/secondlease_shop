'use client';

import Script from 'next/script';

// Organization Schema
export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Second Lease',
    alternateName: 'Second Lease Maroc',
    url: 'https://secondlease.ma',
    logo: 'https://secondlease.ma/logo.png',
    description: 'Leader du camion d\'occasion premium au Maroc. Location et vente de camions, semi-remorques et poids lourds.',
    email: 'contact@secondlease.ma',
    telephone: '+212-XXX-XXX-XXX',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Votre Adresse',
      addressLocality: 'Casablanca',
      addressRegion: 'Casablanca-Settat',
      postalCode: '20000',
      addressCountry: 'MA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.5731,
      longitude: -7.5898,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Casablanca',
      },
      {
        '@type': 'City',
        name: 'Rabat',
      },
      {
        '@type': 'City',
        name: 'Tanger',
      },
      {
        '@type': 'City',
        name: 'Kénitra',
      },
      {
        '@type': 'City',
        name: 'Nador',
      },
    ],
    sameAs: [
      'https://www.facebook.com/secondlease',
      'https://www.linkedin.com/company/second-lease',
      'https://www.instagram.com/secondlease',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+212-XXX-XXX-XXX',
      contactType: 'customer service',
      areaServed: 'MA',
      availableLanguage: ['French', 'Arabic', 'English'],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1500',
      bestRating: '5',
      worstRating: '1',
    },
  };

  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Website Schema
export function WebsiteSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Second Lease',
    url: 'https://secondlease.ma',
    description: 'Leader du camion d\'occasion premium au Maroc',
    publisher: {
      '@type': 'Organization',
      name: 'Second Lease',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://secondlease.ma/fr/trucks?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: ['fr-MA', 'en', 'es'],
  };

  return (
    <Script
      id="website-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Breadcrumb Schema
export function BreadcrumbSchema({ items }: { items: Array<{ name: string; url: string }> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Product Schema (for individual trucks)
export function TruckProductSchema({
  name,
  description,
  brand,
  model,
  year,
  price,
  currency = 'MAD',
  image,
  url,
  condition = 'UsedCondition',
  availability = 'InStock',
  mileage,
}: {
  name: string;
  description: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  currency?: string;
  image: string;
  url: string;
  condition?: string;
  availability?: string;
  mileage?: number;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    brand: {
      '@type': 'Brand',
      name: brand,
    },
    model,
    productionDate: year.toString(),
    image,
    url,
    offers: {
      '@type': 'Offer',
      price,
      priceCurrency: currency,
      availability: `https://schema.org/${availability}`,
      itemCondition: `https://schema.org/${condition}`,
      seller: {
        '@type': 'Organization',
        name: 'Second Lease',
      },
      priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    ...(mileage && {
      mileageFromOdometer: {
        '@type': 'QuantitativeValue',
        value: mileage,
        unitCode: 'KMT',
      },
    }),
    category: 'Camions d\'occasion',
    vehicleConfiguration: 'Poids lourd',
  };

  return (
    <Script
      id="product-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// FAQ Schema
export function FAQSchema({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <Script
      id="faq-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Local Business Schema
export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: 'Second Lease',
    image: 'https://secondlease.ma/logo.png',
    '@id': 'https://secondlease.ma',
    url: 'https://secondlease.ma',
    telephone: '+212-XXX-XXX-XXX',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Votre Adresse',
      addressLocality: 'Casablanca',
      postalCode: '20000',
      addressCountry: 'MA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.5731,
      longitude: -7.5898,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '13:00',
      },
    ],
    sameAs: [
      'https://www.facebook.com/secondlease',
      'https://www.linkedin.com/company/second-lease',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1500',
    },
  };

  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
