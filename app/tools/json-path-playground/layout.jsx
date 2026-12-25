export const metadata = {
  title: 'JSON Path Query Playground - Free Dev Tool',
  description:
    'Query deeply nested JSON objects and arrays using dot and wildcard paths (e.g. users[*].email) with instant extracted JSON output.',
  keywords: 'json path tester, json query playground, jq alternative online, filter json online, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/json-path-playground' },
  openGraph: {
    title: 'JSON Path Query Playground | Shiraj Ahmed',
    description: 'Extract nested fields from JSON API responses live in your browser.',
    url: 'https://shirajahmed.com/tools/json-path-playground',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'JSON Path Playground' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON Path Query Playground',
    description: 'Query nested JSON fields with dot/index/wildcard syntax.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'JSON Path Query Playground',
  url: 'https://shirajahmed.com/tools/json-path-playground',
  description: 'Client-side JSON query tool supporting dot notation, array indexes, and [*] wildcards.',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Shiraj Ahmed' },
};

export default function Layout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
