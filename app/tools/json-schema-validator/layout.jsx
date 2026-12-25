export const metadata = {
  title: 'JSON Schema Generator & Validator - Free Dev Tool',
  description:
    'Generate JSON Schema (Draft-07) from any sample JSON and validate JSON payloads against it with field-level error reporting.',
  keywords: 'json schema generator, json schema validator, draft 07 schema, api contract validator, developer tools',
  alternates: { canonical: 'https://shirajahmed.com/tools/json-schema-validator' },
  openGraph: {
    title: 'JSON Schema Generator & Validator | Shiraj Ahmed',
    description: 'Infer JSON Schema from sample payloads and validate JSON live in your browser.',
    url: 'https://shirajahmed.com/tools/json-schema-validator',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://shirajahmed.com/shirajahmed.png', width: 1200, height: 630, alt: 'JSON Schema Generator & Validator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JSON Schema Generator & Validator',
    description: 'Generate Draft-07 JSON Schema and validate payloads client-side.',
    images: ['https://shirajahmed.com/shirajahmed.png'],
    creator: '@shirajahmed',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'JSON Schema Generator & Validator',
  url: 'https://shirajahmed.com/tools/json-schema-validator',
  description: 'Client-side JSON Schema Draft-07 generator and payload validator.',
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
