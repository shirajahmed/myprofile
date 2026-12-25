export const metadata = {
  title: 'JSON Formatter, Validator & TypeScript Generator',
  description:
    'Format, minify, validate, sort keys, and convert JSON to TypeScript interfaces 100% client-side in your browser.',
  keywords: 'json formatter, json validator, json to typescript, json minifier, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/code-tools/json-formatter' },
  openGraph: {
    title: 'JSON Formatter, Validator & TS Generator | Shiraj Ahmed',
    description: 'Prettify, validate, sort keys, and convert JSON to TypeScript interfaces.',
    url: 'https://shirajahmed.com/tools/code-tools/json-formatter',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'JSON Formatter & TS Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON Formatter, Validator & TS Generator',
    description: 'Format, validate, sort keys, and generate TypeScript interfaces client-side.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'JSON Formatter, Validator & TypeScript Generator',
  url: 'https://shirajahmed.com/tools/code-tools/json-formatter',
  description: 'Client-side JSON formatter, validator, key sorter, and TypeScript interface generator.',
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
