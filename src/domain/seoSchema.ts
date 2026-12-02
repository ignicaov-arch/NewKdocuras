import { BUSINESS, STORE_UNITS } from '../data/business';
import { FAQ_ITEMS } from '../data/faq';

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function buildBusinessEntity(): Record<string, unknown> {
  const matriz = STORE_UNITS[0];
  const filial = STORE_UNITS[1];
  const baseUrl = BUSINESS.siteUrl;

  return {
    '@type': ['Bakery', 'LocalBusiness'],
    '@id': `${baseUrl}/#business`,
    name: BUSINESS.fullTitle,
    legalName: BUSINESS.legalName,
    url: baseUrl,
    image: `${baseUrl}/img/hero.webp`,
    logo: `${baseUrl}/img/og-capa-1200x630.webp`,
    description:
      'Confeitaria artesanal desde 2013 em Medeiros e Bambuí MG: bolos decorados, morango com creme, tortinhas gourmet, copo brownie trufado e kits presente.',
    slogan: BUSINESS.slogan,
    telephone: '+5537988369857',
    priceRange: '$$',
    foundingDate: '2013',
    founder: { '@type': 'Person', name: BUSINESS.founder },
    address: {
      '@type': 'PostalAddress',
      streetAddress: matriz.street,
      addressLocality: matriz.city,
      addressRegion: matriz.state,
      postalCode: matriz.postalCode,
      addressCountry: 'BR'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: matriz.lat,
      longitude: matriz.lng
    },
    department: [
      {
        '@type': 'Bakery',
        name: filial.name,
        address: {
          '@type': 'PostalAddress',
          streetAddress: filial.street,
          addressLocality: filial.city,
          addressRegion: filial.state,
          postalCode: filial.postalCode,
          addressCountry: 'BR'
        },
        hasMap: filial.mapsUrl
      }
    ],
    areaServed: [
      { '@type': 'City', name: 'Medeiros' },
      { '@type': 'City', name: 'Bambuí' }
    ],
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '08:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Tuesday', opens: '08:00', closes: '18:30' },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '19:00'
      },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '12:00', closes: '19:00' }
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.googleRating.toFixed(1),
      bestRating: '5',
      worstRating: '1',
      ratingCount: BUSINESS.googleReviewCount,
      reviewCount: BUSINESS.googleReviewCount
    },
    sameAs: [BUSINESS.instagramUrl, BUSINESS.googleMapsUrl, BUSINESS.googleBambuiUrl]
  };
}

export function buildHomeSchemaGraph(): Record<string, unknown> {
  const baseUrl = BUSINESS.siteUrl;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBusinessEntity(),
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: `${baseUrl}/`,
        name: BUSINESS.fullTitle,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${baseUrl}/#business` }
      },
      {
        '@type': 'WebPage',
        '@id': `${baseUrl}/#webpage`,
        url: `${baseUrl}/`,
        name: `${BUSINESS.fullTitle} | Medeiros e Bambuí MG`,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#business` }
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer }
        }))
      }
    ]
  };
}

export function buildPageSchemaGraph(pagePath: string, pageTitle: string): Record<string, unknown> {
  const baseUrl = BUSINESS.siteUrl;
  const fullUrl = `${baseUrl}${pagePath}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildBusinessEntity(),
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: `${baseUrl}/`,
        name: BUSINESS.fullTitle,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${baseUrl}/#business` }
      },
      {
        '@type': 'WebPage',
        '@id': `${fullUrl}#webpage`,
        url: fullUrl,
        name: pageTitle,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#business` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${baseUrl}/` },
          { '@type': 'ListItem', position: 2, name: pageTitle, item: fullUrl }
        ]
      }
    ]
  };
}
